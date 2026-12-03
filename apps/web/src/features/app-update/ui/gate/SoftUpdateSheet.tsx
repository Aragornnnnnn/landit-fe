// 소프트 업데이트 시트 — 닫을 수 있고, 명시적으로 미룰 수 있는 버튼도 제공한다
import { useTranslations } from 'next-intl';

import { BottomSheet } from '@/shared/ui/BottomSheet';
import { Button } from '@/shared/ui/Button';

import { goToStore } from '../../model/goToStore';

interface SoftUpdateSheetProps {
  reason: string | null;
  onClose: () => void;
}

export const SoftUpdateSheet = ({ reason, onClose }: SoftUpdateSheetProps) => {
  const t = useTranslations('appUpdate.softUpdate');
  return (
    <BottomSheet open onClose={onClose}>
      <BottomSheet.Header align="center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/character/landy-fighting.webp"
          alt={t('mascotLabel')}
          className="mb-4 object-contain"
          style={{ width: 120, height: 120 }}
        />
        <BottomSheet.Title>{t('title')}</BottomSheet.Title>
        <BottomSheet.Description>
          {reason?.trim() || t('defaultReasonBody')}
        </BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Footer direction="column">
        <Button onClick={goToStore}>{t('updateButton')}</Button>
        <BottomSheet.TextButton onClick={onClose}>
          {t('laterButton')}
        </BottomSheet.TextButton>
      </BottomSheet.Footer>
    </BottomSheet>
  );
};
