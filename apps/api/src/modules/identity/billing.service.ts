import crypto from 'node:crypto';
import {
  AUTOMATION_PLANS,
  BILLING_GRACE_DAYS,
  BILLING_PLAN_CENTS,
  type BillingCharge,
  type BillingPaymentQuery,
  type BillingPaymentView,
  type BillingPlan,
  type BillingView,
  hasAutomation,
  hasProspecting,
  PROSPECTING_PLANS,
  SUBSCRIPTION_PLANS,
  type TenantUser,
  YEARLY_PLANS,
} from '@fielddesk/contracts';
import { dateInDisplayTz, wallClockToUtc } from '@fielddesk/db';
import { CustomError } from '../../middlewares/error-handler.middleware.js';
import { type AsaasCharge, type AsaasClient, AsaasUnavailableError } from '../../providers/asaas-client.js';
import * as authRepository from './auth.repository.js';
import * as billingRepository from './billing.repository.js';
import {
  ACCESS_DATES,
  type AccessDates,
  type AsaasPaymentData,
  asaasPaymentSchema,
  asaasWebhookSchema,
  type BillingTenant,
} from './billing.schema.js';

// AD-230: the office pays in Asaas; each confirmed payment extends `Tenant.accessUntil` and the dates of the
// modules of the plan: `automationUntil` (AD-275) and, on the complete package, `prospectingUntil` (AD-329).

const shiftDate = (date: string, { months = 0, days = 0 }) => {
  const [year, month, day] = date.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(year, month - 1 + months, day + days)).toISOString().slice(0, 10);
};

// Start of the day (display time zone, AD-036) the access ends: the paid period (a month, the trial
// included, AD-247, or a year) plus the grace (AD-231).
export const accessUntilFor = (plan: BillingPlan, from: string): Date =>
  wallClockToUtc(shiftDate(from, { months: YEARLY_PLANS.includes(plan) ? 12 : 1, days: BILLING_GRACE_DAYS }), '00:00');

const BOLETO_DUE_DAYS = 3;

const findTenant = async (tenantId: string): Promise<BillingTenant> => {
  const tenant = await billingRepository.findBillingTenant(tenantId);
  if (!tenant) throw new CustomError('not_found', 404);
  return tenant;
};

const PAID_STATUSES = ['CONFIRMED', 'RECEIVED', 'RECEIVED_IN_CASH'];
// AD-232: refund and chargeback take back the period the payment paid; a dispute won is paid again. A partial refund
// keeps the paid status.
const REVOKED_STATUSES = ['REFUNDED', 'CHARGEBACK_REQUESTED', 'CHARGEBACK_DISPUTE'];

// CHK-14, AD-402: how often the charges of an office are read in Asaas, for what the webhook did not bring: every
// 30 s while a payment may be arriving (access closed, or a charge created in the last days), once a day otherwise.
const CHECK_WAITING_MS = 30_000;
const CHECK_DAILY_MS = 24 * 3600_000;
const PENDING_MS = 7 * 24 * 3600_000;
const lastCheck = new Map<string, number>();

const shouldCheck = ({ id, accessUntil, billing }: BillingTenant, now: number): boolean => {
  if (!billing?.customerId) return false;
  const closed = !accessUntil || accessUntil.getTime() <= now;
  const pending = billing.pendingSince && now - billing.pendingSince.getTime() < PENDING_MS;
  if (now - (lastCheck.get(id) ?? 0) < (closed || pending ? CHECK_WAITING_MS : CHECK_DAILY_MS)) return false;
  lastCheck.set(id, now);
  return true;
};

const checkedTenant = async (asaas: AsaasClient | undefined, tenantId: string): Promise<BillingTenant> => {
  const tenant = await findTenant(tenantId);
  if (!asaas || !shouldCheck(tenant, Date.now())) return tenant;
  await applyCharges(asaas, tenant);
  return findTenant(tenantId);
};

// The session asks for the daily check and does not wait for it: never rejects.
export const requestCheck = async (asaas: AsaasClient, tenantId: string): Promise<void> => {
  try {
    await checkedTenant(asaas, tenantId);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(JSON.stringify({ event: 'billing.check_failed', tenantId, message }));
  }
};

export const getBillingView = async (deps: { asaas?: AsaasClient }, tenantUser: TenantUser): Promise<BillingView> => {
  const tenant = await checkedTenant(deps.asaas, tenantUser.tenant as string);
  const firstPayment = !tenant.billing?.paidAt;
  return {
    firstPayment,
    trialAvailable: firstPayment,
    canPay: tenantUser.role.includes('admin'),
    accessUntil: tenant.accessUntil?.toISOString(),
    automationUntil: tenant.automationUntil?.toISOString(),
    prospectingUntil: tenant.prospectingUntil?.toISOString(),
  };
};

