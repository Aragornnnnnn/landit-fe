// 바텀시트를 끌어내리다 손을 뗐을 때 닫을지, 제자리로 되돌릴지 정한다

// 시트 높이에서 이만큼 넘게 끌어내리면 닫는다
const CLOSE_DISTANCE_RATIO = 0.3;
// 이보다 빠르게(px/s) 튕기면 거리가 짧아도 그 방향의 뜻으로 본다
const FLICK_VELOCITY = 500;

interface DragEnd {
  offsetY: number;
  velocityY: number;
  sheetHeight: number;
}

export const shouldCloseOnDragEnd = ({
  offsetY,
  velocityY,
  sheetHeight,
}: DragEnd) => {
  if (offsetY <= 0 || velocityY < -FLICK_VELOCITY) return false;
  return (
    velocityY > FLICK_VELOCITY || offsetY > sheetHeight * CLOSE_DISTANCE_RATIO
  );
};

// 본문은 스크롤이, 입력칸은 글자 선택이 쓴다 — 그 밖(손잡이·제목·버튼 줄)을 누를 때만 시트를 끈다
const NOT_DRAGGABLE =
  '[data-bottom-sheet-body], input, textarea, select, [contenteditable="true"]';

export const canStartSheetDrag = (target: Element) =>
  target.closest(NOT_DRAGGABLE) === null;
