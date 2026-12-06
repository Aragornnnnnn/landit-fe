// HeaderAction 스토리 — 머리 오른쪽 아이콘 칸의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';

import { HeaderAction } from './HeaderAction';
import { CalendarIcon, MailIcon, UserIcon } from './Icons';

const meta = {
  title: 'Components/Navigation/HeaderAction',
  component: HeaderAction,
  parameters: {
    docs: {
      description: {
        component: `
화면 머리 오른쪽에 놓는 아이콘 버튼 한 칸이에요. 크기를 여기서 정해 두어서, 몇 칸을 늘어놓아도 같은 크기로 보여요.

### 언제 쓰나요
- 편지함·기록·내 정보처럼 자주 가는 곳으로 바로 이동하는 버튼에 써요.

### 이렇게 쓰지 마세요
- 아이콘 옆에 글자를 붙이지 마세요. 뜻은 아이콘만으로 통해야 해요.

### 접근성
- \`label\`은 눈에 안 보이지만 화면 낭독기가 읽어요. 꼭 넣어 주세요.
- 누를 수 있는 영역은 44px이에요. 아이콘이 작아도 손가락으로 누르기 편해요.
`,
      },
    },
  },
  args: { label: '편지함', onClick: fn(), children: <MailIcon size={22} /> },
  argTypes: {
    label: { description: '화면 낭독기가 읽는 이름이에요.' },
    children: { description: '보여 줄 아이콘이에요. 크기는 22px로 맞춰요.' },
    href: {
      description: '넣으면 그 주소로 이동하는 링크가 돼요. 없으면 버튼이에요.',
    },
    onClick: { description: '눌렀을 때 할 일이에요. 링크여도 함께 불려요.' },
  },
} satisfies Meta<typeof HeaderAction>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 누르면 할 일을 하는 버튼형이에요. */
export const Button: Story = {};

/** 누르면 다른 화면으로 이동하는 링크형이에요. */
export const Link: Story = { args: { href: '/mailbox' } };

/** 여러 칸을 늘어놓아도 크기가 같아요. */
export const Row: Story = {
  render: () => (
    <div className="flex justify-end gap-1">
      <HeaderAction label="기록" onClick={fn()}>
        <CalendarIcon size={22} />
      </HeaderAction>
      <HeaderAction label="편지함" onClick={fn()}>
        <MailIcon size={22} />
      </HeaderAction>
      <HeaderAction label="내 정보" href="/me">
        <UserIcon size={22} />
      </HeaderAction>
    </div>
  ),
};
