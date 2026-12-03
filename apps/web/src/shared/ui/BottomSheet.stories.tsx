// BottomSheet 스토리 — 화면 아래에서 올라오는 공용 시트의 문서와 예시
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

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

### 짜는 법
- \`BottomSheet.Header\` 안에 \`Title\`(제목)과 \`Description\`(설명)을 넣어요. 제목 모양은 시트가 정해요(20px 굵게).
- 내용은 \`BottomSheet.Body\`에 넣어요. 화면의 90%를 넘으면 본문만 스크롤돼요.
- 버튼은 \`BottomSheet.Footer\`에 넣어요. 둘이면 같은 너비로 나란히 놓여요.
- 주 버튼 하나와 미루거나 그만두는 길을 둘 때는 \`Footer\`를 \`direction="column"\`으로 바꾸고, 아래에 \`BottomSheet.TextButton\`을 넣어요.

### 확인 시트의 버튼
- 하던 일을 잃을 수 있을 때만 물어요. 되돌릴 수 있는 가벼운 행동에는 묻지 마세요. 묻는 횟수가 많으면 아무도 읽지 않아요.
- 나가기처럼 떠나는 확인은 떠나는 버튼을 왼쪽 회색, 머무는 버튼을 오른쪽 주황으로 둬요. 실수로 눌러도 하던 일이 안전하게요.
- 삭제처럼 되돌릴 수 없는 확인은 그만두는 버튼을 왼쪽 회색, 지우는 버튼을 오른쪽 빨강(\`danger\`)으로 둬요.
- 버튼 글은 "확인/취소" 대신 "나가기/계속하기"처럼 무슨 일이 일어나는지 적어요.

### 닫는 방법
- 기본은 손잡이를 잡고 끌어내리거나, 배경을 누르거나, 뒤로가기로 닫아요. 닫기(X) 버튼은 없어요.
- 실수로 닫히면 안 되는 시트(이름 입력, 탈퇴)는 \`showHandle={false}\`로 손잡이와 끌어내리기를 끄고, \`showCloseButton\`으로 닫기 버튼을 켜요.
- 본문과 입력칸을 눌러서는 끌리지 않아요. 스크롤과 글자 선택이 먼저예요.

### 이렇게 쓰지 마세요
- 내용이 화면의 90%를 넘을 만큼 길면 시트 대신 새 화면으로 보여 주세요.
- 시트 위에 또 시트를 겹치지 마세요.

### 접근성
\`BottomSheet.Title\`은 시트 이름으로, \`BottomSheet.Description\`은 시트 설명으로 화면 낭독기가 읽어요. 제목이 없으면 이름 없는 창이 되니 꼭 넣어 주세요.
`,
      },
    },
  },
  args: { open: false, onClose: () => {}, children: null },
  argTypes: {
    open: { description: '시트가 열려 있는지예요.' },
    onClose: {
      description:
        '끌어내리기·배경·Escape·뒤로가기·닫기 버튼으로 닫으려 할 때 불려요. 여기서 `open`을 `false`로 바꿔야 실제로 닫혀요.',
    },
    children: {
      description: '`Header`·`Body`·`Footer`로 짠 시트 안 내용이에요.',
    },
    showHandle: {
      description:
        '손잡이를 보여 줄지예요. 끄면 끌어내려 닫는 동작도 같이 꺼져요.',
      table: { defaultValue: { summary: 'true' } },
    },
    showCloseButton: {
      description:
        '오른쪽 위 닫기(X) 버튼을 보여 줄지예요. 실수로 닫히면 안 되는 시트에서 켜요.',
      table: { defaultValue: { summary: 'false' } },
    },
  },
} satisfies Meta<typeof BottomSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

// 시트 안 문구는 실제 화면의 문구 키를 그대로 쓴다 — 툴바에서 언어를 바꾸면 일본어로도 볼 수 있다
const useSheetOpen = () => {
  const [open, setOpen] = useState(true);
  return { open, show: () => setOpen(true), hide: () => setOpen(false) };
};

/** 제목·설명·버튼 두 개의 기본 모양이에요. 손잡이를 끌어내리거나 배경을 눌러 닫아 보세요. */
export const Default: Story = {
  render: function Render() {
    const t = useTranslations('conversation.smallTalkExitSheet');
    const sheet = useSheetOpen();
    return (
      <>
        <Button onClick={sheet.show}>시트 열기</Button>
        <BottomSheet open={sheet.open} onClose={sheet.hide}>
          <BottomSheet.Header>
            <BottomSheet.Title>{t('title')}</BottomSheet.Title>
            <BottomSheet.Description>
              {t('description')}
            </BottomSheet.Description>
          </BottomSheet.Header>
          <BottomSheet.Footer>
            <Button variant="ghost" size="md" onClick={sheet.hide}>
              {t('completeButton')}
            </Button>
            <Button size="md" onClick={sheet.hide}>
              {t('closeButton')}
            </Button>
          </BottomSheet.Footer>
        </BottomSheet>
      </>
    );
  },
};

