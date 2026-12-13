import { Button } from '@fielddesk/ui/components/button';
import { ItemDescription } from '@fielddesk/ui/components/item';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createFileRoute, Link, useNavigate, useSearch } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';
import { DefaultEmptyData } from '@/components/default-empty-data.js';
import { DefaultLoading } from '@/components/default-loading.js';
import { Card, CardContent, CardHeader } from '@/components/page-card.js';
import { toast } from '@/lib/helpers/toast.helper.js';
import { t } from '@/lib/helpers/translate.helper.js';
import { calendarLinkQuery, completeCalendarLinkMutation, requestCalendarLinkMutation } from '@/query/calendar-link.js';

// What Google puts in the URL on the way back; anything that is not text counts as missing.
type GoogleReturnSearch = { code?: string; state?: string; error?: string };
const text = (value: unknown) => (typeof value === 'string' && value ? value : undefined);

// GAG-01 AC-03: return of the Google consent screen. The code is exchanged only once, so the ref keeps the strict
// mode double effect from sending it twice, and the used code leaves the URL (and the history) right after, so a
// reload does not send it again: without a code, the page shows the link that already exists. Ends linked,
// permission refused or error.
export function AgendaGooglePage() {
  const { code, state, error } = useSearch({ strict: false }) as GoogleReturnSearch;
  const queryClient = useQueryClient();
  const { mutate: complete, ...completion } = useMutation(completeCalendarLinkMutation(queryClient));
  const request = useMutation(requestCalendarLinkMutation);
  const navigate = useNavigate();
  const started = useRef(false);
  const withCode = !error && !!code && !!state;
  const current = useQuery({ ...calendarLinkQuery, enabled: !error && !withCode && completion.isIdle });
  const linked = (completion.data ?? (completion.isIdle ? current.data : undefined))?.link;

  function handleRetry() {
    request.mutate(undefined, {
      onSuccess: (url) => window.location.assign(url),
      onError: (failure) => toast.error(failure.message),
    });
  }

  useEffect(() => {
    if (started.current || error || !code || !state) return;
    started.current = true;
    complete({ code, state }, { onSettled: () => navigate({ to: '/agenda/google', search: {}, replace: true }) });
  }, [code, state, error, complete, navigate]);

  const retry = (
    <Button disabled={request.isPending} onClick={handleRetry}>
      {t('try_again')}
    </Button>
  );
  const failed = (title: string) => (
    <div role="alert">
      <DefaultEmptyData title={title} description={t('google_calendar_description')} action={retry} />
    </div>
  );

  return (
    <Card asPage>
      <CardHeader title={t('google_calendar')} />
      <CardContent>
        {linked?.status === 'active' ? (
          <DefaultEmptyData
            title={t('google_calendar_linked')}
            description={linked.googleEmail}
            action={
              <Button nativeButton={false} render={<Link to="/agenda" />}>
                {t('open_agenda')}
              </Button>
            }
          />
        ) : error === 'access_denied' ? (
          <DefaultEmptyData
            title={t('permission_denied')}
            description={t('google_calendar_description')}
            action={retry}
          />
        ) : completion.isError ? (
          failed(completion.error.message)
        ) : error ? (
          failed(t('calendar_link_failed'))
        ) : withCode || completion.isPending || current.isLoading ? (
          <div role="status" className="grid gap-3">
            <DefaultLoading />
            <ItemDescription className="line-clamp-none text-center">{t('linking')}</ItemDescription>
          </div>
        ) : (
          failed(t('calendar_link_state_invalid'))
        )}
      </CardContent>
    </Card>
  );
}

export const Route = createFileRoute('/_private/agenda/google/')({
  component: AgendaGooglePage,
  staticData: { title: t('google_calendar') },
  validateSearch: (search: Record<string, unknown>): GoogleReturnSearch => ({
    code: text(search.code),
    state: text(search.state),
    error: text(search.error),
  }),
});
