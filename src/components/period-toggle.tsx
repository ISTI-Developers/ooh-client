import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Period } from "@/lib/types/impressions";

interface PeriodToggleProps {
    value: Period;
    onChange: (period: Period) => void;
}

const periods: Period[] = ["daily", "weekly", "monthly"];

function PeriodToggle({ value, onChange }: PeriodToggleProps) {
    const name = useId();
    const reduceMotion = useReducedMotion();

    return (
        <fieldset className="relative isolate inline-flex min-w-0 gap-1 rounded-lg border bg-muted p-1 w-full md:w-fit">
            <legend className="sr-only">Impression period</legend>
            {periods.map((period) => (
                <label key={period} className="relative flex-1 cursor-pointer">
                    {value === period && (
                        <motion.span
                            aria-hidden="true"
                            layoutId={`${name}-highlight`}
                            initial={false}
                            transition={reduceMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 400, damping: 32 }}
                            className="pointer-events-none absolute inset-0 -z-10 rounded-md bg-primary shadow-xs"
                        />
                    )}
                    <input
                        type="radio"
                        name={name}
                        value={period}
                        checked={value === period}
                        onChange={() => onChange(period)}
                        className="peer sr-only"
                    />
                    <span className="block rounded-md px-3 py-1.5 text-center text-xs font-medium text-muted-foreground capitalize transition-colors peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring sm:px-4 sm:text-sm">
                        {period}
                    </span>
                </label>
            ))}
        </fieldset>
    );
}

export default PeriodToggle;
