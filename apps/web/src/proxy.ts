// 랜딩 주소 언어 처리 — 루트(/)를 언어 랜딩으로 보낸다. /ko·/ja는 미리 만들어 둔 페이지라 여기서 손대지 않는다
import { NextResponse, type NextRequest } from 'next/server';

import { LOCALE_COOKIE, resolveRequestLocale } from '@/shared/i18n/locale';

export const proxy = (request: NextRequest) => {
  // 앱과 같은 순서로 정한다 — 저장 언어 쿠키, 기기 언어, 한국어. 셸도 처음엔 루트를 열어 이 길을 지난다
  const locale = resolveRequestLocale(
    request.cookies.get(LOCALE_COOKIE)?.value ?? null,
    request.headers.get('accept-language'),
  );
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  return NextResponse.redirect(url, 307);
};

export const config = {
  matcher: ['/'],
};
