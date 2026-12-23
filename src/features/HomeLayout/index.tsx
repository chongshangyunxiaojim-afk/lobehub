import { Flexbox } from '@lobehub/ui';
import { Activity, type FC, type ReactNode, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router';

import { useActiveWorkspaceSlug } from '@/business/client/hooks/useActiveWorkspaceSlug';

import HomeAgentIdSync from './HomeAgentIdSync';
import { isHomePathname } from './isHomePathname';
import RecentSync from './RecentSync';
import { styles } from './style';

interface LayoutProps {
  children?: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  const activeSlug = useActiveWorkspaceSlug();
  const isHomeRoute = isHomePathname(pathname, activeSlug);
  const [hasActivated, setHasActivated] = useState(isHomeRoute);
  const content = children ?? <Outlet />;

  useEffect(() => {
    if (isHomeRoute) setHasActivated(true);
  }, [isHomeRoute]);

  if (!hasActivated) return null;

  // Keep the Home layout alive and render it offscreen when inactive. The nav
  // panel entry is owned by `NavPanelShell`, not by this layout — see the note
  // there for why it cannot be registered from inside the route tree.
  return (
    <Activity mode={isHomeRoute ? 'visible' : 'hidden'} name="DesktopHomeLayout">
      {/* `position: absolute; inset: 0` keeps overlaying the outlet when Activity is hidden,
          because Activity preserves state but doesn't visually hide the DOM. Force-hide here. */}
      <Flexbox
        className={styles.absoluteContainer}
        height={'100%'}
        style={isHomeRoute ? undefined : { display: 'none' }}
        width={'100%'}
      >
        <Flexbox className={styles.content} flex={1} height={'100%'}>
          {content}
        </Flexbox>

        <HomeAgentIdSync />
        <RecentSync />
      </Flexbox>
    </Activity>
  );
};

export default Layout;
