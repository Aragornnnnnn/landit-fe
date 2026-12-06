// StoreIcons 스토리 — 앱 스토어 아이콘의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { AppStoreIcon, GooglePlayIcon } from './StoreIcons';

const meta = {
  title: 'Components/Media/StoreIcons',
  component: AppStoreIcon,
  parameters: {
    docs: {
      description: {
        component: `
앱 스토어·구글 플레이 아이콘이에요. 랜딩 페이지와 앱 받기 안내에서 써요.

### 이렇게 쓰지 마세요
- 스토어 로고는 각 회사의 가이드를 따라야 해요. 색을 바꾸거나 늘려 쓰지 마세요.
`,
      },
    },
  },
  argTypes: { size: { description: '아이콘 크기(px)예요.' } },
} satisfies Meta<typeof AppStoreIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 두 아이콘을 나란히 놓았어요. */
export const All: Story = {
  render: () => (
    <div className="flex gap-4">
      <AppStoreIcon size={40} />
      <GooglePlayIcon size={40} />
    </div>
  ),
};
