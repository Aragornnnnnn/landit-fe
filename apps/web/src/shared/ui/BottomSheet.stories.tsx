// BottomSheet 스토리 — 화면 아래에서 올라오는 공용 시트의 문서와 예시
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { BottomSheet } from './BottomSheet';
import { Button } from './Button';

const meta = {
  title: 'Components/Overlays/BottomSheet',
  component: BottomSheet,
  parameters: {
    // 화면 위에 덮이는 부품이라 문서에서도 폰 한 장 크기 안에 띄운다
    docs: {
      story: { inline: false, height: '560px' },
      description: {
        component: `
화면 아래에서 올라오는 창이에요. 지금 보던 화면을 떠나지 않고 선택하거나 확인받을 때 써요.

### 언제 쓰나요
- 나가기·삭제처럼 한 번 더 확인받을 때 써요.
- 몇 가지 중 하나를 고르게 할 때(더 보기 메뉴, 설정 값) 써요.

### 이렇게 쓰지 마세요
- 내용이 길어 스크롤이 길어지면 시트 대신 새 화면으로 보여 주세요.
- 시트 위에 또 시트를 겹치지 마세요.

### 닫는 방법
배경을 누르거나, Escape 키, 안드로이드 뒤로가기로 닫혀요. 여러 개가 겹쳐 있으면 맨 위 하나만 닫혀요.

### 접근성
\`BottomSheet.Title\`로 제목을 넣으면 화면 낭독기가 그 제목을 시트 이름으로 읽어요. 제목이 없으면 이름 없는 창이 되니 꼭 넣어 주세요.
`,
      },
    },
  },
  args: { open: false, onClose: () => {}, children: null },
  argTypes: {
    open: { description: '시트가 열려 있는지예요.' },
    onClose: {
      description:
        '배경·Escape·뒤로가기로 닫으려 할 때 불려요. 여기서 `open`을 `false`로 바꿔야 실제로 닫혀요.',
    },
    children: {
      description:
        '시트 안 내용이에요. 맨 위에 `BottomSheet.Title`을 넣어 주세요.',
    },
  },
} satisfies Meta<typeof BottomSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

const SheetDemo = ({ body }: { body: React.ReactNode }) => {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button onClick={() => setOpen(true)}>시트 열기</Button>
      <BottomSheet open={open} onClose={() => setOpen(false)}>
        <BottomSheet.Title className="text-17 font-bold text-foreground">
          시트 제목
        </BottomSheet.Title>
        {body}
        <div className="mt-5">
          <Button size="md" onClick={() => setOpen(false)}>
            확인
          </Button>
        </div>
      </BottomSheet>
    </>
  );
};

/** 제목·설명·버튼으로 이루어진 기본 모양이에요. 배경을 눌러 닫아 보세요. */
export const Default: Story = {
  render: () => (
    <SheetDemo
      body={
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          설명을 적는 자리예요.
        </p>
      }
    />
  ),
};

/** 내용이 아주 긴 경우예요. 지금은 높이 제한이 없어 화면 위로 넘쳐요. LAN-894에서 고칠 모습이에요. */
export const LongContent: Story = {
  render: () => (
    <SheetDemo
      body={
        <div className="mt-2 space-y-3 text-sm leading-6 text-muted-foreground">
          {Array.from({ length: 30 }, (_, index) => (
            <p key={index}>{index + 1}번째 줄이에요.</p>
          ))}
        </div>
      }
    />
  ),
};
