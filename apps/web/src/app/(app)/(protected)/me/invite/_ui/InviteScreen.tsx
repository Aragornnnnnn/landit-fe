'use client';

// 친구 초대 이벤트 화면 — 둘이 쌓는 적립금, 초대로 쌓인 적립금과 상한 진행, 쌓는 방법, 내 코드(복사), 보내기 버튼.
// 자세한 조건은 헤더 ⓘ 시트로 뺀다 — 화면에는 받는 이유와 방법만 둔다
import { useState, type ReactNode } from 'react';
import { EVENTS } from '@landit/analytics';
import { useRouter } from 'next/navigation';

import type { ReferralReward } from '@/features/referral/api/referral';
import type { InviteOffer } from '@/features/referral/model/inviter-reward';
import { useInviteOffer } from '@/features/referral/model/useInviteOffer';
import { useInviteShare } from '@/features/referral/model/useInviteShare';
import { useReferralCode } from '@/features/referral/model/useReferralCode';
import { useReferralRewardsQuery } from '@/features/referral/model/useReferralRewardsQuery';
import { Coin } from '@/features/reward/ui/common/Coin';
import { track } from '@/shared/analytics';
import { backToMyPage } from '@/shared/lib/routes';
import { formatWon } from '@/shared/lib/won';
import { BackHeader } from '@/shared/ui/BackHeader';
import { BottomSheet } from '@/shared/ui/BottomSheet';
import { Button } from '@/shared/ui/Button';
import { Emoji } from '@/shared/ui/emoji';
import { HeaderAction } from '@/shared/ui/HeaderAction';
import { ChevronDownIcon, InfoIcon } from '@/shared/ui/Icons';
import { RetryNotice } from '@/shared/ui/RetryNotice';
import { showToast } from '@/shared/ui/toast';

import { inviteEventViewOf, stepRewardsOf } from '../_model/invite-event';
import {
  inviteRewardRowOf,
  shownInviteRewardsOf,
} from '../_model/invite-reward-row';

// 네 자씩 끊어 보여 준다 — 말로 불러 주거나 눈으로 옮겨 칠 때 덜 틀린다. 복사는 붙인 그대로
const CODE_GROUP = 4;
const displayCode = (code: string) =>
  `${code.slice(0, CODE_GROUP)}–${code.slice(CODE_GROUP)}`;

// 받은 내역은 최근 몇 건만 — 나머지는 「모두 보기」로 그 자리에서 펼친다(많아야 상한 인원만큼이라 따로 화면을 두지 않는다)
const RECENT_COUNT = 3;

