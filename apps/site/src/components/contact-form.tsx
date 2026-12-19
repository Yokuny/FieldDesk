import { CONTACT_SUBJECTS, type ContactMessage, type ContactSubject, contactMessageSchema } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { Button } from '@fielddesk/ui/components/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@fielddesk/ui/components/form';
import { Input } from '@fielddesk/ui/components/input';
import { ItemDescription, ItemTitle } from '@fielddesk/ui/components/item';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@fielddesk/ui/components/select';
import { Textarea } from '@fielddesk/ui/components/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheckIcon, CornerDownRightIcon } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

const SUBJECT_LABELS: Record<ContactSubject, string> = {
  plans: t('support_billing_title'),
  support: t('support'),
  suggestion: t('suggestion'),
  partnership: t('partnerships'),
};
const SUBJECT_ITEMS = CONTACT_SUBJECTS.map((value) => ({ value, label: SUBJECT_LABELS[value] }));
const DEFAULTS: ContactMessage = { name: '', email: '', phone: '', subject: 'support', message: '', website: '' };

// PUB-01/02 (AD-249): the message goes by e-mail to the Field Desk. `/api/contact` is the site's own origin: the
// Vercel passes it to the API (AD-380). The API answers a translation key in `message`, translated here.
async function sendContactMessage(data: ContactMessage): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch {
    return { success: false, message: 'connection_error' };
  }
}

// Form of the shadcnblocks model: fields as an underline with the name inside (the label stays for screen readers),
// three in a row, the subject, the message across and Enviar agora; after the send, the confirmation.
const LINE =
  'mt-10 h-9 rounded-none border-0 border-b border-b-foreground/10 bg-transparent! p-0 uppercase shadow-none placeholder:text-foreground/30 focus-visible:border-b-foreground/40 focus-visible:ring-0 lg:text-base';
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();
  const form = useForm<ContactMessage>({ resolver: zodResolver(contactMessageSchema), defaultValues: DEFAULTS });

  const onSubmit = async (data: ContactMessage) => {
    setErrorMessage(undefined);
    const response = await sendContactMessage(data);
    if (!response.success) {
      setErrorMessage(t(response.message || 'action_error'));
      return;
    }
    form.reset(DEFAULTS);
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-lg border p-8">
        <CircleCheckIcon className="size-8 text-status-success-indicator" aria-hidden />
        <ItemTitle className="text-2xl font-semibold">{t('contact_sent_title')}</ItemTitle>
        <ItemDescription className="line-clamp-none text-base">{t('contact_sent_text')}</ItemDescription>
        <Button variant="outline" onClick={() => setSent(false)}>
          {t('contact_send_another')}
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="grid grid-cols-2 gap-5 lg:grid-cols-3">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">{t('name')}</FormLabel>
              <FormControl>
                <Input autoComplete="name" className={LINE} placeholder={`${t('name')}*`} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">{t('email')}</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="email" className={LINE} placeholder={`${t('email')}*`} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">{t('phone')}</FormLabel>
              <FormControl>
                <Input type="tel" autoComplete="tel" className={LINE} placeholder={`${t('phone')}*`} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">{t('subject')}</FormLabel>
              <Select items={SUBJECT_ITEMS} value={field.value} onValueChange={(next) => next && field.onChange(next)}>
                <FormControl>
                  <SelectTrigger className={`${LINE} w-full`}>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {SUBJECT_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="col-span-2 lg:col-span-3">
              <FormLabel className="sr-only">{t('message')}</FormLabel>
              <FormControl>
                <Textarea
                  rows={6}
                  className={`${LINE} h-auto min-h-42 resize-y`}
                  placeholder={`${t('contact_message_placeholder')}*`}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Trap for robots (AD-406): out of sight, of the keyboard and of screen readers. */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="absolute -left-[9999px]"
          {...form.register('website')}
        />
        {errorMessage && (
          <ItemDescription role="alert" className="line-clamp-none text-destructive col-span-2 lg:col-span-3">
            {errorMessage}
          </ItemDescription>
        )}
        <Button
          type="submit"
          variant="ghost"
          className="w-fit rounded-none uppercase"
          disabled={form.formState.isSubmitting}
        >
          <CornerDownRightIcon className="size-5" />
          {form.formState.isSubmitting ? t('sending') : t('send_now')}
        </Button>
      </form>
    </Form>
  );
}
