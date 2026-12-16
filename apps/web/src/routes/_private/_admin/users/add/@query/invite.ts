import type { CreateInvite } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { post } from '@/lib/api/client.api.js';

export const inviteMutation = () => ({
  mutationFn: async (data: CreateInvite) => {
    const res = await post<{ id: string }>('/tenant/invites', data);
    if (!res.success || !res.data) throw new Error(res.message || t('action_error'));
    return res;
  },
});