export const InviteScreen = () => {
  const router = useRouter();
  const { summary, offer } = useInviteOffer();
  const rewards = useReferralRewardsQuery();
  const code = useReferralCode();
  const { ready, share } = useInviteShare();
  const [infoOpen, setInfoOpen] = useState(false);

  const view = offer
    ? inviteEventViewOf({
        offer,
        invitedCount: summary.data?.invitedCount ?? 0,
        earnedWon: summary.data?.inviterCreditedWon ?? 0,
      })
    : null;

  const copyCode = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      track(EVENTS.REFERRAL_CODE_COPIED);
      showToast('초대 코드를 복사했어요', 'success');
    } catch {
      showToast('초대 코드를 복사하지 못했어요', 'error');
    }
  };

  return (
    <main className="flex h-dvh flex-col bg-background">
      <BackHeader
        title="친구 초대 이벤트"
        onBack={() => backToMyPage(router)}
        trailing={
          offer && (
            <HeaderAction
              label="친구 초대 안내"
              onClick={() => setInfoOpen(true)}
            >
              <InfoIcon size={22} />
            </HeaderAction>
          )
        }
      />

      <div className="flex-1 overflow-y-auto px-5 pt-3 pb-6">
        {summary.isError ? (
          <RetryNotice
            screen="referral_invite"
            message={summary.error.message}
            onRetry={() => summary.refetch()}
          />
        ) : (
          <div className="flex flex-col gap-4">
            {offer && view && (
              <>
                <h2 className="pt-1 text-center text-xl font-black break-keep text-foreground">
                  {view.title}
                </h2>
                <RewardSplit offer={offer} />
                <Progress
                  view={view}
                  earnedWon={summary.data?.inviterCreditedWon ?? 0}
                  offer={offer}
                  rewards={rewards.data}
                  rewardsFailed={rewards.isError}
                  onRetryRewards={() => rewards.refetch()}
                />
                <Steps offer={offer} />
              </>
            )}

            {/* 초대 보상이 꺼져 있으면 코드를 받은 친구도 등록에서 거절된다 — 보내게 두지 않고 쉬는 중이라고만 알린다 */}
            {summary.data && !offer && (
              <p className="rounded-2xl bg-secondary px-4 py-5 text-center text-15 font-bold break-keep text-muted-foreground">
                지금은 친구 초대 이벤트를 하지 않아요
              </p>
            )}

            {offer && (
              <div className="flex items-center gap-2 rounded-2xl border border-border bg-card py-3 pr-3 pl-4">
                <div className="min-w-0 flex-1">
                  <p className="text-12 font-medium text-muted-foreground">
                    내 초대 코드
                  </p>
                  <p className="text-22 font-black tracking-wide text-foreground">
                    {code ? displayCode(code) : '—'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!code}
                  aria-label="초대 코드 복사"
                  onClick={() => void copyCode()}
                  className="rounded-full bg-secondary px-3.5 py-2 text-sm font-bold text-secondary-foreground active:opacity-80 disabled:opacity-45"
                >
                  복사
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {(offer || summary.isPending) && (
        <div className="px-5 pt-3 pb-[max(var(--safe-area-inset-bottom),20px)]">
          <Button disabled={!ready || !offer} onClick={() => void share()}>
            {view?.shareLabel ?? '친구에게 초대 코드 보내기'}
          </Button>
        </div>
      )}

      {offer && (
        <InfoSheet
          open={infoOpen}
          offer={offer}
          onClose={() => setInfoOpen(false)}
        />
      )}
    </main>
  );
};

// 나와 초대받은 친구가 각각 얼마를 받는지 — 두 사람 얼굴로 누가 받는지 먼저 읽히게 한다. 조건은 아래 띠 한 줄
const RewardSplit = ({ offer }: { offer: InviteOffer }) => (
  <div className="overflow-hidden rounded-[20px] bg-invite">
    <div className="flex items-center px-3 pt-5 pb-4">
      <SplitSide emoji="🙋" who="나" won={offer.inviterWon} />
      {offer.inviteeWon > 0 && (
        <>
          <span aria-hidden className="h-[72px] w-px bg-invite-strip" />
          <SplitSide emoji="🙆‍♂️" who="초대 받은 친구" won={offer.inviteeWon} />
        </>
      )}
    </div>
    <p className="bg-invite-strip py-2.5 text-center text-13 font-bold text-invite-ink">
      친구가 가입할 때 내 코드를 넣으면 바로 적립돼요
    </p>
  </div>
);

const SplitSide = ({
  emoji,
  who,
  won,
}: {
  emoji: string;
  who: string;
  won: number;
}) => (
  <div className="flex flex-1 flex-col items-center gap-1">
    <Emoji className="size-11">{emoji}</Emoji>
    <p className="mt-1 text-13 font-bold text-muted-foreground">{who}</p>
    <p className="text-xl font-black text-foreground">
      <span className="text-primary">{formatWon(won)}</span> 적립
    </p>
  </div>
);

// 초대로 쌓인 적립금과 상한까지의 진행, 적립 내역 — 상한을 채우면 적립된 금액 한 마디로 바꾼다
const Progress = ({
  view,
  earnedWon,
  offer,
  rewards,
  rewardsFailed,
  onRetryRewards,
}: {
  view: ReturnType<typeof inviteEventViewOf>;
  earnedWon: number;
  offer: InviteOffer;
  rewards: ReferralReward[] | undefined;
  rewardsFailed: boolean;
  onRetryRewards: () => void;
}) => {
  if (view.full)
    return (
      <div className="rounded-[20px] bg-invite px-5 py-5 text-center">
        <p className="text-13 font-bold text-primary">{view.fullLabel}</p>
        <p className="mt-1 text-xl font-black text-foreground">
          <span className="text-primary">{formatWon(earnedWon)}</span>
          {view.fullAllEarned ? '이 모두 적립됐어요' : '이 적립됐어요'}
        </p>
        {offer.inviteeWon > 0 && (
          <p className="mt-1 text-13 font-medium text-muted-foreground">
            이제 초대하면 친구만 {formatWon(offer.inviteeWon)}이 적립돼요
          </p>
        )}
      </div>
    );

  return (
    <div className="rounded-[20px] bg-invite p-5">
      <p className="text-13 font-bold text-muted-foreground">
        친구 초대로 쌓인 적립금
      </p>
      <p className="mt-0.5 flex items-center gap-1.5 text-2xl font-black text-foreground">
        <Coin size={26} />
        {formatWon(earnedWon)}
      </p>

      <div className="mt-4 flex items-center justify-between text-13 font-bold">
        <span className="text-foreground">{view.countLabel}</span>
        {view.progressLabel && (
          <span className="text-muted-foreground tabular-nums">
            {view.progressLabel}
          </span>
        )}
      </div>
      {view.ratio !== null && (
        <div
          role="progressbar"
          aria-label="초대 받은 친구"
          aria-valuemin={0}
          aria-valuemax={1}
          aria-valuenow={view.ratio}
          className="mt-2 h-2 overflow-hidden rounded-full bg-invite-strip"
        >
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${view.ratio * 100}%` }}
          />
        </div>
      )}

      <div className="mt-4 rounded-2xl bg-card px-4 py-1">
        {rewardsFailed ? (
          <RetryNotice
            screen="referral_invite"
            message="받은 내역을 불러오지 못했어요"
            onRetry={onRetryRewards}
          />
        ) : (
          <RewardRows rewards={rewards} />
        )}
      </div>
    </div>
  );
};

// 초대한 사람으로 받은 것만 서버가 걸러 준다 — 상한을 넘겨 0원이 된 건 여기서 뺀다
const RewardRows = ({ rewards }: { rewards: ReferralReward[] | undefined }) => {
  const [expanded, setExpanded] = useState(false);
  if (!rewards) return null;
  const rows = shownInviteRewardsOf(rewards).map(inviteRewardRowOf);
  if (rows.length === 0)
    return (
      <p className="py-4 text-center text-13 font-medium text-muted-foreground">
        아직 가입한 친구가 없어요
      </p>
    );
  const shown = expanded ? rows : rows.slice(0, RECENT_COUNT);
  return (
    <>
      <ul>
        {shown.map((row) => (
          <li key={row.id} className="flex items-center gap-3 py-3">
            <span className="min-w-0 flex-1">
              <span className="block text-15 font-bold text-foreground">
                {row.title}
              </span>
              <span className="mt-0.5 block text-12 font-medium text-muted-foreground">
                {row.dateLabel}
                {!row.settled && ` · ${row.statusLabel}`}
              </span>
            </span>
            <span
              className={`shrink-0 text-15 font-black tabular-nums ${row.settled ? 'text-primary' : 'text-muted-foreground/60'} ${row.canceled ? 'line-through' : ''}`}
            >
              {row.amountLabel}
            </span>
          </li>
        ))}
      </ul>
      {rows.length > RECENT_COUNT && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((open) => !open)}
          className="flex w-full items-center justify-center gap-1 pt-1 pb-3 text-13 font-bold text-muted-foreground"
        >
          {expanded ? '접기' : '모두 보기'}
          <ChevronDownIcon
            size={14}
            className={expanded ? 'rotate-180' : undefined}
          />
        </button>
      )}
    </>
  );
};

// 받는 방법 — 단계마다 한 줄로만
const Steps = ({ offer }: { offer: InviteOffer }) => {
  const rewards = stepRewardsOf(offer);
  const steps = [
    '내 초대 코드 보내기',
    '친구가 코드 넣고 가입하면',
    <>
      바로{' '}
      {rewards.map((part, index) => (
        <span key={part.who}>
          {index > 0 && ' · '}
          {part.who} <Won won={part.won} />
        </span>
      ))}{' '}
      적립
    </>,
  ];
  return (
    <div className="rounded-[20px] bg-card p-5">
      <h3 className="text-15 font-black text-foreground">이렇게 쌓여요</h3>
      <ol className="mt-1">
        {steps.map((step, index) => (
          <li key={index} className="flex items-center gap-3.5 pt-3.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-black text-foreground">
              {index + 1}
            </span>
            <span className="text-15 font-bold text-foreground">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
};

const Won = ({ won }: { won: number }) => (
  <span className="text-primary">{formatWon(won)}</span>
);

// 안내 한 줄 — 점은 따로 두어 둘째 줄이 점 아래가 아니라 글자 첫머리에 맞춰 내려간다
const InfoItem = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-1.5">
    <span aria-hidden>·</span>
    <span>{children}</span>
  </li>
);

// 헤더 ⓘ — 돈이 어디로 가는지, 취소될 수 있는 경우, 이벤트 기간만. 화면에서 이미 말한 건 되풀이하지 않는다
const InfoSheet = ({
  open,
  offer,
  onClose,
}: {
  open: boolean;
  offer: InviteOffer;
  onClose: () => void;
}) => (
  <BottomSheet open={open} onClose={onClose}>
    <BottomSheet.Header>
      <BottomSheet.Title>친구 초대 안내</BottomSheet.Title>
    </BottomSheet.Header>
    <BottomSheet.Body>
      <ul className="flex flex-col gap-2 text-14 leading-[1.55] font-medium break-keep text-foreground/80">
        <InfoItem>
          적립금은 100일 프리미엄 이용권을 결제하면, 100일 뒤 환급금과 함께
          돌려받아요.
        </InfoItem>
        <InfoItem>
          친구 1명당 {formatWon(offer.inviterWon)}
          {offer.maxWon !== null &&
            `, 최대 ${formatWon(offer.maxWon)}까지`}{' '}
          적립돼요.
        </InfoItem>
        <InfoItem>이벤트는 11월 20일(금)까지예요.</InfoItem>
        <InfoItem>
          이벤트는 일찍 끝나거나 적립 금액이 바뀔 수 있으며, 이미 적립된 금액은
          유지돼요.
        </InfoItem>
        <InfoItem>
          부정한 방법으로 참여하면 적립이 취소되고, 서비스 이용이 제한될 수
          있어요.
        </InfoItem>
      </ul>
    </BottomSheet.Body>
    <BottomSheet.Footer>
      <Button onClick={onClose}>확인했어요</Button>
    </BottomSheet.Footer>
  </BottomSheet>
);