const customerOf = async (asaas: AsaasClient, tenant: BillingTenant, userId: string): Promise<string> => {
  if (tenant.billing?.customerId) return tenant.billing.customerId;
  const user = await authRepository.findUserView(userId);
  const customerId = await asaas.createCustomer({
    name: tenant.name,
    cpfCnpj: tenant.document,
    email: user?.email ?? '',
    externalReference: tenant.id,
  });
  await billingRepository.updateBilling(tenant.id, { customerId });
  return customerId;
};

const charge = async (
  asaas: AsaasClient,
  tenant: BillingTenant,
  customer: string,
  plan: BillingPlan,
  successUrl: string | undefined,
): Promise<AsaasCharge> => {
  const today = dateInDisplayTz(new Date());
  const valueCents = BILLING_PLAN_CENTS[plan];
  if ((SUBSCRIPTION_PLANS as readonly string[]).includes(plan)) {
    // AD-401: the live subscription stays until this one is paid; only the previous one nobody paid goes away.
    const unpaid = tenant.billing?.pendingSubscriptionId;
    if (unpaid) await asaas.deleteSubscription(unpaid);
    const id = await asaas.createSubscription({
      customer,
      valueCents,
      cycle: YEARLY_PLANS.includes(plan) ? 'YEARLY' : 'MONTHLY',
      nextDueDate: today,
      externalReference: plan,
      successUrl,
    });
    // Saved before the invoice is fetched: a failure there still leaves the new subscription known.
    await billingRepository.updateBilling(tenant.id, { pendingSubscriptionId: id });
    return asaas.firstPayment(id);
  }
  const payment = await asaas.createPayment({
    customer,
    valueCents,
    // The boleto takes days to clear; the access counts from the payment day, not from this date.
    dueDate: shiftDate(today, { days: BOLETO_DUE_DAYS }),
    externalReference: plan,
    successUrl,
  });
  if (plan === 'trial') {
    await billingRepository.updateBilling(tenant.id, {
      trialPaymentId: payment.id,
      trialInvoiceUrl: payment.invoiceUrl,
    });
  }
  return payment;
};

// Returns the charge: the web opens the Asaas invoice for the card, its own screen for PIX and boleto (AD-251).
// The access comes later, by webhook or by the check of the plans screen.
export const pay = async (
  deps: { asaas?: AsaasClient; returnUrl?: string },
  tenantUser: TenantUser,
  plan: BillingPlan,
): Promise<BillingCharge> => {
  if (!deps.asaas) throw new CustomError('billing_not_configured', 503);
  const tenant = await findTenant(tenantUser.tenant as string);
  if (plan === 'trial' && tenant.billing?.paidAt) throw new CustomError('trial_unavailable', 409);
  try {
    // Trial once: a second click returns the same charge.
    const reused =
      plan === 'trial' && tenant.billing?.trialPaymentId && tenant.billing.trialInvoiceUrl
        ? { id: tenant.billing.trialPaymentId, invoiceUrl: tenant.billing.trialInvoiceUrl }
        : undefined;
    const { id, invoiceUrl } =
      reused ??
      (await charge(deps.asaas, tenant, await customerOf(deps.asaas, tenant, tenantUser.user), plan, deps.returnUrl));
    await billingRepository.updateBilling(tenant.id, { pendingSince: new Date() });
    return { paymentId: id, url: invoiceUrl };
  } catch (e) {
    if (e instanceof AsaasUnavailableError) throw new CustomError('billing_unavailable', 502);
    throw e;
  }
};

