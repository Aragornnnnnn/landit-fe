// Modal 스토리 — 화면 가운데 뜨는 공용 모달의 문서와 예시
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button } from './Button';
import { Modal } from './Modal';

const meta = {
  title: 'Components/Overlays/Modal',
  component: Modal,
  parameters: {
    docs: {
      story: { inline: false, height: '480px' },
      description: {
        component: `
화면 가운데 뜨는 창이에요. 꼭 봐야 하는 안내를 보여 줄 때 써요.

### 언제 쓰나요
- 앱 업데이트처럼 지금 꼭 알려야 하는 안내에 써요.
- 행동을 고르게 할 때는 모달보다 아래에서 올라오는 BottomSheet를 먼저 생각해 주세요.

### 닫을 수 있는 모달과 없는 모달
- 기본은 닫을 수 있어요. 오른쪽 위 X, 배경, Escape, 뒤로가기로 닫혀요.
- \`dismissible\`을 끄면 본문 버튼으로만 닫혀요. 강제 업데이트처럼 꼭 거쳐야 할 때만 써요.
`,
      },
    },
  },
  args: {
    open: true,
    onClose: () => {},
    label: '안내',
    dismissible: true,
    children: null,
  },
  argTypes: {
    open: { description: '모달이 열려 있는지예요.' },
    onClose: {
      description: 'X·배경·Escape·뒤로가기로 닫으려 할 때 불려요.',
    },
    dismissible: {
      description: '끄면 X가 사라지고 배경·Escape·뒤로가기로 닫히지 않아요.',
      table: { defaultValue: { summary: 'true' } },
    },
    label: {
      description: '화면 낭독기가 읽는 창 이름이에요. 눈에는 안 보여요.',
    },
    children: { description: '모달 안 내용이에요.' },
  },
  render: function Render(args) {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button onClick={() => setOpen(true)}>모달 열기</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)}>
          <h2 className="text-17 font-bold text-foreground">안내</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            모달 본문이에요.
          </p>
          <Button size="md" className="mt-5" onClick={() => setOpen(false)}>
            확인
          </Button>
        </Modal>
      </>
    );
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 닫을 수 있는 기본 모달이에요. 오른쪽 위 X가 보여요. */
export const Dismissible: Story = {};

/** 닫을 수 없는 모달이에요. X가 없고 본문 버튼으로만 닫혀요. */
export const NotDismissible: Story = { args: { dismissible: false } };
