// 랜딩 주소 언어 처리 검증 — 루트만 언어 주소로 보내고, 언어 주소에는 손대지 않는다
import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';

import { config, proxy } from './proxy';

const request = (path: string, headers: Record<string, string> = {}) =>
  new NextRequest(new URL(path, 'https://www.landit.im'), { headers });

describe('proxy', () => {
  it('루트는 기기 언어의 랜딩으로 잠시 보낸다(307)', () => {
    // Given 일본어 기기
    const response = proxy(
      request('/', { 'accept-language': 'ja-JP,ja;q=0.9' }),
    );

    // Then /ja로 보낸다
    expect(response.status).toBe(307);
    expect(response.headers.get('location')).toBe('https://www.landit.im/ja');
  });

  it('저장 언어 쿠키가 기기 언어보다 먼저다', () => {
    const response = proxy(
      request('/', { 'accept-language': 'ja-JP', cookie: 'landit-locale=ko' }),
    );

    expect(response.headers.get('location')).toBe('https://www.landit.im/ko');
  });

  it('언어 정보가 없으면(검색 봇 등) 한국어 랜딩으로 보낸다', () => {
    expect(proxy(request('/')).headers.get('location')).toBe(
      'https://www.landit.im/ko',
    );
  });

  it('보낼 때 유입 딱지(쿼리)를 그대로 넘긴다', () => {
    const response = proxy(
      request('/?utm_source=instagram&utm_medium=bio', {
        'accept-language': 'ko-KR',
      }),
    );

    expect(response.headers.get('location')).toBe(
      'https://www.landit.im/ko?utm_source=instagram&utm_medium=bio',
    );
  });

  it('루트에서만 돈다 — 언어 주소(/ko·/ja)는 미리 만들어 둔 페이지를 그대로 내보낸다', () => {
    expect(config.matcher).toEqual(['/']);
  });
});
