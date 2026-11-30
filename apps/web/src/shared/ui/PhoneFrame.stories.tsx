// PhoneFrame 스토리 — 카드 속 폰 테두리의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { PhoneFrame } from './PhoneFrame';

const meta = {
  title: 'Components/Layout/PhoneFrame',
  component: PhoneFrame,
  parameters: {
    docs: {
      description: {
        component: `
카드 안에 작은 폰 화면을 그려 넣을 때 쓰는 검은 테두리예요. 안에는 코드로 그린 화면을 담아요.

### 언제 쓰나요
- 페이월·랜딩처럼 "앱에서 이렇게 보여요"를 설명하는 자리에 써요.

### 알아 두세요
- 크기는 \`className\`으로, 화면 모서리 둥글기는 \`radius\`로 정해요. 테두리는 그보다 1.5px 더 둥글어요.
`,
      },
    },
  },
  args: { radius: 20, className: 'h-72 w-36', children: null },
  argTypes: {
    radius: { description: '화면 모서리 둥글기(px)예요.' },
    className: { description: '테두리 전체 크기를 정해요.' },
    children: { description: '폰 화면 안에 그릴 내용이에요.' },
  },
} satisfies Meta<typeof PhoneFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 간단한 화면을 담은 모습이에요. */
export const Default: Story = {
  args: {
    children: (
      <div className="flex size-full flex-col gap-2 p-3">
        <div className="h-3 w-16 rounded-full bg-secondary" />
        <div className="h-20 rounded-xl bg-primary/20" />
        <div className="h-10 rounded-xl bg-secondary" />
        <div className="mt-auto h-8 rounded-lg bg-primary" />
      </div>
    ),
  },
};
