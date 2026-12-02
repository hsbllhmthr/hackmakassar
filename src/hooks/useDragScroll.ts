import { useCallback, useRef, useState } from "react";
import type { PointerEventHandler } from "react";

interface DragScrollBindings {
  ref: React.RefObject<HTMLDivElement | null>;
  isDragging: boolean;
  onPointerDown: PointerEventHandler<HTMLDivElement>;
  onPointerMove: PointerEventHandler<HTMLDivElement>;
  onPointerUp: PointerEventHandler<HTMLDivElement>;
  onPointerCancel: PointerEventHandler<HTMLDivElement>;
}

/**
 * Mengaktifkan geser horizontal (click-and-drag) menggunakan mouse pada scroller,
 * sambil tetap mempertahankan scroll sentuh & trackpad bawaan browser.
 */
export function useDragScroll(): DragScrollBindings {
  const ref = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const onPointerDown: PointerEventHandler<HTMLDivElement> = useCallback((e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = ref.current;
    if (!el) return;

    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove: PointerEventHandler<HTMLDivElement> = useCallback((e) => {
    if (!dragState.current.active) return;
    const el = ref.current;
    if (!el) return;

    const deltaX = e.clientX - dragState.current.startX;
    el.scrollLeft = dragState.current.startScrollLeft - deltaX;
  }, []);

  const endDrag: PointerEventHandler<HTMLDivElement> = useCallback((e) => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);

    const el = ref.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  }, []);

  return {
    ref,
    isDragging,
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };
}
