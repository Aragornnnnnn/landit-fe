// 공통 바텀 시트 — 아래에서 올라오는 창. Header(제목·설명)·Body(스크롤)·Footer(버튼)로 짜고, 손잡이로 끌어내려 닫는다
'use client';

import { createContext, use, useId, useRef, type ComponentProps } from 'react';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { useTranslations } from 'next-intl';
import { createPortal } from 'react-dom';

import { canStartSheetDrag, shouldCloseOnDragEnd } from './bottom-sheet-drag';
import { CloseIcon } from './Icons';
import { useDialogLayer } from './useDialogLayer';

// 제목·설명의 id — 시트가 aria-labelledby·aria-describedby로 가리킨다. 닫기 버튼이 있으면 제목이 그 밑으로 들어가지 않게 비켜 준다
interface SheetContextValue {
  titleId: string;
  descriptionId: string;
  hasCloseButton: boolean;
}

const SheetContext = createContext<SheetContextValue | undefined>(undefined);

const useSheetContext = () => {
  const context = use(SheetContext);
  if (!context) throw new Error('BottomSheet 안에서만 쓸 수 있어요.');
  return context;
};

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  // 끄면 끌어내려 닫는 동작도 같이 꺼진다 — 실수로 닫히면 안 되는 시트(입력·탈퇴)는 끄고 닫기 버튼을 켠다
  showHandle?: boolean;
  showCloseButton?: boolean;
}

export function BottomSheet({
  open,
  onClose,
  children,
  showHandle = true,
  showCloseButton = false,
}: BottomSheetProps) {
  const t = useTranslations('common');
  const { mounted, panelRef } = useDialogLayer({
    open,
    dismissible: true,
    onClose,
  });
  const dragControls = useDragControls();
  const draggedRef = useRef(false);
  const titleId = useId();
  const descriptionId = useId();

  if (!mounted) return null;

  const startDrag = (event: React.PointerEvent) => {
    if (canStartSheetDrag(event.target as Element)) dragControls.start(event);
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            data-testid="bottom-sheet-dim"
            className="fixed inset-0 z-50 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            className={`fixed bottom-0 left-1/2 z-50 flex max-h-[90dvh] w-full max-w-[430px] -translate-x-1/2 flex-col rounded-t-3xl bg-popover px-6 outline-none ${showHandle ? 'touch-none' : 'pt-6'}`}
            style={{
              paddingBottom: 'max(var(--safe-area-inset-bottom), 24px)',
            }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            drag={showHandle ? 'y' : false}
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 1 }}
            onPointerDown={showHandle ? startDrag : undefined}
            // 새로 누르면 앞선 끌기는 끝난 것으로 본다 — 터치로 끈 뒤엔 클릭이 오지 않아 표시가 남을 수 있다
            onPointerDownCapture={() => {
              draggedRef.current = false;
            }}
            onKeyDownCapture={() => {
              draggedRef.current = false;
            }}
            onDragStart={() => {
              draggedRef.current = true;
            }}
            // 끌고 손을 떼면 누른 자리에 클릭이 따라온다 — 시트를 끌다가 버튼이 눌리지 않게 막는다
            onClickCapture={(event) => {
              if (!draggedRef.current) return;
              draggedRef.current = false;
              event.preventDefault();
              event.stopPropagation();
            }}
            onDragEnd={(_, info) => {
              const close = shouldCloseOnDragEnd({
                offsetY: info.offset.y,
                velocityY: info.velocity.y,
                sheetHeight: panelRef.current?.offsetHeight ?? 0,
              });
              if (close) onClose();
            }}
          >
            {/* 손잡이 줄은 위 여백(24px)을 겸한다. 손잡이는 맨 위에 붙여 제목과 띄운다 — 손잡이가 없으면 같은 높이의 여백만 남는다 */}
            {showHandle && (
              <div
                data-testid="bottom-sheet-handle"
                aria-hidden
                className="flex h-6 shrink-0 cursor-grab items-start justify-center pt-1.5"
              >
                <span className="h-1 w-9 rounded-full bg-border" />
              </div>
            )}
            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                aria-label={t('closeLabel')}
                data-no-haptic
                className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full text-muted-foreground transition-transform active:scale-90"
              >
                <CloseIcon size={22} />
              </button>
            )}
            <SheetContext
              value={{
                titleId,
                descriptionId,
                hasCloseButton: showCloseButton,
              }}
            >
              {children}
            </SheetContext>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}

interface SheetHeaderProps {
  children: React.ReactNode;
  // 그림이 위에 오는 확인 시트처럼 가운데로 모을 때 center
  align?: 'start' | 'center';
}

const SheetHeader = ({ children, align = 'start' }: SheetHeaderProps) => {
  const { hasCloseButton } = useSheetContext();
  // 가운데 정렬은 양옆이 비어 있어 닫기 버튼을 비켜 줄 필요가 없다
  const alignClass = align === 'center' ? 'items-center text-center' : '';
  const avoidCloseClass = align === 'start' && hasCloseButton ? 'pr-10' : '';
  return (
    <div
      data-bottom-sheet-header
      className={`flex shrink-0 flex-col ${alignClass} ${avoidCloseClass}`}
    >
      {children}
    </div>
  );
};

// 시트 제목 — 기본 모양(20px 굵게)을 쓴다. className은 판매 시트처럼 다른 모양이 꼭 필요할 때만 준다
const SheetTitle = ({
  className,
  ...props
}: Omit<ComponentProps<'h2'>, 'id'>) => (
  <h2
    {...props}
    id={useSheetContext().titleId}
    className={className ?? 'text-20 leading-tight font-bold text-foreground'}
  />
);

const SheetDescription = (
  props: Omit<ComponentProps<'p'>, 'id' | 'className'>,
) => (
  <p
    {...props}
    id={useSheetContext().descriptionId}
    className="mt-2 text-sm leading-6 text-muted-foreground"
  />
);

// 내용이 시트 최대 높이(화면의 90%)를 넘으면 여기만 스크롤한다. 이 안을 눌러서는 시트를 끌지 않는다. 제목 바로 아래면 16px 띄우고, 아래 6px은 버튼 그림자가 잘리지 않게 남긴다
const SheetBody = ({ children }: { children: React.ReactNode }) => (
  <div
    data-bottom-sheet-body
    className="-mx-6 -mb-1.5 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-1.5 [[data-bottom-sheet-header]+&]:pt-4"
  >
    {children}
  </div>
);

interface SheetFooterProps {
  children: React.ReactNode;
  // 주 버튼 아래에 글자 버튼을 둘 때 column
  direction?: 'row' | 'column';
}

// 아래 버튼 줄 — 버튼이 둘이면 같은 너비로 나란히, column이면 위에서부터 쌓는다
const SheetFooter = ({ children, direction = 'row' }: SheetFooterProps) => (
  <div
    className={`flex shrink-0 pt-5 ${direction === 'row' ? 'gap-2 *:flex-1' : 'flex-col gap-1'}`}
  >
    {children}
  </div>
);

// 주 버튼 아래에 두는 글자 버튼 — 미루거나 그만두는 길
const SheetTextButton = (
  props: Omit<ComponentProps<'button'>, 'className' | 'type'>,
) => (
  <button
    {...props}
    type="button"
    className="h-12 w-full text-15 font-medium text-muted-foreground active:opacity-70 disabled:opacity-45"
  />
);

BottomSheet.Header = SheetHeader;
BottomSheet.Title = SheetTitle;
BottomSheet.Description = SheetDescription;
BottomSheet.Body = SheetBody;
BottomSheet.Footer = SheetFooter;
BottomSheet.TextButton = SheetTextButton;
