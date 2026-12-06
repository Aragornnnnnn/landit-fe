// 스토리 전역 설정 — 앱과 같은 글꼴·색 토큰·문구를 깔고, 폰 너비로 보여 준다
import type { Preview } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';

import ja from '../src/shared/i18n/locales/ja';
import ko from '../src/shared/i18n/locales/ko';
import { mergeMessages } from '../src/shared/i18n/messages';
import { TIME_ZONE } from '../src/shared/i18n/time-zone';

import '../src/app/globals.css';

const MESSAGES = { ko, ja: mergeMessages(ko, ja) };

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    locale: {
      description: '화면 언어',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'ko', title: '한국어' },
          { value: 'ja', title: '日本語' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    locale: 'ko',
    viewport: { value: 'phone' },
  },
  parameters: {
    layout: 'fullscreen',
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Colors', 'Typography', 'Radius'],
          'Components',
          [
            'Actions',
            'Overlays',
            'Feedback',
            'Navigation',
            'Progress',
            'Media',
            'Layout',
          ],
        ],
      },
    },
    docs: { toc: true },
    viewport: {
      options: {
        phone: {
          name: '폰 375',
          styles: { width: '375px', height: '812px' },
        },
        phoneSmall: {
          name: '작은 폰 320(SE)',
          styles: { width: '320px', height: '568px' },
        },
        app: {
          name: '앱 최대 430',
          styles: { width: '430px', height: '932px' },
        },
      },
    },
  },
  decorators: [
    (Story, { globals, viewMode }) => {
      const locale: 'ko' | 'ja' = globals.locale === 'ja' ? 'ja' : 'ko';
      document.documentElement.lang = locale;
      return (
        <NextIntlClientProvider
          locale={locale}
          messages={MESSAGES[locale]}
          timeZone={TIME_ZONE}
        >
          <div
            className={`bg-background p-4 text-foreground ${viewMode === 'docs' ? '' : 'min-h-dvh'}`}
          >
            <Story />
          </div>
        </NextIntlClientProvider>
      );
    },
  ],
};

export default preview;
