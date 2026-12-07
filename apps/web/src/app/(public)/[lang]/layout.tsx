// 랜딩 루트 레이아웃 — /ko·/ja 두 주소를 빌드 때 미리 만든다. 언어는 주소로 정하고 요청 헤더·쿠키는 읽지 않는다(읽으면 요청마다 렌더로 바뀐다). 방문·다운로드 누름·머문 시간은 LandingAnalytics가 남긴다
import type { Metadata, Viewport } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { RootDocument, rootMetadata } from '@/app/root-document';
import { isLocale, LOCALES } from '@/shared/i18n/locale';

import { LandingAnalytics } from './_ui/LandingAnalytics';

// 지원 언어가 아닌 첫 칸(/en, /foo)은 404다
export const dynamicParams = false;

// 웹 페이지는 확대를 막지 않는다 — 앱 화면(루트 레이아웃)은 확대를 막지만 랜딩·업데이트 기록·약관은 글자를 키워 읽을 수 있어야 한다
export const viewport: Viewport = {
  viewportFit: 'cover',
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = rootMetadata;

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

const LandingLocaleLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) => {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  // 하위 페이지의 next-intl 호출이 요청 헤더 대신 이 언어를 쓰게 한다
  setRequestLocale(lang);

  return (
    <RootDocument locale={lang}>
      {children}
      <LandingAnalytics />
    </RootDocument>
  );
};

export default LandingLocaleLayout;
