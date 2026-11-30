// Colors 토큰 페이지 — 전역 스타일의 색 토큰을 역할별로 묶어 견본·이름·실제 값으로 보여 준다
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import globalsCss from '@/app/globals.css?raw';

import { readThemeTokens, type ThemeToken } from './theme-tokens';

const GROUPS = [
  {
    title: '바탕과 글자',
    roots: ['background', 'foreground', 'card', 'popover', 'muted', 'accent'],
  },
  { title: '브랜드', roots: ['primary', 'secondary'] },
  { title: '상태', roots: ['destructive', 'success', 'toast'] },
  {
    title: '선과 겹침',
    roots: ['border', 'input', 'ring', 'backdrop', 'selected'],
  },
  {
    title: '기능별',
    roots: ['bubble', 'awkward', 'good', 'need', 'streak', 'letter', 'invite'],
  },
];

const rootOf = (token: ThemeToken) => token.name.split('-')[0];

// var(--primary) → 지금 화면에 적용된 실제 색 값
const resolvedColorOf = (token: ThemeToken) => {
  const inner = token.value.match(/var\((--[\w-]+)\)/)?.[1];
  if (!inner || typeof document === 'undefined') return token.value;
  return getComputedStyle(document.documentElement)
    .getPropertyValue(inner)
    .trim();
};

const ColorRow = ({ token }: { token: ThemeToken }) => (
  <li className="flex items-center gap-3 py-2">
    <span
      className="size-10 shrink-0 rounded-lg border border-border"
      style={{ background: token.value }}
    />
    <span className="min-w-0 flex-1">
      <span className="block text-sm font-semibold text-foreground">
        {token.name}
      </span>
      <span className="block text-12 break-all text-muted-foreground">
        bg-{token.name} · {token.value.replace('var(', '').replace(')', '')}
      </span>
    </span>
    <span className="shrink-0 font-mono text-12 text-muted-foreground">
      {resolvedColorOf(token)}
    </span>
  </li>
);

const ColorPalette = () => {
  const { color } = readThemeTokens(globalsCss);
  const grouped = GROUPS.map((group) => ({
    ...group,
    tokens: color.filter((token) => group.roots.includes(rootOf(token))),
  }));
  const rest = color.filter(
    (token) => !GROUPS.some((group) => group.roots.includes(rootOf(token))),
  );

  return (
    <div className="flex flex-col gap-6">
      {[...grouped, { title: '그 밖', roots: [], tokens: rest }]
        .filter((group) => group.tokens.length > 0)
        .map((group) => (
          <section key={group.title}>
            <h3 className="text-15 font-bold text-foreground">{group.title}</h3>
            <ul className="mt-1 divide-y divide-border">
              {group.tokens.map((token) => (
                <ColorRow key={token.name} token={token} />
              ))}
            </ul>
          </section>
        ))}
    </div>
  );
};

const meta = {
  title: 'Foundations/Colors',
  component: ColorPalette,
  parameters: {
    docs: {
      description: {
        component: `
앱에서 쓰는 색을 역할별로 모았어요. 화면을 만들 때는 이 이름으로 색을 골라요.

### 쓰는 법
- 클래스 이름은 \`bg-이름\`, \`text-이름\`, \`border-이름\`이에요. 예: \`bg-primary\`, \`text-muted-foreground\`.
- \`-foreground\`가 붙은 색은 같은 이름 바탕 위에 올리는 글자색이에요. \`bg-primary\` 위에는 \`text-primary-foreground\`를 써요.

### 이렇게 쓰지 마세요
- \`#e07a3a\` 같은 색 값을 코드에 직접 적지 마세요. 색을 바꿀 때 한 곳만 고치면 되도록 이름을 써요.
- 기능별 색(편지, 말풍선 등)은 그 기능에서만 써요. 다른 곳에 빌려 쓰면 뜻이 섞여요.

### 알아 두세요
- 견본과 오른쪽 값은 지금 앱 전역 스타일에서 바로 읽어요. 토큰 값을 바꾸면 이 페이지도 같이 바뀌어요.
`,
      },
    },
  },
} satisfies Meta<typeof ColorPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 색 토큰 전체예요. 견본, 클래스 이름, 실제 값을 함께 봐요. */
export const All: Story = {};
