
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type Rect = {
    x: number;
    y: number;
    width: number;
    height: number;
};

function Test() {
    const containerRef = useRef<HTMLDivElement>(null);
    const sourceRef = useRef<HTMLDivElement>(null);

    const [source, setSource] = useState<Rect | null>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    useLayoutEffect(() => {
        const update = () => {
            const rect = sourceRef.current?.getBoundingClientRect();

            if (!rect) return;

            setSource({
                x: rect.left,
                y: rect.top,
                width: rect.width,
                height: rect.height,
            });
        };

        update();

        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, []);

    // Destination: 50% viewport width, 55% viewport height
    const targetWidth = window.innerWidth * 0.5;
    const targetHeight = window.innerHeight * 0.55;

    // Center-right destination
    const targetX = window.innerWidth - targetWidth - 40;
    const targetY = (window.innerHeight - targetHeight) / 2;

    const x = useTransform(
        scrollYProgress,
        [0, 1],
        [source?.x ?? 0, targetX]
    );

    const y = useTransform(
        scrollYProgress,
        [0, 1],
        [source?.y ?? 0, targetY]
    );

    const width = useTransform(
        scrollYProgress,
        [0, 1],
        [source?.width ?? 0, targetWidth]
    );

    const height = useTransform(
        scrollYProgress,
        [0, 1],
        [source?.height ?? 0, targetHeight]
    );

    return (
        <main ref={containerRef} className="relative">

            {/* SECTION 1 */}
            <section className="h-screen p-10">
                <h1 className="mb-10 text-4xl font-bold">
                    Our Billboards
                </h1>

                <div className="grid grid-cols-4 gap-6">
                    <img src="/v2/billboard.png" className="w-full aspect-[4/3] object-cover" />

                    {/* Selected billboard placeholder */}
                    <div
                        ref={sourceRef}
                        className="w-full aspect-[4/3]"
                    />

                    <img src="/v2/billboard.png" className="w-full aspect-[4/3] object-cover" />
                    <img src="/v2/billboard.png" className="w-full aspect-[4/3] object-cover" />
                </div>
            </section>

            {/* SECTION 2 */}
            <section className="h-screen" />

            {/* ANIMATED BILLBOARD */}
            {source && (
                <motion.img
                    src="/v2/billboard.png"
                    className="pointer-events-none fixed left-0 top-0 z-50 object-cover"
                    style={{
                        x,
                        y,
                        width,
                        height,
                    }}
                />
            )}

        </main>
    );
}

export default Test;
