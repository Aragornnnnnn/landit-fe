// 전역 스타일(globals.css)의 @theme 블록에서 색·글자 크기·둥글기 토큰을 읽는다 — 스토리북 토큰 페이지가 쓴다

export interface ThemeToken {
  /** 유틸리티 클래스 뒤에 붙는 이름 (bg-primary의 primary, text-17의 17) */
  name: string;
  cssVar: string;
  value: string;
}

export interface TextToken extends ThemeToken {
  /** 글자 크기 배율이 1일 때의 px */
  px: number;
}

export interface ThemeTokens {
  color: ThemeToken[];
  text: TextToken[];
  radius: ThemeToken[];
}

const REM_PX = 16;

const themeBlockOf = (css: string) =>
  css.match(/@theme(?:\s+inline)?\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';

const pxOf = (value: string) => {
  const match = value.match(/([\d.]+)(px|rem)/);
  if (!match) return 0;
  const size = Number(match[1]);
  return match[2] === 'rem' ? size * REM_PX : size;
};

export const readThemeTokens = (css: string): ThemeTokens => {
  const tokens: ThemeTokens = { color: [], text: [], radius: [] };
  const block = themeBlockOf(css).replace(/\/\*[\s\S]*?\*\//g, '');

  for (const [, cssVar, group, name, rawValue] of block.matchAll(
    /(--(color|text|radius)-([\w-]+)):\s*([^;]+);/g,
  )) {
    const value = rawValue.replace(/\s+/g, ' ').trim();
    if (group === 'text')
      tokens.text.push({ name, cssVar, value, px: pxOf(value) });
    else tokens[group as 'color' | 'radius'].push({ name, cssVar, value });
  }

  return tokens;
};
