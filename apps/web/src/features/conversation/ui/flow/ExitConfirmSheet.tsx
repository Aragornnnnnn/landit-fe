// 대화 종료 확인 바텀시트 — 뒤로가기 시 바로 나가지 않고 진행 중인 대화가 사라짐을 알린다. 우는 랜디로 이탈을 한 번 붙잡는다
'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { BottomSheet } from '@/shared/ui/BottomSheet';
import { Button } from '@/shared/ui/Button';

interface ExitConfirmSheetProps {
  open: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const ExitConfirmSheet = ({
  open,
  onConfirm,
  onClose,
}: ExitConfirmSheetProps) => {
  const t = useTranslations('conversation.exitConfirmSheet');
  return (
    <BottomSheet open={open} onClose={onClose}>
      <BottomSheet.Header align="center">
        <Image
          src="/images/character/landy-crying.webp"
          alt=""
          width={96}
          height={96}
          className="mb-1 size-24"
        />
        <BottomSheet.Title>{t('title')}</BottomSheet.Title>
        <BottomSheet.Description>{t('description')}</BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Footer>
        <Button variant="ghost" size="md" onClick={onConfirm}>
          {t('confirmButton')}
        </Button>
        <Button size="md" onClick={onClose}>
          {t('continueButton')}
        </Button>
      </BottomSheet.Footer>
    </BottomSheet>
  );
};