/** 떠나려는 사람에게 한 번 더 묻는 확인 시트예요. 머무는 버튼이 오른쪽 주황이에요. (대화 나가기 시트) */
export const Confirm: Story = {
  render: function Render() {
    const t = useTranslations('conversation.exitConfirmSheet');
    const sheet = useSheetOpen();
    return (
      <>
        <Button onClick={sheet.show}>시트 열기</Button>
        <BottomSheet open={sheet.open} onClose={sheet.hide}>
          <BottomSheet.Header align="center">
            <Image
              src="/images/character/landy-crying.webp"
              alt=""
              width={96}
              height={96}
              className="mb-1 size-24"
            />
            <BottomSheet.Title>{t('title')}</BottomSheet.Title>
            <BottomSheet.Description>
              {t('description')}
            </BottomSheet.Description>
          </BottomSheet.Header>
          <BottomSheet.Footer>
            <Button variant="ghost" size="md" onClick={sheet.hide}>
              {t('confirmButton')}
            </Button>
            <Button size="md" onClick={sheet.hide}>
              {t('continueButton')}
            </Button>
          </BottomSheet.Footer>
        </BottomSheet>
      </>
    );
  },
};

/** 되돌릴 수 없는 일을 묻는 확인 시트예요. 지우는 버튼이 오른쪽 빨강이에요. (시나리오 삭제 시트) */
export const ConfirmDanger: Story = {
  render: function Render() {
    const t = useTranslations('roleplay.delete');
    const sheet = useSheetOpen();
    return (
      <>
        <Button onClick={sheet.show}>시트 열기</Button>
        <BottomSheet open={sheet.open} onClose={sheet.hide}>
          <BottomSheet.Header align="center">
            <Image
              src="/images/character/landy-bad.webp"
              alt=""
              width={96}
              height={96}
              className="mb-1 size-24"
            />
            <BottomSheet.Title>{t('title')}</BottomSheet.Title>
            <BottomSheet.Description>
              {t('emptyDescription')}
            </BottomSheet.Description>
          </BottomSheet.Header>
          <BottomSheet.Footer>
            <Button variant="ghost" size="md" onClick={sheet.hide}>
              {t('keepButton')}
            </Button>
            <Button variant="danger" size="md" onClick={sheet.hide}>
              {t('confirmButton')}
            </Button>
          </BottomSheet.Footer>
        </BottomSheet>
      </>
    );
  },
};

/** 주 버튼 아래에 글자 버튼을 둔 시트예요. (스몰톡 나가기 시트) */
export const WithTextButton: Story = {
  render: function Render() {
    const t = useTranslations('conversation.smallTalkExitSheet');
    const sheet = useSheetOpen();
    return (
      <>
        <Button onClick={sheet.show}>시트 열기</Button>
        <BottomSheet open={sheet.open} onClose={sheet.hide}>
          <BottomSheet.Header align="center">
            <Image
              src="/images/character/landy-goodbye-card.webp"
              alt=""
              width={96}
              height={96}
              className="mb-1 size-24"
            />
            <BottomSheet.Title>{t('title')}</BottomSheet.Title>
            <BottomSheet.Description>
              {t('description')}
            </BottomSheet.Description>
          </BottomSheet.Header>
          <BottomSheet.Footer direction="column">
            <Button onClick={sheet.hide}>{t('closeButton')}</Button>
            <BottomSheet.TextButton onClick={sheet.hide}>
              {t('completeButton')}
            </BottomSheet.TextButton>
          </BottomSheet.Footer>
        </BottomSheet>
      </>
    );
  },
};

/** 실수로 닫히면 안 되는 시트예요. 손잡이를 끄고 닫기 버튼을 켰어요. (닉네임 바꾸기 시트) */
export const WithCloseButton: Story = {
  render: function Render() {
    const t = useTranslations('me.nicknameSheet');
    const sheet = useSheetOpen();
    return (
      <>
        <Button onClick={sheet.show}>시트 열기</Button>
        <BottomSheet
          open={sheet.open}
          onClose={sheet.hide}
          showHandle={false}
          showCloseButton
        >
          <BottomSheet.Header>
            <BottomSheet.Title>{t('title')}</BottomSheet.Title>
            <BottomSheet.Description>{t('subtitle')}</BottomSheet.Description>
          </BottomSheet.Header>
          <BottomSheet.Body>
            <input
              aria-label={t('inputLabel')}
              placeholder={t('inputPlaceholder')}
              className="w-full rounded-xl border border-input px-4 py-3 text-15 outline-none focus:border-primary"
            />
          </BottomSheet.Body>
          <BottomSheet.Footer>
            <Button size="md" onClick={sheet.hide}>
              {t('saveButton')}
            </Button>
          </BottomSheet.Footer>
        </BottomSheet>
      </>
    );
  },
};

/** 내용이 화면의 90%를 넘는 경우예요. 제목과 버튼은 그 자리에 있고 본문만 스크롤돼요. */
export const LongContent: Story = {
  render: function Render() {
    const t = useTranslations('conversation.smallTalkExitSheet');
    const sheet = useSheetOpen();
    return (
      <>
        <Button onClick={sheet.show}>시트 열기</Button>
        <BottomSheet open={sheet.open} onClose={sheet.hide}>
          <BottomSheet.Header>
            <BottomSheet.Title>{t('title')}</BottomSheet.Title>
          </BottomSheet.Header>
          <BottomSheet.Body>
            <div className="space-y-3 text-sm leading-6 text-muted-foreground">
              {Array.from({ length: 30 }, (_, index) => (
                <p key={index}>{t('description')}</p>
              ))}
            </div>
          </BottomSheet.Body>
          <BottomSheet.Footer>
            <Button size="md" onClick={sheet.hide}>
              {t('closeButton')}
            </Button>
          </BottomSheet.Footer>
        </BottomSheet>
      </>
    );
  },
};
