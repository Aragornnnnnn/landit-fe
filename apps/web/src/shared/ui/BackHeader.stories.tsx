// BackHeader 스토리 — 뒤로가기가 있는 화면 머리의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';

import { BackHeader } from './BackHeader';
import { HeaderAction } from './HeaderAction';
import { MoreHorizontalIcon } from './Icons';

const meta = {
  title: 'Components/Navigation/BackHeader',
  component: BackHeader,
  parameters: {
    docs: {
      description: {
        component: `
들어온 화면 맨 위에 붙는 머리예요. 왼쪽에 뒤로가기, 가운데에 제목, 오른쪽에 동작 버튼을 둘 수 있어요.

### 언제 쓰나요
- 탭이 아닌, 눌러서 들어온 화면(설정, 편지함, 기록)에 써요.

### 알아 두세요
- 안드로이드 뒤로가기 버튼도 \`onBack\`을 불러요. 화면 왼쪽 버튼과 같은 일을 해요.
- 본문이 스크롤되기 시작하면 \`hasShadow\`를 켜서 머리와 본문 사이에 경계를 만들어요.
- 아이폰 노치 아래로 내려오도록 위쪽 여백이 자동으로 들어가요.
`,
      },
    },
  },
  args: { onBack: fn() },
  argTypes: {
    onBack: {
      description:
        '뒤로가기(화면 버튼·안드로이드 뒤로가기)를 눌렀을 때 할 일이에요.',
    },
    title: { description: '가운데 제목이에요. 없으면 비워 둬요.' },
    hasShadow: {
      description: '본문이 스크롤됐을 때 켜요. 아래에 옅은 그림자가 생겨요.',
      table: { defaultValue: { summary: 'false' } },
    },
    trailing: {
      description: '오른쪽 끝에 둘 동작이에요. 보통 HeaderAction을 넣어요.',
    },
    transparent: {
      description:
        '화면 배경이 머리 뒤까지 이어질 때 켜요. 머리가 자기 바탕색을 칠하지 않아요.',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  // 머리는 화면 맨 위에 붙는 부품이라 바깥 여백을 걷어 낸다
  decorators: [
    (Story) => (
      <div className="-m-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BackHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 뒤로가기만 있는 가장 단순한 머리예요. */
export const BackOnly: Story = {};

/** 가운데에 화면 제목을 둬요. */
export const WithTitle: Story = { args: { title: '설정' } };

/** 오른쪽에 동작 버튼을 둬요. */
export const WithTrailing: Story = {
  args: {
    title: '편지함',
    trailing: (
      <HeaderAction label="더 보기" onClick={fn()}>
        <MoreHorizontalIcon size={22} />
      </HeaderAction>
    ),
  },
};

/** 본문이 스크롤됐을 때 모습이에요. */
export const WithShadow: Story = { args: { title: '설정', hasShadow: true } };
