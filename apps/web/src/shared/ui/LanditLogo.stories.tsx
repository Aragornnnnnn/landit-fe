// LanditLogo 스토리 — 랜딧 글자 로고의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { LanditLogo } from './LanditLogo';

const meta = {
  title: 'Components/Media/LanditLogo',
  component: LanditLogo,
  parameters: {
    docs: {
      description: {
        component: `
랜딧 글자 로고예요. i 위의 점만 주황이에요.

### 쓰는 법
- 크기는 \`className\`으로 너비를 줘요(\`w-32\`). 높이는 비율대로 따라가요.
- 글자 색은 글자색(\`currentColor\`)을 따라가요. 주황 배경 위에서는 흰 글자로 써요.

### 이렇게 쓰지 마세요
- 점 색을 바꾸거나 글자 비율을 늘리지 마세요.
`,
      },
    },
  },
  args: { className: 'w-40 text-foreground' },
  argTypes: {
    className: { description: '크기(너비)와 글자색을 정해요.' },
  },
} satisfies Meta<typeof LanditLogo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 밝은 배경 위 기본 로고예요. */
export const Default: Story = {};

/** 주황 배경 위에서는 흰 글자로 써요. */
export const OnPrimary: Story = {
  render: () => (
    <div className="rounded-2xl bg-primary p-6">
      <LanditLogo className="w-40 text-white" />
    </div>
  ),
};
