// 알림 동의 바텀시트 — 풀스크린 프롬프트를 이미 본 유저에게 실행마다 가볍게 다시 청한다 (피그마 08-B)
'use client';

import { useTranslations } from 'next-intl';

import { BottomSheet } from '@/shared/ui/BottomSheet';
import { Button } from '@/shared/ui/Button';

import { LockScreenMockup } from './LockScreenMockup';

export const NotificationConsentSheet = ({
  onAccept,
  onDismiss,
}: {
  onAccept: () => void;
  onDismiss: () => void;
}) => {
  const t = useTranslations('notification.consentSheet');
  return (
    <BottomSheet open onClose={onDismiss}>
      <BottomSheet.Header align="center">
        <div className="mb-5 w-full text-left">
          <LockScreenMockup />
        </div>
        <BottomSheet.Title>{t('title')}</BottomSheet.Title>
        <BottomSheet.Description>{t('subtitle')}</BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Footer direction="column">
        <Button onClick={onAccept}>{t('acceptButton')}</Button>
        <BottomSheet.TextButton onClick={onDismiss}>
          {t('laterButton')}
        </BottomSheet.TextButton>
      </BottomSheet.Footer>
    </BottomSheet>
  );
};
