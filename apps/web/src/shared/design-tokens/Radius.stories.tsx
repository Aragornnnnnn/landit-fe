// Radius 토큰 페이지 — 둥글기 단계를 견본과 함께 보여 준다
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import globalsCss from '@/app/globals.css?raw';

import { readThemeTokens } from './theme-tokens';

const RadiusScale = () => {
  const { radius } = readThemeTokens(globalsCss);

  return (
    <ul className="grid grid-cols-2 gap-4">
      {radius.map((token) => (
        <li key={token.name} className="flex flex-col gap-2">
          <span
            className="h-20 border-2 border-primary bg-primary-light"
            style={{ borderRadius: token.value }}
          />
          <span className="text-sm font-semibold text-foreground">
            rounded-{token.name}
          </span>
          <span className="text-12 text-muted-foreground">{token.value}</span>
        </li>
      ))}
    </ul>
  );
};

const meta = {
  title: 'Foundations/Radius',
  component: RadiusScale,
  parameters: {
    docs: {
      description: {
        component: `
모서리 둥글기 단계예요. 모든 단계가 기준값(\`--radius\`, 12px)의 배수라서, 기준값 하나를 바꾸면 앱 전체 둥글기가 같이 바뀌어요.

### 쓰는 법
- 클래스 이름은 \`rounded-단계\`예요. 예: \`rounded-lg\`, \`rounded-3xl\`.
- 지금 앱에서 가장 많이 쓰는 단계는 \`2xl\`(카드)이고, 그다음이 \`xl\`·\`lg\`(버튼·칩), \`3xl\`(시트·모달)이에요. \`4xl\`은 아직 쓰는 곳이 없어요.

### 이렇게 쓰지 마세요
- \`rounded-[14px]\`처럼 값을 직접 적지 마세요. 기준값을 바꿀 때 혼자 남아요.
`,
      },
    },
  },
} satisfies Meta<typeof RadiusScale>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 둥글기 단계 전체예요. */
export const Scale: Story = {};
