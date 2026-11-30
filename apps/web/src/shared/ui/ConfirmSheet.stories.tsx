// ConfirmSheet 스토리 — 나가기·종료류 확인 시트의 문서와 예시
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';

import { Button } from './Button';
import { ConfirmSheet } from './ConfirmSheet';
import { Emoji } from './emoji';

const meta = {
  title: 'Components/Overlays/ConfirmSheet',
  component: ConfirmSheet,
  parameters: {
    docs: {
      story: { inline: false, height: '520px' },
      description: {
        component: `
"정말 나갈까요?"처럼 한 번 더 묻는 시트예요. 왼쪽은 떠나는 버튼, 오른쪽은 계속하는 버튼이에요.

### 언제 쓰나요
- 대화·학습 도중 나가려 할 때처럼, 하던 일을 잃을 수 있는 순간에 써요.

### 이렇게 쓰지 마세요
- 되돌릴 수 있는 가벼운 행동에는 묻지 마세요. 묻는 횟수가 많으면 아무도 읽지 않아요.
- 버튼 글은 "확인/취소" 대신 "나가기/계속하기"처럼 무슨 일이 일어나는지 적어 주세요.

### 버튼 배치
머무는 쪽(계속하기)을 오른쪽 주황 버튼으로 둬요. 실수로 눌러도 하던 일이 안전하게요.
`,
      },
    },
  },
  args: {
    open: true,
    title: '대화를 그만할까요?',
    description: '지금 나가면 이번 대화는 저장되지 않아요.',
    confirmLabel: '나가기',
    continueLabel: '계속하기',
    onConfirm: fn(),
    onClose: fn(),
  },
  argTypes: {
    open: { description: '시트가 열려 있는지예요.' },
    title: { description: '묻는 말이에요. 한 줄로 짧게 써요.' },
    description: {
      description: '그 결과로 무슨 일이 생기는지 알려 주는 글이에요.',
    },
    confirmLabel: {
      description: '왼쪽 회색 버튼 글이에요. 떠나는 행동이에요.',
    },
    continueLabel: {
      description: '오른쪽 주황 버튼 글이에요. 하던 일을 계속해요.',
    },
    onConfirm: { description: '왼쪽 버튼(떠나기)을 눌렀을 때 할 일이에요.' },
    onClose: {
      description: '오른쪽 버튼을 누르거나 시트를 닫았을 때 할 일이에요.',
    },
    top: {
      description: '제목 위에 넣을 그림이에요. 넣으면 가운데 정렬로 바뀌어요.',
    },
    extra: { description: '설명과 버튼 사이에 넣을 덧붙임이에요(예문 등).' },
  },
  // 열고 닫기를 직접 해 볼 수 있게 상태를 스토리 안에 둔다
  render: function Render(args) {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button onClick={() => setOpen(true)}>시트 열기</Button>
        <ConfirmSheet
          {...args}
          open={open}
          onConfirm={() => {
            args.onConfirm();
            setOpen(false);
          }}
          onClose={() => {
            args.onClose();
            setOpen(false);
          }}
        />
      </>
    );
  },
} satisfies Meta<typeof ConfirmSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 제목·설명·버튼 두 개의 기본 모양이에요. */
export const Default: Story = {};

/** 제목 위에 그림을 넣으면 가운데 정렬로 바뀌어요. */
export const WithTop: Story = {
  args: { top: <Emoji className="text-5xl">🚪</Emoji> },
};

/** 결정에 도움이 되는 내용을 설명 아래에 덧붙여요. */
export const WithExtra: Story = {
  args: {
    extra: (
      <div className="rounded-xl bg-secondary p-3 text-sm text-foreground">
        Could you say that again?
      </div>
    ),
  },
};
