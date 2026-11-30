// Typography 토큰 페이지 — 글자 크기 단계를 실제 크기 예문과 코드에서 쓰인 횟수로 보여 준다
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import globalsCss from '@/app/globals.css?raw';

import { countClassUsage } from './class-usage';
import { readThemeTokens } from './theme-tokens';

// 앱 코드(스토리·테스트 제외)를 글자로 읽어 클래스 쓰임을 센다 — 스토리북에서만 읽고 앱 번들에는 들어가지 않는다
const APP_SOURCES = Object.values(
  import.meta.glob<string>(
    [
      '../../**/*.{ts,tsx}',
      '!../../**/*.stories.{ts,tsx}',
      '!../../**/*.test.{ts,tsx}',
      '!../../**/*.d.ts',
    ],
    { query: '?raw', import: 'default', eager: true },
  ),
);

// 이만큼 이상 쓰인 단계를 "많이 씀"으로 표시한다
const FREQUENT_USAGE = 30;

const SAMPLE = '랜딧으로 영어 대화를 연습해요 Aa 123';

const TypeScale = () => {
  const { text } = readThemeTokens(globalsCss);
  const usage = countClassUsage(
    APP_SOURCES,
    text.map((token) => `text-${token.name}`),
  );
  const sorted = [...text].sort(
    (a, b) => a.px - b.px || a.name.localeCompare(b.name),
  );

  return (
    <ul className="flex flex-col divide-y divide-border">
      {sorted.map((token) => {
        const className = `text-${token.name}`;
        const count = usage[className];
        const twins = text.filter(
          (other) => other.px === token.px && other.name !== token.name,
        );
        return (
          <li key={token.name} className="flex flex-col gap-1 py-3">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-12 text-muted-foreground">
              <span className="font-semibold text-foreground">{className}</span>
              <span>{token.px}px</span>
              <span>{count}회</span>
              {count >= FREQUENT_USAGE && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-11 font-bold text-primary-foreground">
                  많이 씀
                </span>
              )}
              {twins.map((twin) => (
                <span
                  key={twin.name}
                  className="rounded-full bg-secondary px-2 py-0.5 text-11"
                >
                  같은 크기 text-{twin.name}
                </span>
              ))}
            </span>
            <span
              className="truncate text-foreground"
              style={{ fontSize: token.value }}
            >
              {SAMPLE}
            </span>
          </li>
        );
      })}
    </ul>
  );
};

const meta = {
  title: 'Foundations/Typography',
  component: TypeScale,
  parameters: {
    docs: {
      description: {
        component: `
앱에서 쓰는 글자 크기 단계예요. 작은 것부터 큰 것 순서로, 실제 크기 예문과 코드에서 쓰인 횟수를 함께 보여 줘요.

### 쓰는 법
- 클래스 이름은 \`text-크기\`예요. 예: \`text-15\`, \`text-sm\`.
- 새 화면에서는 "많이 씀" 표시가 붙은 단계부터 골라요. 자주 쓰는 크기를 쓸수록 화면끼리 글자 크기가 맞아요.

### 이렇게 쓰지 마세요
- \`text-[17px]\`처럼 크기를 직접 적지 마세요. 마이페이지의 글자 크기 설정이 적용되지 않아요.

### 알아 두세요
- 글자 크기는 이름이 두 벌이에요. \`text-sm\`과 \`text-14\`처럼 같은 크기에 이름이 둘인 단계는 "같은 크기" 표시가 붙어요.
- 단계를 줄이는 정리는 바텀시트 정비(LAN-894)에서 시작해요. 이 페이지는 지금 현황을 보여 줘요.
- 크기와 횟수는 앱 전역 스타일과 앱 코드에서 바로 읽어요. 스토리·테스트 파일은 세지 않아요.
`,
      },
    },
  },
} satisfies Meta<typeof TypeScale>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 글자 크기 단계 전체예요. 많이 쓰는 단계와 이름이 겹치는 단계가 표시돼요. */
export const Scale: Story = {};
