// 마이페이지 설정 시트 한 벌 — 제목·한 줄 설명·내용·닫기. 진동·음성·대화 설정이 같은 모양으로 열린다
import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';

import { BottomSheet } from '@/shared/ui/BottomSheet';
import { Button } from '@/shared/ui/Button';

interface SettingSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  // 제목 오른쪽 보조 동작(들어보기 같은 것)
  trailing?: ReactNode;
  children: ReactNode;
}

export const SettingSheet = ({
  open,
  onClose,
  title,
  description,
  trailing,
  children,
}: SettingSheetProps) => {
  const t = useTranslations('me.settingSheet');
  return (
    <BottomSheet open={open} onClose={onClose}>
      <BottomSheet.Header>
        <div className="flex items-center justify-between">
          <BottomSheet.Title>{title}</BottomSheet.Title>
          {trailing}
        </div>
        {description && (
          <BottomSheet.Description>{description}</BottomSheet.Description>
        )}
      </BottomSheet.Header>
      <BottomSheet.Body>{children}</BottomSheet.Body>
      <BottomSheet.Footer>
        <Button type="button" variant="ghost" size="md" onClick={onClose}>
          {t('closeButton')}
        </Button>
      </BottomSheet.Footer>
    </BottomSheet>
  );
};
