// StarRating 스토리 — 별점 표시의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { StarRating } from './StarRating';

const meta = {
  title: 'Components/Progress/StarRating',
  component: StarRating,
  parameters: {
    docs: {
      description: {
        component: `
대화 결과를 별 3개 만점으로 보여 줘요. 반 개 단위까지 그려요.

### 언제 쓰나요
- 대화 피드백 총평, 지난 대화 기록 목록에서 결과를 한눈에 보여 줄 때 써요.

### 알아 두세요
- 사용자가 직접 누르는 별점 입력이 아니에요. 보여 주기만 해요.
- \`animate\`를 켜면 별이 하나씩 톡톡 튀어나와요. 총평처럼 결과를 처음 공개할 때만 켜요.
`,
      },
    },
  },
  args: { rating: 2, size: 40, animate: false },
  argTypes: {
    rating: {
      description: '별 개수예요. 0~3, 0.5 단위예요.',
      control: { type: 'range', min: 0, max: 3, step: 0.5 },
    },
    size: {
      description: '별 하나의 크기(px)예요.',
      table: { defaultValue: { summary: '14' } },
    },
    animate: {
      description: '켜면 별이 하나씩 튀어나와요.',
      table: { defaultValue: { summary: 'false' } },
    },
    className: { description: '바깥 여백 등을 줄 때 써요.' },
  },
} satisfies Meta<typeof StarRating>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 별 두 개예요. 조절 막대로 값을 바꿔 보세요. */
export const Default: Story = {};

/** 0개부터 3개까지 한눈에 비교해요. */
export const AllRatings: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {[0, 1, 1.5, 2, 3].map((rating) => (
        <StarRating key={rating} {...args} rating={rating} />
      ))}
    </div>
  ),
};

/** 결과를 공개할 때의 연출이에요. 다시 보려면 위쪽 새로고침을 눌러요. */
export const Animated: Story = { args: { rating: 3, animate: true } };
