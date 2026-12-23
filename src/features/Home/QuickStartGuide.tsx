import * as stylex from '@stylexjs/stylex';
import { Rocket } from 'lucide-react';

const steps = ['选择 AI 模型', '输入问题', '获取回答'];

const styles = stylex.create({
  card: {
    backgroundImage: 'linear-gradient(115deg, #462970, #30204f)',
    borderColor: '#684893',
    borderRadius: 16,
    borderStyle: 'solid',
    borderWidth: 1,
    color: '#f7f2ff',
    paddingBlock: 16,
    containerType: 'inline-size',
    paddingInline: 'clamp(6px,4%,20px)',
  },
  heading: {
    alignItems: 'center',
    display: 'flex',
    fontSize: 16,
    flexDirection: { 'default': 'row', '@container (max-width: 130px)': 'column' },
    fontWeight: 600,
    gap: 8,
    margin: 0,
  },
  steps: {
    display: 'grid',
    gap: 12,
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 148px), 1fr))',
    listStyle: 'none',
    margin: 0,
    paddingInlineStart: 0,
    paddingBlockStart: 12,
  },
  step: {
    alignItems: 'center',
    display: 'flex',
    fontSize: 14,
    flexDirection: { 'default': 'row', '@container (max-width: 130px)': 'column' },
    textAlign: 'center',
    gap: 9,
  },
  number: {
    backgroundColor: '#dec9ff',
    borderRadius: '50%',
    color: '#321951',
    fontSize: 13,
    fontWeight: 600,
    lineHeight: '24px',
    textAlign: 'center',
    flexShrink: 0,
    width: 24,
  },
});

const QuickStartGuide = () => (
  <section {...stylex.props(styles.card)} aria-label="快速开始">
    <h2 {...stylex.props(styles.heading)}>
      <Rocket aria-hidden size={'1em'} />
      快速开始
    </h2>
    <ol {...stylex.props(styles.steps)}>
      {steps.map((step, index) => (
        <li key={step} {...stylex.props(styles.step)}>
          <span {...stylex.props(styles.number)} aria-hidden>
            {index + 1}
          </span>
          {step}
        </li>
      ))}
    </ol>
  </section>
);

export default QuickStartGuide;
