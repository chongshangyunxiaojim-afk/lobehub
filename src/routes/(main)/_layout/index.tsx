'use client';

import { HotkeyScopeEnum } from '@lobechat/const/hotkeys';
import { Flexbox } from '@lobehub/ui';
import * as stylex from '@stylexjs/stylex';
import { type FC } from 'react';
import { Suspense } from 'react';
import { HotkeysProvider } from 'react-hotkeys-hook';
import { Outlet, useLocation } from 'react-router';

import { useActiveWorkspaceSlug } from '@/business/client/hooks/useActiveWorkspaceSlug';
import WorkspaceContextSlot from '@/business/client/WorkspaceContextSlot';
import RouteSegmentSkeleton from '@/components/Skeleton/RouteSegment';
import { isDesktop } from '@/const/version';
import { BANNER_HEIGHT } from '@/features/AlertBanner/CloudBanner';
import DesktopLayoutContainer from '@/features/DesktopLayoutContainer';
import AuthRequiredModal from '@/features/Electron/AuthRequiredModal';
import { isHomePathname } from '@/features/HomeLayout/isHomePathname';
import HotkeyHelperPanel from '@/features/HotkeyHelperPanel';
import NavPanelShell from '@/features/NavPanel/Shell';
import { DndContextWrapper } from '@/features/ResourceManager/DndContextWrapper';
import { RouteMetaBridge } from '@/features/RouteMeta';
import { usePlatform } from '@/hooks/usePlatform';
import CmdkLazy from '@/layout/GlobalProvider/CmdkLazy';
import dynamic from '@/libs/next/dynamic';
import AppShellSkeleton from '@/spa/BootShell/AppShellSkeleton';
import { featureFlagsSelectors, useServerConfigStore } from '@/store/serverConfig';

import DesktopHome from '../home';
import DesktopHomeLayout from '../home/_layout';
import ClientLlmWaitResume from './ClientLlmWaitResume';
import DesktopAutoOidcOnFirstOpen from './DesktopAutoOidcOnFirstOpen';
import GatewayMuxWarmup from './GatewayMuxWarmup';
import RegisterHotkeys from './RegisterHotkeys';
import { styles } from './style';

const CloudBanner = dynamic(() => import('@/features/AlertBanner/CloudBanner'));
const GlobalApprovalNotification = dynamic(() => import('@/features/GlobalApprovalNotification'));
const WhatsNew = dynamic(() => import('@/features/WhatsNew'));

// The Electron shell (title bar, tab bridges, overlays, zoom HUD) lives in
// index.desktop.tsx; only the auth recovery pair stays here so a desktop build
// that falls back to this layout can still re-login.
const Layout: FC = () => {
  const { pathname } = useLocation();
  const slug = useActiveWorkspaceSlug();
  const route =
    slug && pathname.startsWith(`/${slug}/`) ? pathname.slice(slug.length + 1) : pathname;
  const isChat = isHomePathname(pathname, slug) || /^\/(agent|group)(?:\/|$)/.test(route);
  const { isPWA } = usePlatform();
  const { showCloudPromotion } = useServerConfigStore(featureFlagsSelectors);

  return (
    <HotkeysProvider initiallyActiveScopes={[HotkeyScopeEnum.Global]}>
      {isDesktop && <DesktopAutoOidcOnFirstOpen />}
      {isDesktop && <AuthRequiredModal />}
      <WorkspaceContextSlot fallback={<AppShellSkeleton />}>
        <RouteMetaBridge />
        <Suspense fallback={null}>{showCloudPromotion && <CloudBanner />}</Suspense>
        <DndContextWrapper>
          <Flexbox
            horizontal
            data-chat-theme={isChat ? 'violet' : undefined}
            data-primary-color={isChat ? 'purple' : undefined}
            data-theme={isChat ? 'dark' : undefined}
            height={showCloudPromotion ? `calc(100% - ${BANNER_HEIGHT}px)` : '100%'}
            width={'100%'}
            className={
              stylex.props(isPWA ? styles.mainContainerPWA : styles.mainContainer).className
            }
          >
            <NavPanelShell />
            <DesktopLayoutContainer>
              <DesktopHomeLayout>
                <DesktopHome />
              </DesktopHomeLayout>
              <Suspense fallback={<RouteSegmentSkeleton />}>
                <Outlet />
              </Suspense>
            </DesktopLayoutContainer>
          </Flexbox>
        </DndContextWrapper>
        <Suspense fallback={null}>
          <HotkeyHelperPanel />
          <GatewayMuxWarmup />
          <ClientLlmWaitResume />
          <RegisterHotkeys />
          <CmdkLazy />
          <GlobalApprovalNotification />
          <WhatsNew />
        </Suspense>
      </WorkspaceContextSlot>
    </HotkeysProvider>
  );
};

export default Layout;
