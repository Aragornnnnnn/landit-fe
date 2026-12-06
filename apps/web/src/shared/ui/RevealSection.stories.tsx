// RevealSection 스토리 — 화면에 들어오면 펼쳐지는 섹션의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { RevealSection } from './RevealSection';

const meta = {
  title: 'Components/Layout/RevealSection',
  component: RevealSection,
  parameters: {
    docs: {
      description: {
        component: `
스크롤해서 화면에 들어오는 순간 안쪽 조각들이 차례로 떠오르는 섹션이에요.

### 쓰는 법
- 안쪽 조각에 \`reveal-up\` 클래스를 붙여요. \`style={{ '--i': 1 }}\`처럼 번호를 주면 그 순서대로 90ms씩 늦게 떠올라요.
- 다른 연출: \`reveal-highlight\`(형광펜), \`reveal-peek\`, \`reveal-mascot\`, \`reveal-money-rain\`.

### 알아 두세요
- 연출이 시작되기 전에도 내용은 그대로 보여요. 관찰이 멈춰도 빈 화면이 되지 않아요.
- 페이월처럼 길게 내려 읽는 소개 화면에만 써요.
`,
      },
    },
  },
} satisfies Meta<typeof RevealSection>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 아래로 스크롤하면 카드가 차례로 떠올라요. */
export const Default: Story = {
  render: () => (
    <div>
      <p className="h-[700px] pt-4 text-sm text-muted-foreground">
        아래로 스크롤해 보세요 ↓
      </p>
      <RevealSection className="flex flex-col gap-3 pb-40">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="reveal-up rounded-xl bg-card p-5 text-foreground shadow-sm"
            style={{ '--i': index } as React.CSSProperties}
          >
            {index + 1}번째 카드
          </div>
        ))}
      </RevealSection>
    </div>
  ),
};
