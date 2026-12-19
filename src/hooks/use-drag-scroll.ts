import { useRef } from "react"
import type { PointerEvent } from "react"

export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  const drag = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  })

  const onPointerDown = (e: PointerEvent<T>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return

    const el = ref.current
    if (!el) return

    drag.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
  }

  const onPointerMove = (e: PointerEvent<T>) => {
    const el = ref.current
    if (!el || !drag.current.active) return

    const distance = e.clientX - drag.current.startX

    if (Math.abs(distance) > 5) {
      drag.current.moved = true
      if (!el.hasPointerCapture(e.pointerId)) {
        el.setPointerCapture(e.pointerId)
      }
    }

    if (drag.current.moved) {
      el.scrollLeft = drag.current.scrollLeft - distance
    }
  }

  const onPointerUp = (e: PointerEvent<T>) => {
    const el = ref.current
    drag.current.active = false

    if (el?.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId)
    }
  }

  const onClickCapture = (e: React.MouseEvent<T>) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  return {
    ref,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
    onClickCapture,
  }
}
