// 요청 언어 설정 검증 — 랜딩은 주소가 정한 언어를 쓰고 요청 헤더를 읽지 않는다(정적 생성 조건), 앱 화면은 쿠키·기기 언어로 정한다
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { headersMock, cookiesMock } = vi.hoisted(() => ({
  headersMock: vi.fn(),
  cookiesMock: vi.fn(),
}));

vi.mock('next/headers', () => ({ headers: headersMock, cookies: cookiesMock }));
// getRequestConfig는 받은 함수를 그대로 돌려준다 — 설정 함수 자체를 부르며 검증한다
vi.mock('next-intl/server', () => ({
  getRequestConfig: (create: unknown) => create,
}));

type RequestConfig = (params: {
  requestLocale: Promise<string | undefined>;
}) => Promise<{ locale: string }>;

const loadConfig = async () =>
  (await import('./request')).default as unknown as RequestConfig;

describe('요청 언어 설정', () => {
  beforeEach(() => {
    headersMock.mockResolvedValue(new Headers({ 'accept-language': 'ko-KR' }));
    cookiesMock.mockResolvedValue({ get: () => undefined });
  });

  it('랜딩이 주소 언어를 정해 두면 그 언어를 쓰고 요청 헤더·쿠키를 읽지 않는다', async () => {
    // Given 랜딩 레이아웃이 /ja로 언어를 정해 둔 요청
    const config = await loadConfig();

    // When 문구 설정을 만들면
    const { locale } = await config({ requestLocale: Promise.resolve('ja') });

    // Then 일본어이고, 요청마다 달라지는 값(헤더·쿠키)에 기대지 않는다
    expect(locale).toBe('ja');
    expect(headersMock).not.toHaveBeenCalled();
    expect(cookiesMock).not.toHaveBeenCalled();
  });

  it('주소 언어가 없는 앱 화면은 저장 언어 쿠키를 기기 언어보다 먼저 본다', async () => {
    // Given 한국어 기기에 일본어로 저장한 사람
    cookiesMock.mockResolvedValue({
      get: (name: string) =>
        name === 'landit-locale' ? { value: 'ja' } : undefined,
    });
    const config = await loadConfig();

    // When 언어가 정해지지 않은 요청이면
    const { locale } = await config({
      requestLocale: Promise.resolve(undefined),
    });

    // Then 쿠키의 일본어를 쓴다
    expect(locale).toBe('ja');
  });

  it('주소 언어·쿠키가 없으면 기기 언어로 정한다', async () => {
    headersMock.mockResolvedValue(new Headers({ 'accept-language': 'ja-JP' }));
    const config = await loadConfig();

    const { locale } = await config({
      requestLocale: Promise.resolve(undefined),
    });

    expect(locale).toBe('ja');
  });
});
