// 앱 화면 루트 레이아웃 — 언어는 요청마다 저장 언어 쿠키·기기 언어로 정한다. 로그인·학습·약관 화면이 함께 쓰는 분석, 브릿지, 동기화, 데이터 공급자를 둔다. 랜딩은 따로 루트 레이아웃을 둬 이 묶음과 요청마다 렌더를 받지 않는다
import type { Metadata, Viewport } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';

import { AlarmPropertiesSync } from '@/features/alarm/ui/AlarmPropertiesSync';
import { AlarmSync } from '@/features/alarm/ui/AlarmSync';
import { AppUpdateGate } from '@/features/app-update/ui/AppUpdateGate';
import { PushDeviceSync } from '@/features/notification/ui/PushDeviceSync';
import { ProfilePropertiesSync } from '@/features/onboarding/ui/ProfilePropertiesSync';
import { RewardPropertiesSync } from '@/features/reward/ui/RewardPropertiesSync';
import { SubscriptionPropertiesSync } from '@/features/subscription/ui/my-subscription/SubscriptionPropertiesSync';
import { IdentifySync } from '@/features/subscription/ui/purchase/IdentifySync';
import { WidgetChangeSync } from '@/features/widget/ui/WidgetChangeSync';
import { WidgetDataSync } from '@/features/widget/ui/WidgetDataSync';
import {
  AnalyticsBootstrap,
  LanguagePropertySync,
  PageViewTracker,
  TrackingStatusSync,
} from '@/shared/analytics';
import { BridgeListener } from '@/shared/bridge/BridgeListener';
import { PlatformMarkerSync } from '@/shared/bridge/PlatformMarkerSync';
import { FontScaleSync } from '@/shared/font-scale/FontScaleSync';
import { GlobalHaptics } from '@/shared/haptics';
import { LocaleGate } from '@/shared/i18n/LocaleGate';
import { MessagesProvider } from '@/shared/i18n/MessagesProvider';
import { NativeLocaleSync } from '@/shared/i18n/NativeLocaleSync';
import { MonitoringBootstrap } from '@/shared/monitoring/MonitoringBootstrap';
import { Toaster } from '@/shared/ui/toast';

import { RootDocument, rootMetadata, rootViewport } from '../root-document';
import { Providers } from './providers';

export const metadata: Metadata = rootMetadata;
export const viewport: Viewport = rootViewport;

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 저장 언어 쿠키(없으면 Accept-Language)로 정한 화면 언어 — API 요청도 html lang을 읽어 같은 언어를 보낸다
  const locale = await getLocale();
  const tAlarm = await getTranslations('alarm');

  return (
    <RootDocument locale={locale}>
      <PlatformMarkerSync />
      <FontScaleSync />
      <AnalyticsBootstrap />
      <MonitoringBootstrap />
      <PageViewTracker />
      <BridgeListener />
      <GlobalHaptics />
      <Providers>
        {children}
        {/* 앱 업데이트 안내는 어느 화면에서나 뜬다 — 그 묶음만 여기서 더한다 */}
        <MessagesProvider namespaces={['appUpdate']}>
          <AppUpdateGate />
        </MessagesProvider>
        <PushDeviceSync />
        <LocaleGate />
        <NativeLocaleSync />
        <WidgetDataSync />
        <WidgetChangeSync />
        <TrackingStatusSync />
        <LanguagePropertySync />
        <AlarmSync title={tAlarm('lockScreen.title')} />
        <IdentifySync />
        <SubscriptionPropertiesSync />
        <ProfilePropertiesSync />
        <RewardPropertiesSync />
        <AlarmPropertiesSync />
      </Providers>
      <Toaster />
    </RootDocument>
  );
}
