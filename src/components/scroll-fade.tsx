import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useDragScroll } from "@/hooks/use-drag-scroll";

interface ScrollFadeProps {
    children: ReactNode;
    className?: string;
}

export function ScrollFade({
    children,
    className,
}: ScrollFadeProps) {
    const dragScroll = useDragScroll<HTMLDivElement>();
    const [edges, setEdges] = useState({
        left: false,
        right: false,
    });

    useEffect(() => {
        const el = dragScroll.ref.current;
        if (!el) return;

        const update = () => {
            setEdges({
                left: el.scrollLeft > 2,
                right:
                    el.scrollLeft + el.clientWidth <
                    el.scrollWidth - 2,
            });
        };

        update();

        const observer = new ResizeObserver(update);
        observer.observe(el);

        // Detect changes in content width
        const content = el.firstElementChild;
        if (content) observer.observe(content);

        el.addEventListener("scroll", update, { passive: true });

        return () => {
            observer.disconnect();
            el.removeEventListener("scroll", update);
        };
    }, [dragScroll.ref]);

    useEffect(() => {
        const el = dragScroll.ref.current;
        if (!el) return;

        const handleWheel = (e: WheelEvent) => {
            const { scrollLeft, scrollWidth, clientWidth } = el;

            // Only intercept when horizontal scrolling is possible
            if (scrollWidth <= clientWidth) return;

            // Preserve native horizontal trackpad scrolling
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

            // Preserve Ctrl + wheel zoom
            if (e.ctrlKey) return;

            const delta = e.deltaY;

            const atStart = scrollLeft <= 0;
            const atEnd = scrollLeft + clientWidth >= scrollWidth - 1;

            // Allow page scrolling when reaching either edge
            if ((delta < 0 && atStart) || (delta > 0 && atEnd)) {
                return;
            }

            e.preventDefault();

            el.scrollLeft += delta;
        };

        el.addEventListener("wheel", handleWheel, { passive: false });

        return () => {
            el.removeEventListener("wheel", handleWheel);
        };
    }, [dragScroll.ref]);

    return (
        <div className="relative min-w-0 overflow-hidden">
            <div
                {...dragScroll}
                className={cn(
                    "w-full overflow-x-auto cursor-grab",
                    "active:cursor-grabbing select-none touch-pan-x",
                    "scrollbar-none",
                    "[&::-webkit-scrollbar]:hidden",
                    className,
                )}
            >
                <div className="flex w-max min-w-full gap-2">
                    {children}
                </div>
            </div>

            <div
                className={cn(
                    "pointer-events-none absolute inset-y-0 left-0 w-8",
                    "bg-linear-to-r from-card to-transparent",
                    "transition-opacity duration-200",
                    edges.left ? "opacity-100" : "opacity-0",
                )}
            />

            <div
                className={cn(
                    "pointer-events-none absolute inset-y-0 right-0 w-8",
                    "bg-linear-to-l from-card to-transparent",
                    "transition-opacity duration-200",
                    edges.right ? "opacity-100" : "opacity-0",
                )}
            />
        </div>
    );
}