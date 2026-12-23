import { createStaticStyles } from '@lobehub/ui';

export const styles = createStaticStyles(({ css, cssVar }) => ({
  // Absolutely positioned container, fills parent
  absoluteContainer: css`
    position: absolute;
    inset: 0;
  `,

  content: css`
    overflow: hidden;
    background: linear-gradient(
      155deg,
      var(--lobe-color-bg-container-secondary),
      ${cssVar.colorBgContainer} 65%
    );
  `,
}));
