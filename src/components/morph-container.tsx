import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useStickyObserver } from "@/hooks/use-sticky-observer";
import { cn } from "cn";
import { useIsMobile } from "@/hooks/use-mobile";
import { entrance } from "@/lib/animations";

interface MorphContainerProps {
    children: ReactNode;
    topOffset?: number;
    className?: string;
}

export default function MorphContainer({
    children,
    topOffset = 0,
    className = "",
}: MorphContainerProps) {
    const isMobile = useIsMobile();
    const { ref, stuck } = useStickyObserver(topOffset);

    const isStuck = stuck && !isMobile;

    return (
        <>
            <div
                ref={ref}
                className="pointer-events-none h-px w-full"
                aria-hidden
            />

            <motion.div
                {...entrance(0)}
                className="w-full min-w-0 max-w-full">
                <motion.div
                    layout
                    animate={{
                        borderRadius: isStuck ? 0 : 16,
                        paddingTop: isStuck ? 12 : 0,
                        paddingBottom: isStuck ? 12 : 0,
                        paddingLeft: isStuck ? 24 : 0,
                        paddingRight: isStuck ? 24 : 0,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 600,
                        damping: 50,
                    }}
                    className={cn(
                        "box-border w-full min-w-0 max-w-full",
                        isStuck
                            ? "fixed inset-x-0 z-50 border-b bg-background"
                            : "relative w-full ",
                        className
                    )}
                    style={{
                        top: isStuck ? topOffset : undefined,
                    }}
                >
                    {children}
                </motion.div>
            </motion.div>
        </>
    );
}