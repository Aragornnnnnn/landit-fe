// 스몰톡 종료 확인 — X로 튕겨 나가는 대신 "직접 끝내보라"고 한 번 권한다.
// 작별 인사를 하면 상대가 알아채고 대화를 마무리해 주는데, 그 길을 모르면 X로만 나가게 된다.
// 그래도 끝내겠다면 종료 버튼이 대화를 완료로 처리해 피드백까지 이어 준다
'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { BottomSheet } from '@/shared/ui/BottomSheet';
import { Button } from '@/shared/ui/Button';

interface SmallTalkExitSheetProps {
  open: boolean;
  // 따라 말해 볼 작별 인사 예시
  goodbyePhrase: string;
  // 완료 요청을 기다리는 중 — 두 버튼을 막는다
  completing: boolean;
  // 대화 종료하기 — 지금 완료하고 오늘의 스몰톡으로 간다
  onComplete: () => void;
  // 직접 대화 마무리하기 — 시트를 닫고 작별 인사를 하러 대화로 돌아간다
  onClose: () => void;
}

export const SmallTalkExitSheet = ({
  open,
  goodbyePhrase,
  completing,
  onComplete,
  onClose,
}: SmallTalkExitSheetProps) => {
  const t = useTranslations('conversation.smallTalkExitSheet');
  return (
    <BottomSheet open={open} onClose={onClose}>
      <BottomSheet.Header align="center">
        <Image
          src="/images/character/landy-goodbye-card.webp"
          alt=""
          width={96}
          height={96}
          className="mb-1 size-24"
        />
        <BottomSheet.Title>{t('title')}</BottomSheet.Title>
        <BottomSheet.Description>{t('description')}</BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Body>
        <div className="rounded-2xl bg-selected px-4 py-3 text-left">
          <p className="text-13 font-semibold text-accent">
            {t('goodbyeCaption')}
          </p>
          <p className="mt-1 text-sm font-medium text-foreground">
            “{goodbyePhrase}”
          </p>
        </div>
      </BottomSheet.Body>
      <BottomSheet.Footer direction="column">
        <Button disabled={completing} onClick={onClose}>
          {t('closeButton')}
        </Button>
        <BottomSheet.TextButton disabled={completing} onClick={onComplete}>
          {t('completeButton')}
        </BottomSheet.TextButton>
      </BottomSheet.Footer>
    </BottomSheet>
  );
};
