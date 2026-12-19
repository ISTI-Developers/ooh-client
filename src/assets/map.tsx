
import { motion, useReducedMotion } from "framer-motion";
import type { SVGProps } from "react";

const roads =
    "M-30 190L460 20M130-30L340 260M-30 50L460 210M350-30L90 260";

const markers = [
    { cx: 313, cy: 60, r: 7 },
    { cx: 252, cy: 138, r: 6 },
    { cx: 365, cy: 115, r: 5 },
    { cx: 148, cy: 174, r: 5 },
];

export const MapSVG = ({
    className,
    ...props
}: SVGProps<SVGSVGElement>) => {
    const reducedMotion = useReducedMotion();

    return (
        <svg
            viewBox="0 0 430 226"
            preserveAspectRatio="none"
            className={className}
            aria-hidden="true"
            {...props}
        >
            {/* Primary roads: drawing animation */}
            <motion.path
                d={roads}
                stroke="#315d91"
                strokeWidth="16"
                fill="none"
                initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                    delay: 1.5,
                    pathLength: { duration: 1.8, ease: "easeInOut" },
                    opacity: { duration: 0.3 },
                }}
            />

            {/* Road highlights */}
            <motion.path
                d={roads}
                stroke="#5378a430"
                strokeWidth="1"
                fill="none"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
            />

            {/* Curved background road */}
            <motion.path
                d="M0 220Q150 110 260 180T450 110"
                fill="none"
                stroke="#3e6a9930"
                strokeWidth="25"
                initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                    delay: 0.5,
                    duration: 1.5,
                    ease: "easeInOut",
                }}
            />

            {/* Location markers */}
            {markers.map((marker, index) => (
                <motion.circle
                    key={index}
                    {...marker}
                    fill="#f69836"
                    style={{
                        transformBox: "fill-box",
                        transformOrigin: "center",
                    }}
                    initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                        delay: 1.2 + index * 0.18,
                        type: "spring",
                        stiffness: 260,
                        damping: 18,
                    }}
                />
            ))}

            {/* Expanding location rings */}
            {markers.slice(0, 2).map((marker, index) => (
                <motion.circle
                    key={`ring-${index}`}
                    cx={marker.cx}
                    cy={marker.cy}
                    r={17}
                    fill="none"
                    stroke="#f69836"
                    style={{
                        transformBox: "fill-box",
                        transformOrigin: "center",
                    }}
                    initial={reducedMotion ? false : { scale: 0.4, opacity: 0 }}
                    animate={
                        reducedMotion
                            ? { scale: 1, opacity: 0.2 }
                            : {
                                scale: [0.4, 1.4, 1],
                                opacity: [0, 0.4, 0.2],
                            }
                    }
                    transition={{
                        delay: 1.6 + index * 0.2,
                        duration: 0.9,
                        ease: "easeOut",
                    }}
                />
            ))}
        </svg>
    );
};
