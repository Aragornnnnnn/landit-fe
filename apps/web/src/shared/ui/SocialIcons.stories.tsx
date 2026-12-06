// SocialIcons 스토리 — 소셜 로그인 브랜드 아이콘의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { AppleIcon, GoogleIcon, KakaoIcon } from './SocialIcons';

const meta = {
  title: 'Components/Media/SocialIcons',
  component: KakaoIcon,
  parameters: {
    docs: {
      description: {
        component: `
카카오·구글·애플 로그인 버튼에 들어가는 브랜드 아이콘이에요.

### 이렇게 쓰지 마세요
- 브랜드 색과 모양은 각 회사의 가이드를 따라야 해요. 색을 바꾸거나 늘려 쓰지 마세요.
`,
      },
    },
  },
  argTypes: { size: { description: '아이콘 크기(px)예요.' } },
} satisfies Meta<typeof KakaoIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 세 아이콘을 실제 로그인 버튼 바탕색 위에 놓았어요. */
export const All: Story = {
  render: () => (
    <div className="flex gap-3">
      <span className="flex size-12 items-center justify-center rounded-xl bg-[#FEE500]">
        <KakaoIcon />
      </span>
      <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-white">
        <GoogleIcon />
      </span>
      <span className="flex size-12 items-center justify-center rounded-xl bg-black text-white">
        <AppleIcon />
      </span>
    </div>
  ),
};
