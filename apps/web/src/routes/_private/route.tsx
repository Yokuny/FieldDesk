import { t } from '@fielddesk/i18n';
import { SidebarInset, SidebarProvider } from '@fielddesk/ui/components/sidebar';
import type { QueryClient } from '@tanstack/react-query';
import { type AnyRoute, createFileRoute, Outlet, redirect, useRouter } from '@tanstack/react-router';
import { useEffect } from 'react';
import { MobileDock } from '../../components/mobile-dock.js';
import { can, type SessionView, sessionQuery } from '../../query/session.js';
import { FailureFeedback } from './@components/failure-feedback.js';
import { GuidedTour } from './@components/guided-tour.js';
import { WorkspaceNavigation } from './@components/workspace-navigation.js';
import { moduleFromRoute } from './@utils/home-access.js';

// Tech Decisions (design.md): beforeLoad + ensureQueryData(GET /auth/session),
// NEVER Zustand — avoids the second source of truth that would cause the
// redirect loop FND-10/AC3 forbids. sessionQuery has retry:false, so
// an invalid session fails on the first attempt and redirects only once
// per navigation — never retries and never piles up redirects.
export const beforeLoad = async ({
  context,
  location,
}: {
  context: { queryClient: QueryClient };
  location?: { pathname: string };
}): Promise<void> => {
  let session: SessionView;
  try {
    session = await context.queryClient.ensureQueryData(sessionQuery);
  } catch (error) {
    // Suspended tenant (403 tenant_suspended): the session is valid, so going back
    // to /auth would only repeat the sign-in; its own screen explains and offers to sign out.
    if (error instanceof Error && error.message === t('tenant_suspended')) throw redirect({ to: '/billing' });
    throw redirect({ to: '/auth' });
  }
  // Single module guard through the matrix (AD-137): without `view`, back home.
  const module = location ? moduleFromRoute(location.pathname) : undefined;
  if (module && !can(session, module)) throw redirect({ to: '/' });
};

// The session is guaranteed by beforeLoad. Each page is a file of its own (AD-404): after the first one shows, the
// others come in the background, so the service worker keeps them all and the field opens without a connection (AD-128).
// The shell shares the side navigation
// on desktop and keeps the dock for smaller screens; the guided tour (AD-233) lives
// here so it opens on whatever route the first access lands. `FailureFeedback` opens the feedback dialog when a toast
// offers "Enviar erro" (AD-357).
function PrivateLayout() {
  const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => {
      for (const route of Object.values<AnyRoute>(router.routesById)) void router.loadRouteChunk(route);
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SidebarProvider data-app-experience>
      <WorkspaceNavigation />
      <SidebarInset className="min-w-0 pb-16 md:pb-0">
        <Outlet />
      </SidebarInset>
      <MobileDock />
      <GuidedTour />
      <FailureFeedback />
    </SidebarProvider>
  );
}

export const Route = createFileRoute('/_private')({
  beforeLoad,
  component: PrivateLayout,
});
