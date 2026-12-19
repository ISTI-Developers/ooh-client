import { useId, useState } from "react";
import { format, startOfDay } from "date-fns";
import { CalendarDays, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Matcher } from "react-day-picker";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface DatePickerBaseProps {
    label?: string;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    /** Inclusive bounds: the minimum and maximum days remain selectable. */
    minDate?: Date;
    maxDate?: Date;
    /** Dates, inclusive { from, to } ranges, weekdays, or predicate matchers. */
    disabledDates?: Matcher | Matcher[];
}

export type DatePickerProps = DatePickerBaseProps & (
    | { mode?: "single"; value?: Date; onChange: (date: Date | undefined) => void }
    | { mode: "multiple"; value?: Date[]; onChange: (dates: Date[] | undefined) => void }
);

function DatePicker(props: DatePickerProps) {
    const {
        label = "Select dates",
        placeholder = props.mode === "multiple" ? "Pick dates" : "Pick a date",
        className,
        disabled = false,
        minDate,
        maxDate,
        disabledDates,
    } = props;
    const [open, setOpen] = useState(false);
    const labelId = useId();
    const reduceMotion = useReducedMotion();
    const selectedDates = props.value instanceof Date ? [props.value] : props.value ?? [];
    const firstDate = selectedDates[0];
    const text = selectedDates.length > 1
        ? `${selectedDates.length} dates selected`
        : firstDate ? format(firstDate, "PPP") : placeholder;
    const matchers: Matcher[] = [
        ...(Array.isArray(disabledDates) ? disabledDates : disabledDates === undefined ? [] : [disabledDates]),
        ...(minDate ? [{ before: startOfDay(minDate) }] : []),
        ...(maxDate ? [{ after: startOfDay(maxDate) }] : []),
    ];
    const calendarProps = {
        disabled: matchers,
        defaultMonth: firstDate ?? minDate ?? (maxDate && maxDate < new Date() ? maxDate : undefined),
        autoFocus: true,
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    type="button"
                    variant="outline"
                    disabled={disabled}
                    aria-label={`${label}: ${text}`}
                    className={cn("h-10 max-w-full justify-between gap-3 rounded-lg px-3", !firstDate && "text-muted-foreground", className)}
                >
                    <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
                    <span className="min-w-0 flex-1 truncate text-left">{text}</span>
                    <motion.span
                        aria-hidden="true"
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.2 }}
                    >
                        <ChevronDown className="size-4 text-muted-foreground" />
                    </motion.span>
                </Button>
            </PopoverTrigger>
            <PopoverContent align="start" aria-labelledby={labelId} className="w-auto max-w-[calc(100vw-2rem)] gap-0 overflow-hidden rounded-xl p-0">
                <div className="border-b px-4 py-3">
                    <p id={labelId} className="text-sm font-semibold">{label}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {props.mode === "multiple" ? "Select dates individually. Select again to remove." : "Choose a date from the calendar."}
                    </p>
                </div>
                {props.mode === "multiple" ? (
                    <Calendar {...calendarProps} mode="multiple" selected={props.value} onSelect={props.onChange} />
                ) : (
                    <Calendar {...calendarProps} mode="single" selected={props.value} onSelect={(date) => {
                        props.onChange(date);
                        if (date) setOpen(false);
                    }} />
                )}
                <div className="flex items-center justify-between gap-4 border-t px-3 py-2">
                    <Button type="button" variant="ghost" size="sm" disabled={!selectedDates.length} onClick={() => props.onChange(undefined)}>
                        Clear
                    </Button>
                    <Button type="button" size="sm" onClick={() => setOpen(false)}>Done</Button>
                </div>
            </PopoverContent>
        </Popover>
    );
}

export default DatePicker;
