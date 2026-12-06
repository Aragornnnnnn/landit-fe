'use client';

// 표현 학습 중단 확인 바텀시트 — 예문까지 스텝에서 X로 나갈 때. 우는 랜디로 이탈을 한 번 붙잡는다
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { BottomSheet } from '@/shared/ui/BottomSheet';
import { Button } from '@/shared/ui/Button';

interface ExpressionExitSheetProps {
  open: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const ExpressionExitSheet = ({
  open,
  onConfirm,
  onClose,
}: ExpressionExitSheetProps) => {
  const t = useTranslations('expression.exitSheet');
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