// CHK-12, CHK-13: the PIX or boleto of a charge of this office, for the Field Desk screen.
export const getPaymentView = async (
  deps: { asaas?: AsaasClient },
  tenantUser: TenantUser,
  id: string,
  { method }: BillingPaymentQuery,
): Promise<BillingPaymentView> => {
  if (!deps.asaas) throw new CustomError('billing_not_configured', 503);
  const asaas = deps.asaas;
  const tenant = await findTenant(tenantUser.tenant as string);
  try {
    const payment = asaasPaymentSchema.safeParse(await asaas.getPayment(id));
    if (!payment.success || payment.data.customer !== tenant.billing?.customerId) {
      throw new CustomError('not_found', 404);
    }
    const { value, dueDate, status, bankSlipUrl } = payment.data;
    const view: BillingPaymentView = {
      id,
      valueCents: Math.round((value ?? 0) * 100),
      dueDate,
      paid: PAID_STATUSES.includes(status ?? ''),
    };
    if (view.paid) return view;
    if (method === 'boleto') {
      const { identificationField } = await asaas.boletoLine(id);
      return { ...view, boleto: { line: identificationField, pdfUrl: bankSlipUrl ?? '' } };
    }
    // Asaas refuses the QR Code when the account has no Pix key.
    const qrCode = await asaas.pixQrCode(id).catch((e: unknown) => {
      if (e instanceof AsaasUnavailableError && e.status === 400) throw new CustomError('pix_unavailable', 502);
      throw e;
    });
    return { ...view, pix: { image: qrCode.encodedImage, code: qrCode.payload, expiresAt: qrCode.expirationDate } };
  } catch (e) {
    if (e instanceof AsaasUnavailableError) {
      throw e.status === 404 ? new CustomError('not_found', 404) : new CustomError('billing_unavailable', 502);
    }
    throw e;
  }
};

