// Emoji 스토리 — 토스페이스 이모지의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Emoji } from './Emoji';

const meta = {
  title: 'Components/Media/Emoji',
  component: Emoji,
  parameters: {
    docs: {
      description: {
        component: `
이모지를 토스페이스 그림으로 그려요. 폰마다 다른 이모지 모양 대신 어디서나 같은 모양으로 보여요.

### 쓰는 법
- 크기는 글자 크기를 따라가요. \`className="text-4xl"\`처럼 글자 크기로 정해요.
- 앱에 실린 목록에 없는 이모지는 폰 기본 이모지로 그려져요. 자리와 뜻은 그대로예요.

### 접근성
- 꾸밈용이면 \`label\`을 비워요. 화면 낭독기가 건너뛰어요.
- 뜻을 전하는 이모지(별점, 상태 표시)에는 \`label\`을 넣어요.
`,
      },
    },
  },
  args: { children: '🎉', className: 'text-5xl' },
  argTypes: {
    children: { description: '이모지 문자 하나예요.' },
    label: {
      description: '뜻을 전하는 이모지일 때만 넣어요. 화면 낭독기가 읽어요.',
    },
    className: { description: '크기(글자 크기)를 정해요.' },
  },
} satisfies Meta<typeof Emoji>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 기본 모양이에요. 위쪽 입력칸에 다른 이모지를 넣어 보세요. */
export const Default: Story = {};

/** 글 사이에 놓으면 글자 크기에 맞춰 들어가요. */
export const InText: Story = {
  render: () => (
    <p className="text-17 font-bold text-foreground">
      오늘도 대화 완료 <Emoji>🎉</Emoji> 내일 또 만나요 <Emoji>👋</Emoji>
    </p>
  ),
};
