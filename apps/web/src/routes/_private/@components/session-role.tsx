import { t } from '@fielddesk/i18n';
import { ItemDescription, ItemTitle } from '@fielddesk/ui/components/item';
import type { SessionView } from '@/query/session.js';
export function SessionRole({ roles }: { roles: SessionView['role'] }) {
  return (
    <div className="flex gap-1">
      <ItemDescription>{t('role')}:</ItemDescription>
      <ItemTitle>{roles.map((role) => t(role)).join(', ')}</ItemTitle>
    </div>
  );
}
