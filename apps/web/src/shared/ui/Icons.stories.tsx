// Icons 스토리 — 공용 선 아이콘 모음의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import * as Icons from './Icons';

const ICON_ENTRIES = Object.entries(Icons);

const IconGallery = ({
  size = 22,
  strokeWidth,
}: {
  size?: number;
  strokeWidth?: number;
}) => (
  <ul className="grid grid-cols-3 gap-2">
    {ICON_ENTRIES.map(([name, Icon]) => (
      <li
        key={name}
        className="flex flex-col items-center gap-2 rounded-xl bg-card p-3 text-foreground"
      >
        <Icon size={size} strokeWidth={strokeWidth} />
        <span className="text-11 break-all text-muted-foreground">
          {name.replace(/Icon$/, '')}
        </span>
      </li>
    ))}
  </ul>
);

const meta = {
  title: 'Components/Media/Icons',
  component: IconGallery,
  parameters: {
    docs: {
      description: {
        component: `
앱 곳곳에서 쓰는 선 아이콘 모음이에요. lucide 아이콘과 같은 모양을 코드로 직접 그려서, 아이콘 몇 개 때문에 라이브러리를 늘리지 않아요.

### 쓰는 법
\`import { MailIcon } from '@/shared/ui/Icons'\` 처럼 이름으로 가져와요. 색은 글자색(\`currentColor\`)을 따라가요.

### 알아 두세요
- 크기(\`size\`) 기본값은 22px이에요.
- 선 굵기는 \`strokeWidth\`로 바꿀 수 있어요.
- 새 아이콘이 필요하면 lucide에서 같은 모양을 찾아 이 파일에 더해요.
`,
      },
    },
  },
  args: { size: 22 },
  argTypes: {
    size: {
      description: '아이콘 크기(px)예요.',
      control: { type: 'range', min: 12, max: 48, step: 2 },
    },
    strokeWidth: {
      description: '선 굵기예요. 비워 두면 아이콘마다 정해진 값을 써요.',
      control: { type: 'range', min: 1, max: 3, step: 0.2 },
    },
  },
} satisfies Meta<typeof IconGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 모든 아이콘이에요. 크기와 굵기를 바꿔 보세요. */
export const All: Story = {};
