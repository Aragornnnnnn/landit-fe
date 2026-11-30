// RetryNotice 스토리 — 불러오기 실패 안내의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';

import { RetryNotice } from './RetryNotice';

const meta = {
  title: 'Components/Feedback/RetryNotice',
  component: RetryNotice,
  parameters: {
    docs: {
      description: {
        component: `
내용을 불러오지 못했을 때 그 자리에 띄우는 안내예요. 무엇이 실패했는지 알리고 다시 시도할 버튼을 줘요.

### 언제 쓰나요
- 서버에서 목록·화면 내용을 받아 오지 못했을 때, 로딩 표시 대신 띄워요.

### 이렇게 쓰지 마세요
- 저장 실패처럼 사용자가 방금 한 행동의 실패는 Toast로 알려 주세요.

### 알아 두세요
- 뜨자마자 화면 낭독기가 읽어요.
- 다시 시도를 누르면 어느 화면이었는지(\`screen\`)와 함께 지표가 기록돼요.
`,
      },
    },
  },
  args: {
    screen: 'scenario',
    message: '시나리오를 불러오지 못했어요.',
    onRetry: fn(),
  },
  argTypes: {
    screen: { description: '어느 화면의 실패인지예요. 지표를 나누는 데 써요.' },
    message: { description: '무엇을 불러오지 못했는지 알려 주는 글이에요.' },
    onRetry: { description: '다시 시도를 눌렀을 때 할 일이에요.' },
    fill: {
      description:
        '켜면 남은 세로 공간의 가운데에 놓여요. 화면 본문 전체가 이 안내로 바뀔 때 써요.',
      table: { defaultValue: { summary: 'false' } },
    },
  },
} satisfies Meta<typeof RetryNotice>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 본문 위쪽에 놓이는 기본 모양이에요. */
export const Default: Story = {};

/** 화면 본문 전체가 안내로 바뀐 경우예요. 가운데에 놓여요. */
export const Fill: Story = {
  args: { fill: true },
  decorators: [
    (Story) => (
      <div className="flex h-[500px] flex-col">
        <Story />
      </div>
    ),
  ],
};
