// ProgressBar 스토리 — 화면 위 진행 게이지의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { ProgressBar } from './ProgressBar';

const meta = {
  title: 'Components/Progress/ProgressBar',
  component: ProgressBar,
  parameters: {
    docs: {
      description: {
        component: `
얼마나 진행했는지 막대로 보여 줘요. 화면 맨 위에 가로로 길게 놓여요.

### 언제 쓰나요
- 대화·학습처럼 끝이 정해진 흐름에서 지금 어디쯤인지 알려 줄 때 써요.

### 알아 두세요
- 값이 바뀌면 부드럽게 차올라요. 대화의 새 말풍선과 같은 속도예요.
- 다 끝나면 \`tone\`을 \`success\`로 바꿔 초록으로 보여 줘요.
`,
      },
    },
  },
  args: { progress: 0.4, label: '진행률', tone: 'primary' },
  argTypes: {
    progress: {
      description: '진행 비율이에요. 0은 시작, 1은 끝이에요.',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    tone: {
      description:
        '막대 색이에요. 진행 중엔 `primary`, 다 끝나면 `success`예요.',
      control: 'inline-radio',
      options: ['primary', 'success'],
      table: { defaultValue: { summary: 'primary' } },
    },
    label: { description: '화면 낭독기가 읽는 이름이에요.' },
  },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 진행 중이에요. 아래 조절 막대로 값을 바꿔 보세요. */
export const Default: Story = {};

/** 막 시작했어요. */
export const Empty: Story = { args: { progress: 0 } };

/** 다 끝났어요. 초록으로 바뀌어요. */
export const Success: Story = { args: { progress: 1, tone: 'success' } };
