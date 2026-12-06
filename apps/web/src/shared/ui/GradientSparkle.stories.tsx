// GradientSparkle 스토리 — AI 표시 반짝이의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { GradientSparkle } from './GradientSparkle';

const meta = {
  title: 'Components/Media/GradientSparkle',
  component: GradientSparkle,
  parameters: {
    docs: {
      description: {
        component: `
AI가 채워 준다는 걸 알리는 반짝이 별이에요. 주황에서 분홍·보라로 번지는 색이에요.

### 언제 쓰나요
- 답변 가이드, 롤플레이 아이디어 추천처럼 AI가 만들어 준 내용 옆에 써요.

### 이렇게 쓰지 마세요
- AI와 상관없는 곳에 꾸밈으로 쓰지 마세요. 표시의 뜻이 흐려져요.
`,
      },
    },
  },
  args: { size: 24 },
  argTypes: {
    size: {
      description: '별 크기(px)예요.',
      control: { type: 'range', min: 12, max: 64, step: 2 },
    },
  },
} satisfies Meta<typeof GradientSparkle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 기본 크기예요. */
export const Default: Story = {};

/** 글 옆에 놓인 모습이에요. */
export const WithLabel: Story = {
  render: (args) => (
    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
      <GradientSparkle {...args} size={16} />
      아이디어 추천받기
    </span>
  ),
};
