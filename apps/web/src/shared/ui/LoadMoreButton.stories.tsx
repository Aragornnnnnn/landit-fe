// LoadMoreButton 스토리 — 목록 끝 "더 보기"의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';

import { LoadMoreButton } from './LoadMoreButton';

const meta = {
  title: 'Components/Actions/LoadMoreButton',
  component: LoadMoreButton,
  parameters: {
    docs: {
      description: {
        component: `
목록 맨 아래에서 다음 내용을 더 불러오는 버튼이에요. 목록의 마지막 한 줄처럼 보이게 같은 여백을 써요.

### 언제 쓰나요
- 기록·편지함처럼 항목이 많아 한 번에 다 보여 주지 않는 목록 끝에 써요.

### 이렇게 쓰지 마세요
- 더 불러올 내용이 없으면 버튼을 숨겨 주세요.
`,
      },
    },
  },
  args: { loading: false, onClick: fn() },
  argTypes: {
    loading: { description: '다음 내용을 불러오는 중이면 켜요.' },
    onClick: { description: '눌렀을 때 다음 내용을 불러와요.' },
  },
} satisfies Meta<typeof LoadMoreButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 누를 수 있는 기본 상태예요. */
export const Default: Story = {};

/** 불러오는 중이에요. */
export const Loading: Story = { args: { loading: true } };
