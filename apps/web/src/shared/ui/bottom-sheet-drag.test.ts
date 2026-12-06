// @vitest-environment jsdom
// 바텀시트 드래그 판정 검증 — 어디서 끌기 시작할 수 있는지, 손을 뗀 순간 닫을지 되돌릴지
import { describe, expect, it } from 'vitest';

import { canStartSheetDrag, shouldCloseOnDragEnd } from './bottom-sheet-drag';

const SHEET_HEIGHT = 400;

describe('shouldCloseOnDragEnd', () => {
  it('시트 높이의 30%보다 더 끌어내리면 닫는다', () => {
    const close = shouldCloseOnDragEnd({
      offsetY: 130,
      velocityY: 0,
      sheetHeight: SHEET_HEIGHT,
    });

    expect(close).toBe(true);
  });

  it('조금만 끌어내리고 천천히 놓으면 닫지 않는다', () => {
    const close = shouldCloseOnDragEnd({
      offsetY: 60,
      velocityY: 100,
      sheetHeight: SHEET_HEIGHT,
    });

    expect(close).toBe(false);
  });

  it('짧게 끌어도 아래로 빠르게 튕기면 닫는다', () => {
    const close = shouldCloseOnDragEnd({
      offsetY: 20,
      velocityY: 800,
      sheetHeight: SHEET_HEIGHT,
    });

    expect(close).toBe(true);
  });

  it('많이 끌어내렸어도 위로 빠르게 튕기며 놓으면 닫지 않는다', () => {
    const close = shouldCloseOnDragEnd({
      offsetY: 200,
      velocityY: -800,
      sheetHeight: SHEET_HEIGHT,
    });

    expect(close).toBe(false);
  });

  it('위로 끌었으면 아래로 튕겨도 닫지 않는다', () => {
    const close = shouldCloseOnDragEnd({
      offsetY: -10,
      velocityY: 800,
      sheetHeight: SHEET_HEIGHT,
    });

    expect(close).toBe(false);
  });
});

describe('canStartSheetDrag', () => {
  const sheetWith = (inner: string) => {
    const sheet = document.createElement('div');
    sheet.innerHTML = inner;
    return sheet;
  };

  it('제목 쪽을 누르면 끌기 시작한다', () => {
    const sheet = sheetWith('<h2>제목</h2>');

    expect(canStartSheetDrag(sheet.querySelector('h2')!)).toBe(true);
  });

  it('본문 영역 안을 누르면 끌지 않는다 — 본문은 스크롤이 쓴다', () => {
    const sheet = sheetWith('<div data-bottom-sheet-body><p>긴 내용</p></div>');

    expect(canStartSheetDrag(sheet.querySelector('p')!)).toBe(false);
  });

  it.each(['input', 'textarea'])(
    '%s 안을 누르면 끌지 않는다 — 글자 선택과 커서 이동을 지킨다',
    (tag) => {
      const sheet = sheetWith(`<${tag}></${tag}>`);

      expect(canStartSheetDrag(sheet.querySelector(tag)!)).toBe(false);
    },
  );
});
