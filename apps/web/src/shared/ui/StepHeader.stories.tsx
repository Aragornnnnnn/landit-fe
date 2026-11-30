// StepHeader 스토리 — 단계를 밟는 화면 머리의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';

import { StepDots } from './StepDots';
import { StepHeader } from './StepHeader';

const STEPS = ['sound', 'mic', 'notification', 'widget'] as const;

const meta = {
  title: 'Components/Navigation/StepHeader',
  component: StepHeader,
  parameters: {
    docs: {
      description: {
        component: `
온보딩·설문처럼 단계를 차례로 밟는 화면의 머리예요. 왼쪽에 뒤로가기, 오른쪽에 진행 표시를 둬요.

### 언제 쓰나요
- 한 흐름 안에서 여러 단계를 넘기는 화면에 써요. 오른쪽에는 보통 StepDots를 넣어요.

### 알아 두세요
- 첫 단계처럼 돌아갈 곳이 없으면 \`hideBack\`을 켜요. 버튼은 안 보이지만 자리는 남아서 진행 표시가 흔들리지 않아요.
- 화면 위에 겹쳐 붙어요(absolute). 본문 위쪽에 여백을 줘서 가려지지 않게 해 주세요.
`,
      },
    },
  },
  args: {
    onBack: fn(),
    children: <StepDots step="mic" stepOrder={STEPS} />,
  },
  argTypes: {
    onBack: { description: '이전 단계로 돌아갈 때 할 일이에요.' },
    hideBack: {
      description:
        '첫 단계처럼 돌아갈 곳이 없을 때 켜요. 버튼만 숨고 자리는 남아요.',
      table: { defaultValue: { summary: 'false' } },
    },
    children: { description: '오른쪽 진행 표시예요(StepDots, ProgressBar).' },
  },
  // 화면 위에 겹쳐 붙는 머리라 높이 있는 자리를 깔아 준다
  decorators: [
    (Story) => (
      <div className="relative -m-4 h-24">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StepHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 중간 단계예요. 뒤로가기와 진행점이 함께 보여요. */
export const Default: Story = {};

/** 첫 단계예요. 뒤로가기는 숨고 진행점 자리는 그대로예요. */
export const FirstStep: Story = {
  args: {
    hideBack: true,
    children: <StepDots step="sound" stepOrder={STEPS} />,
  },
};
