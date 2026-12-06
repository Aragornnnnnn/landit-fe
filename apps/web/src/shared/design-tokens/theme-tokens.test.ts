// 전역 스타일에서 디자인 토큰을 읽는 규칙의 계약 테스트
import { describe, expect, it } from 'vitest';

import { readThemeTokens } from './theme-tokens';

const CSS = `
@import 'tailwindcss';

@theme inline {
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);

  --font-sans:
    'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont,
    sans-serif;

  --radius-sm: calc(var(--radius) * 0.6);
  --radius-lg: var(--radius);

  /* 글자 크기 — 배율을 받는다 */
  --text-sm: calc(0.875rem * var(--font-scale));
  --text-17: calc(17px * var(--font-scale));
}

:root {
  --primary: var(--orange-500);
  --orange-500: #e07a3a;
}
`;

describe('readThemeTokens', () => {
  it('@theme 블록의 토큰을 색·글자·둥글기로 나눠 읽는다', () => {
    const tokens = readThemeTokens(CSS);

    expect(tokens.color.map((token) => token.name)).toEqual([
      'primary',
      'primary-foreground',
    ]);
    expect(tokens.radius.map((token) => token.name)).toEqual(['sm', 'lg']);
    expect(tokens.text.map((token) => token.name)).toEqual(['sm', '17']);
  });

  it(':root의 원시 값과 다른 갈래(font)는 읽지 않는다', () => {
    const tokens = readThemeTokens(CSS);

    const names = [...tokens.color, ...tokens.text, ...tokens.radius].map(
      (token) => token.cssVar,
    );
    expect(names).not.toContain('--orange-500');
    expect(names).not.toContain('--font-sans');
  });

  it('토큰마다 CSS 변수 이름과 적힌 값을 같이 준다', () => {
    const [primary] = readThemeTokens(CSS).color;

    expect(primary).toMatchObject({
      cssVar: '--color-primary',
      value: 'var(--primary)',
    });
  });

  it.each([
    { label: 'px로 적힌 크기', name: '17', px: 17 },
    { label: 'rem으로 적힌 크기', name: 'sm', px: 14 },
  ])('$label는 배율 1일 때의 px로 바꿔 준다', ({ name, px }) => {
    const token = readThemeTokens(CSS).text.find((t) => t.name === name);

    expect(token?.px).toBe(px);
  });

  it('@theme 블록이 없으면 빈 묶음을 준다', () => {
    expect(readThemeTokens(':root { --primary: red; }')).toEqual({
      color: [],
      text: [],
      radius: [],
    });
  });
});
