import { Tenant } from '@fielddesk/db';
import { withDbTiming } from '../../metrics/db.metric.js';
import type { AccessDates, BillingTenant } from './billing.schema.js';

const toBillingTenant = (tenant: {
  _id: { toString: () => string };
  name: string;
  document: string;
  accessUntil?: Date;
  automationUntil?: Date;
  prospectingUntil?: Date;
  billing?: BillingTenant['billing'];
}): BillingTenant => ({
  id: tenant._id.toString(),
  name: tenant.name,
  document: tenant.document,
  accessUntil: tenant.accessUntil,
  automationUntil: tenant.automationUntil,
  prospectingUntil: tenant.prospectingUntil,
  billing: tenant.billing,
});

export const findBillingTenant = async (tenantId: string): Promise<BillingTenant | null> =>
  withDbTiming('billing.findBillingTenant', async () => {
    const tenant = await Tenant.findById(tenantId)
      .select('name document accessUntil automationUntil prospectingUntil billing')
      .lean();
    return tenant ? toBillingTenant(tenant) : null;
  });

export const findTenantByCustomer = async (customerId: string): Promise<BillingTenant | null> =>
  withDbTiming('billing.findTenantByCustomer', async () => {
    const tenant = await Tenant.findOne({ 'billing.customerId': customerId })
      .select('name document accessUntil automationUntil prospectingUntil billing')
      .lean();
    return tenant ? toBillingTenant(tenant) : null;
  });

// Only the given keys of `billing` change.
export const updateBilling = async (tenantId: string, data: Partial<NonNullable<BillingTenant['billing']>>) =>
  withDbTiming('billing.updateBilling', async () => {
    const set = Object.fromEntries(Object.entries(data).map(([key, value]) => [`billing.${key}`, value]));
    await Tenant.updateOne({ _id: tenantId }, { $set: set });
  });

// AD-401: the pending subscription becomes the live one, unless another has taken its place meanwhile.
export const setLiveSubscription = async (tenantId: string, subscriptionId: string) =>
  withDbTiming('billing.setLiveSubscription', async () => {
    await Tenant.updateOne(
      { _id: tenantId, 'billing.pendingSubscriptionId': subscriptionId },
      { $set: { 'billing.subscriptionId': subscriptionId }, $unset: { 'billing.pendingSubscriptionId': 1 } },
    );
  });

// $max: the same payment received twice (or CONFIRMED then RECEIVED) gives the same date. Paid, nothing is
// pending any more: the plans screen stops checking Asaas (AD-251).
export const extendAccess = async (tenantId: string, dates: AccessDates) =>
  withDbTiming('billing.extendAccess', async () => {
    await Tenant.updateOne(
      { _id: tenantId },
      { $max: dates, $set: { 'billing.paidAt': new Date() }, $unset: { 'billing.pendingSince': 1 } },
    );
  });

// AD-402: only while the date is the one read, so a payment that arrived meanwhile wins.
export const lowerAccess = async (tenantId: string, key: keyof AccessDates, current: Date, until: Date) =>
  withDbTiming('billing.lowerAccess', async () => {
    await Tenant.updateOne({ _id: tenantId, [key]: current }, { $set: { [key]: until } });
  });

// AD-275, AD-329: until when the office has each paid module (absent = never had it).
export const findModulesUntil = async (
  tenantId: string,
): Promise<{ automationUntil?: Date; prospectingUntil?: Date }> =>
  withDbTiming('billing.findModulesUntil', async () => {
    const tenant = await Tenant.findById(tenantId).select('automationUntil prospectingUntil').lean();
    return { automationUntil: tenant?.automationUntil, prospectingUntil: tenant?.prospectingUntil };
  });
