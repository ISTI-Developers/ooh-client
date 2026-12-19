import { useCallback, useEffect, useState, type SetStateAction } from "react";
import { subMonths } from "date-fns";
import { z } from "zod";
import type { DateRange } from "react-day-picker";
import type { AudienceSelection } from "@/layout/planning/audience-options";

export const STORAGE_KEY = "ooh:planning-draft:v1";
const storedDate = z.iso.datetime().transform(value => new Date(value));
const draftSchema = z.object({
    audienceFilters: z.array(z.object({
        category: z.string(), question: z.string(), type: z.enum(["YN", "MC"]),
        keys: z.array(z.string()), operator: z.enum(["OR", "AND"]),
    })),
    dateRange: z.object({ from: storedDate.optional(), to: storedDate.optional() }).optional(),
    selectedAreas: z.array(z.string()),
});
type PlanningDraft = {
    audienceFilters: AudienceSelection[];
    dateRange: DateRange | undefined;
    selectedAreas: string[];
};
function readDraft(): PlanningDraft {
    try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = draftSchema.safeParse(JSON.parse(saved));
            if (parsed.success) {
                const { dateRange, audienceFilters, selectedAreas } = parsed.data;
                if (!dateRange?.from || !dateRange.to || dateRange.from <= dateRange.to) {
                    return { audienceFilters, selectedAreas, dateRange: dateRange ? { from: dateRange.from, to: dateRange.to } : undefined };
                }
            }
        }
    } catch {
        // Invalid or unavailable storage must not prevent planning.
    }
    return { audienceFilters: [], selectedAreas: [], dateRange: { from: subMonths(new Date(), 1), to: new Date() } };
}
export function usePlanningDraft() {
    const [draft, setDraft] = useState<PlanningDraft>(readDraft);
    useEffect(() => {
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
        } catch {
            // Continue in memory when browser storage is blocked or full.
        }
    }, [draft]);
    const setAudienceFilters = useCallback((value: SetStateAction<AudienceSelection[]>) => {
        setDraft(current => ({ ...current, audienceFilters: typeof value === "function" ? value(current.audienceFilters) : value }));
    }, []);
    const setDateRange = useCallback((value: SetStateAction<DateRange | undefined>) => {
        setDraft(current => ({ ...current, dateRange: typeof value === "function" ? value(current.dateRange) : value }));
    }, []);
    const setSelectedAreas = useCallback((value: SetStateAction<string[]>) => {
        setDraft(current => ({ ...current, selectedAreas: typeof value === "function" ? value(current.selectedAreas) : value }));
    }, []);
    return { ...draft, setAudienceFilters, setDateRange, setSelectedAreas };
}
