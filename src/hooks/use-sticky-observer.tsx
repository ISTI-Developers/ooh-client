import { useEffect, useRef, useState } from "react";

export function useStickyObserver(topOffset = 0) {
    const ref = useRef<HTMLDivElement>(null);
    const [stuck, setStuck] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setStuck(!entry.isIntersecting);
            },
            {
                threshold: 0,
                rootMargin: `-${topOffset}px 0px 0px 0px`,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [topOffset]);

    return { ref, stuck };
}