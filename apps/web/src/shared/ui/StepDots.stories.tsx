// StepDots 스토리 — 단계 진행점의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { StepDots } from './StepDots';

const STEPS = ['one', 'two', 'three', 'four'];

const meta = {
  title: 'Components/Progress/StepDots',
  component: StepDots,
  parameters: {
    docs: {
      description: {
        component: `
몇 단계 중 몇 번째인지 점으로 보여 줘요. 지금 단계는 길쭉하게, 지난 단계는 진하게, 남은 단계는 옅게 보여요.

### 언제 쓰나요
- 온보딩·위젯 설치 안내처럼 단계가 3~6개쯤인 흐름에 써요. 보통 StepHeader 오른쪽에 넣어요.

### 이렇게 쓰지 마세요
- 단계가 많으면 점이 너무 많아져요. 그럴 땐 ProgressBar를 써요.
`,
      },
    },
  },
  args: { step: 'two', stepOrder: STEPS },
  argTypes: {
    step: {
      description: '지금 단계 이름이에요.',
      control: 'inline-radio',
      options: STEPS,
    },
    stepOrder: { description: '단계 이름을 순서대로 담은 목록이에요.' },
  },
} satisfies Meta<typeof StepDots>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 첫 단계예요. */
export const First: Story = { args: { step: 'one' } };

/** 중간 단계예요. 지난 단계는 진하게 보여요. */
export const Middle: Story = {};

/** 마지막 단계예요. */
export const Last: Story = { args: { step: 'four' } };
