import { useMemo } from 'react'
import AudienceOptions from './audience-options'
import Wishlist from './wishlist'
import { usePlanningDraft } from '@/hooks/use-planning-draft'
import DatePicker from '@/components/ui/date-picker'
import { useDebounce } from '@/hooks/use-debounce'
import { format } from 'date-fns'
import type { PlanningRequest } from '@/lib/types/behaviors'
import { Label } from '@/components/ui/label'
import ResultTabs from './result-tabs'
import { motion } from "framer-motion"
import { entrance } from '@/lib/animations'

function Main() {
    const { audienceFilters, setAudienceFilters, dateRange, setDateRange, selectedAreas, setSelectedAreas } = usePlanningDraft();

    const params: PlanningRequest = useMemo(() => ({
        dates: {
            from: dateRange?.from
                ? format(dateRange.from, "yyyy-MM-dd")
                : "",
            to: dateRange?.to
                ? format(dateRange.to, "yyyy-MM-dd")
                : "",
        },
        region: "",
        filters: audienceFilters.map(filter => {
            return {
                key: filter.question,
                matchAll: filter.operator === "AND",
                choices: filter.keys
            }
        }),
    }), [dateRange, audienceFilters]);

    const debouncedParams = useDebounce(params, 750);


    return (
        <main className="grid lg:grid-cols-[400px_minmax(0,1fr)] gap-4">
            <motion.section {...entrance(0.2)} className="grid content-start gap-4 min-w-0">
                <AudienceOptions value={audienceFilters} onValueChange={setAudienceFilters} onRemove={(question) =>
                    setAudienceFilters(current =>
                        current.filter(selection => selection.question !== question)
                    )} />
                <Wishlist
                    selections={audienceFilters}
                    onClear={() => setAudienceFilters([])}
                    onRemoveCategory={category => setAudienceFilters(current => current.filter(selection => selection.category !== category))}
                    onRemove={(category, question, key) => setAudienceFilters(current =>
                        current.map(selection =>
                            selection.category === category && selection.question === question
                                ? { ...selection, keys: key === undefined ? [] : selection.keys.filter(selectedKey => selectedKey !== key) }
                                : selection
                        ).filter(selection => selection.keys.length > 0)
                    )}
                />
            </motion.section>
            <motion.section {...entrance(0.25)} className="min-w-0 lg:sticky lg:top-4 lg:self-start flex flex-col gap-4">
                <header className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4">
                    <div className="grid w-full gap-3 sm:grid-cols-2 items-end">
                        <div className="min-w-0 space-y-2">
                            <Label>From</Label>
                            <DatePicker
                                label="Start date"
                                placeholder="Select start date"
                                value={dateRange?.from}
                                maxDate={dateRange?.to}
                                onChange={from => setDateRange(current =>
                                    from || current?.to ? { from, to: current?.to } : undefined
                                )}
                                className="w-full"
                            />
                        </div>

                        <div className="min-w-0 space-y-2">
                            <Label>To</Label>
                            <DatePicker
                                label="End date"
                                placeholder="Select end date"
                                value={dateRange?.to}
                                minDate={dateRange?.from}
                                maxDate={new Date()}
                                onChange={to => setDateRange(current =>
                                    current?.from || to ? { from: current?.from, to } : undefined
                                )}
                                className="w-full"
                            />
                        </div>
                    </div>
                </header>
                <ResultTabs params={debouncedParams} selectedAreas={selectedAreas} onSelectedAreasChange={setSelectedAreas} />
            </motion.section>
        </main>
    )
}

export default Main