export const validWebhookToken = (expected: string | undefined, received: unknown): boolean => {
  if (!expected || typeof received !== 'string') return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(received);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

const PAID_EVENTS = ['PAYMENT_CONFIRMED', 'PAYMENT_RECEIVED'];
const REVOKED_EVENTS = ['PAYMENT_REFUNDED', 'PAYMENT_CHARGEBACK_REQUESTED'];

// AD-351: the charge of a subscription carries its plan, whether the subscription is the live one or already replaced.
const planOf = (payment: AsaasPaymentData, billing: BillingTenant['billing']): BillingPlan | undefined => {
  if (payment.subscription) return SUBSCRIPTION_PLANS.find((plan) => plan === payment.externalReference);
  if (payment.id === billing?.trialPaymentId) return 'trial';
  return payment.externalReference === 'single_month' ? 'single_month' : undefined;
};

type Period = { plan: BillingPlan; from: Date; dates: AccessDates };

// What a charge of this office pays: from when, and until when for the access and each module of its plan; or the
// reason it is not a Field Desk charge. Fixed in the payment, so the same event twice gives the same dates.
const periodOf = (payment: AsaasPaymentData, billing: BillingTenant['billing']): Period | string => {
  const plan = planOf(payment, billing);
  if (!plan) return payment.subscription ? 'unknown_subscription' : 'unknown_charge';
  const from = payment.subscription ? payment.dueDate : (payment.confirmedDate ?? payment.paymentDate);
  if (!from) return 'no_payment_date';
  const until = accessUntilFor(plan, from);
  return {
    plan,
    from: wallClockToUtc(from, '00:00'),
    dates: {
      accessUntil: until,
      ...(AUTOMATION_PLANS.includes(plan) ? { automationUntil: until } : {}),
      ...(PROSPECTING_PLANS.includes(plan) ? { prospectingUntil: until } : {}),
    },
  };
};

// A paid or revoked event that changes nothing is logged: it may be money without access, or access
// without money.
const ignore = (reason: string, body: unknown) => {
  const { event, payment } = body as { event?: unknown; payment?: { id?: unknown; customer?: unknown } };
  console.error(
    JSON.stringify({
      event: 'billing.payment_ignored',
      reason,
      type: event,
      payment: payment?.id,
      customer: payment?.customer,
    }),
  );
};

// AD-401: the new subscription was paid, so it becomes the live one and the previous goes away. Asaas out: it stays
// pending, and the next event or check tries again.
const replaceSubscription = async (asaas: AsaasClient, tenant: BillingTenant, payment: AsaasPaymentData) => {
  const { subscriptionId, pendingSubscriptionId } = tenant.billing ?? {};
  if (!pendingSubscriptionId || payment.subscription !== pendingSubscriptionId) return;
  try {
    if (subscriptionId) await asaas.deleteSubscription(subscriptionId);
  } catch (e) {
    if (e instanceof AsaasUnavailableError) return;
    throw e;
  }
  await billingRepository.setLiveSubscription(tenant.id, pendingSubscriptionId);
};

// Applies a paid charge of the office; returns why it grants nothing. Only extends: a payment seen again (the same
// event twice, the check) changes nothing, and keeps pending what may still be paid.
const grant = async (
  asaas: AsaasClient | undefined,
  tenant: BillingTenant,
  payment: AsaasPaymentData,
): Promise<string | undefined> => {
  const period = periodOf(payment, tenant.billing);
  if (typeof period === 'string') return period;
  const { plan, dates } = period;
  const applied = ACCESS_DATES.every((key) => !dates[key] || dates[key] <= (tenant[key] ?? 0));
  if (!applied) {
    // An old trial invoice paid after another payment grants nothing.
    if (plan === 'trial' && tenant.billing?.paidAt) return 'trial_after_payment';
    await billingRepository.extendAccess(tenant.id, dates);
  }
  if (asaas) await replaceSubscription(asaas, tenant, payment);
  return undefined;
};

// AD-402: each date that lies inside the period of a revoked charge goes back to the start of it, or to what another
// paid charge still covers. A date outside it came from something else and stays, so doing it again changes nothing.
const takeBack = async (tenant: BillingTenant, revoked: Period[], paid: Period[]) => {
  const newestFirst = revoked.toSorted((a, b) => b.from.getTime() - a.from.getTime());
  for (const key of ACCESS_DATES) {
    const current = tenant[key];
    if (!current) continue;
    const covered = Math.max(0, ...paid.map(({ dates }) => dates[key]?.getTime() ?? 0));
    let until = current.getTime();
    for (const { from, dates } of newestFirst) {
      const paidHere = dates[key] && until > from.getTime() && until <= dates[key].getTime();
      if (paidHere) until = Math.max(from.getTime(), Math.min(until, covered));
    }
    if (until < current.getTime()) await billingRepository.lowerAccess(tenant.id, key, current, new Date(until));
  }
};

// The charges of the office in Asaas; none when it is out: the next check or event tries again.
const listCharges = async (asaas: AsaasClient, customerId: string): Promise<AsaasPaymentData[]> => {
  try {
    return (await asaas.listPayments(customerId)).flatMap((raw) => asaasPaymentSchema.safeParse(raw).data ?? []);
  } catch (e) {
    if (e instanceof AsaasUnavailableError) return [];
    throw e;
  }
};

// Puts the dates of the office as its charges in Asaas say. `event` is the charge the webhook says was revoked: it
// counts even with Asaas out, or still paid on the list.
const applyCharges = async (
  asaas: AsaasClient | undefined,
  { id, billing }: BillingTenant,
  event?: AsaasPaymentData,
) => {
  const listed = asaas && billing?.customerId ? await listCharges(asaas, billing.customerId) : [];
  const charges = listed.filter((charge) => charge.id !== event?.id);
  // Read after the wait for Asaas: a payment may have arrived meanwhile.
  const tenant = await findTenant(id);
  const periods = (items: AsaasPaymentData[]) =>
    items.map((item) => periodOf(item, tenant.billing)).filter((period) => typeof period !== 'string');
  const paid = charges.filter(({ status }) => PAID_STATUSES.includes(status ?? ''));
  const revoked = charges.filter(({ status }) => REVOKED_STATUSES.includes(status ?? ''));
  await takeBack(tenant, periods(event ? [...revoked, event] : revoked), periods(paid));
  for (const charge of paid) await grant(asaas, tenant, charge);
};

// CHK-09: unknown event, customer or charge is ignored without error (Asaas stops the queue on errors).
export const receiveWebhook = async (deps: { asaas?: AsaasClient }, body: unknown): Promise<void> => {
  const event = (body as { event?: string } | null)?.event ?? '';
  const granting = PAID_EVENTS.includes(event);
  if (!granting && !REVOKED_EVENTS.includes(event)) return;
  const parsed = asaasWebhookSchema.safeParse(body);
  if (!parsed.success || !parsed.data.payment) return ignore('invalid_payload', body);
  const { payment } = parsed.data;
  const tenant = await billingRepository.findTenantByCustomer(payment.customer);
  if (!tenant) return ignore('unknown_customer', body);
  if (granting) {
    const reason = await grant(deps.asaas, tenant, payment);
    if (reason) ignore(reason, body);
    return;
  }
  const period = periodOf(payment, tenant.billing);
  if (typeof period === 'string') return ignore(period, body);
  await applyCharges(deps.asaas, tenant, payment);
};

// The module rule for the other modules (automation and the suggestions, AD-276): the same `hasAutomation` the
// session uses; 403 `automation_required` for an office without the module.
export const ensureAutomation = async (tenantId: string, now = new Date()): Promise<void> => {
  if (!hasAutomation(await billingRepository.findModulesUntil(tenantId), now)) {
    throw new CustomError('automation_required', 403);
  }
};

// The Prospecção (AD-329), the same way: 403 `prospecting_required` for an office without the complete package.
export const ensureProspecting = async (tenantId: string, now = new Date()): Promise<void> => {
  if (!hasProspecting(await billingRepository.findModulesUntil(tenantId), now)) {
    throw new CustomError('prospecting_required', 403);
  }
};
