// Button 스토리 — 앱 공용 3D 버튼의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';

import { Button } from './Button';

const meta = {
  title: 'Components/Actions/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: `
사용자가 다음 행동을 하도록 이끄는 버튼이에요. 아래쪽에 그림자가 깔려 있고, 누르면 꾹 눌리듯 내려앉아요.

### 언제 쓰나요
- 화면의 핵심 행동(대화 시작, 확인, 저장)을 할 때 써요.
- 너비는 기본으로 부모를 꽉 채워요. 좁게 쓰려면 \`className\`으로 너비를 줘요.

### 이렇게 쓰지 마세요
- 한 화면에 \`primary\` 버튼을 여러 개 두지 마세요. 가장 중요한 행동 하나에만 써요.
- 글 속 링크처럼 가벼운 이동에는 쓰지 마세요.
`,
      },
    },
  },
  args: {
    children: '대화 시작할게요',
    variant: 'primary',
    size: 'lg',
    onClick: fn(),
  },
  argTypes: {
    variant: {
      description:
        '버튼 색이에요. `primary`는 핵심 행동, `secondary`·`ghost`는 보조 행동, `danger`는 되돌릴 수 없는 행동, `success`는 완료, `white`는 색 배경 위에서 써요.',
      control: 'select',
      options: ['primary', 'white', 'secondary', 'ghost', 'danger', 'success'],
      table: { defaultValue: { summary: 'primary' } },
    },
    size: {
      description:
        '버튼 높이예요. `lg` 56px는 화면 하단 큰 버튼, `md` 48px는 시트·카드 안, `sm` 40px는 작은 보조 버튼에 써요.',
      control: 'inline-radio',
      options: ['lg', 'md', 'sm'],
      table: { defaultValue: { summary: 'lg' } },
    },
    loading: {
      description:
        '처리 중이면 켜요. 빙글 도는 표시가 나오고, 끝날 때까지 다시 누를 수 없어요.',
      table: { defaultValue: { summary: 'false' } },
    },
    disabled: {
      description: '지금은 누를 수 없을 때 켜요. 흐려지고 눌리지 않아요.',
    },
    children: { description: '버튼에 적을 글이에요.' },
    onClick: { description: '눌렀을 때 할 일이에요.' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 가장 많이 쓰는 기본 버튼이에요. */
export const Primary: Story = {};

/** 저장·요청처럼 시간이 걸리는 동안이에요. 연달아 눌러 두 번 보내는 걸 막아요. */
export const Loading: Story = { args: { loading: true } };

/** 조건이 갖춰지지 않아 아직 누를 수 없는 상태예요. */
export const Disabled: Story = { args: { disabled: true } };

/** 색을 한눈에 비교해요. `white`는 주황 배경 위에서 쓰는 버튼이라 배경을 깔았어요. */
export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      {(['primary', 'secondary', 'ghost', 'danger', 'success'] as const).map(
        (variant) => (
          <Button key={variant} {...args} variant={variant}>
            {variant}
          </Button>
        ),
      )}
      <div className="rounded-xl bg-primary p-3">
        <Button {...args} variant="white">
          white
        </Button>
      </div>
    </div>
  ),
};

/** 크기를 한눈에 비교해요. */
export const AllSizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      {(['lg', 'md', 'sm'] as const).map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
};
