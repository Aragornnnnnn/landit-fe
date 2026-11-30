// Toast 스토리 — 잠깐 떴다 사라지는 안내의 문서와 예시
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button } from './Button';
import { showToast, Toaster, type ToastTone } from './toast';

const TONES: ToastTone[] = ['default', 'success', 'warning', 'error'];

const meta = {
  title: 'Components/Feedback/Toast',
  component: Toaster,
  parameters: {
    docs: {
      story: { inline: false, height: '420px' },
      description: {
        component: `
화면 아래에 2초 동안 떴다 사라지는 짧은 안내예요.

### 언제 쓰나요
- 저장했어요, 복사했어요처럼 방금 한 일의 결과를 가볍게 알려 줄 때 써요.

### 이렇게 쓰지 마세요
- 꼭 읽어야 하는 내용이나 버튼이 필요한 안내는 토스트로 보내지 마세요. 금방 사라져요.

### 쓰는 법
앱 맨 바깥에 \`<Toaster />\`를 한 번 두고, 어디서든 \`showToast('저장했어요', 'success')\`로 띄워요. 같은 안내를 연달아 띄우면 새로 그리지 않고 떠 있는 시간만 늘어나요.

### 색(tone)
- \`default\` 일반 안내
- \`success\` 잘 끝났어요
- \`warning\` 조심해 주세요
- \`error\` 실패했어요
`,
      },
    },
  },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 버튼을 눌러 색마다 띄워 보세요. 같은 버튼을 연달아 눌러도 깜빡이지 않아요. */
export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {TONES.map((tone) => (
        <Button
          key={tone}
          size="md"
          variant="ghost"
          onClick={() => showToast(`${tone} 안내예요`, tone)}
        >
          {tone}
        </Button>
      ))}
      <Toaster />
    </div>
  ),
};
