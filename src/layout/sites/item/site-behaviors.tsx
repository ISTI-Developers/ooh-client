import AudienceCategoryPicker from "@/components/audience-category-picker";
import Search from "@/components/input-search";
import DatePicker from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";
import { useSiteBehaviors } from "@/hooks/use-behaviors";
import { useDebounce } from "@/hooks/use-debounce";
import type { Site } from "@/lib/schema/site.schema";
import { format } from "date-fns";
import { useMemo, useState } from "react";
import { groupSiteBehaviors } from "@/lib/site-behaviors";
import { capitalize } from "@/lib/utils";
import { QuestionBehaviorChart, YesNoBehaviorChart } from "./site-behavior-charts";
import Loader from "@/components/loader";
import { usePlanningDraft } from "@/hooks/use-planning-draft";

interface SiteBehaviorsProps {
    site_code: Site['site_code'];
}

function SiteBehaviors({ site_code }: SiteBehaviorsProps) {
    const { dateRange: dates, setDateRange: setDates } = usePlanningDraft()
    const [category, setCategory] = useState<string | undefined>("Demographics")
    const [search, setSearch] = useState("");

    const params = useMemo(() => {
        return {
            site_code: site_code,
            dates: {
                from: dates?.from ? format(dates.from, "yyyy-MM-dd") : "",
                to: dates?.to ? format(dates.to, "yyyy-MM-dd") : "",
            }
        }
    }, [site_code, dates])

    const debouncedParams = useDebounce(params, 500)
    const hasDates = Boolean(params.dates.from && params.dates.to);
    const { data = [], isLoading, isFetching, isError } = useSiteBehaviors(debouncedParams, Boolean(debouncedParams.dates.from && debouncedParams.dates.to));
    const groups = useMemo(() => {
        const query = search.trim().toLowerCase().replaceAll("_", " ");
        return groupSiteBehaviors(data)
            .filter(group => !category || group.category === category)
            .map(group => ({
                ...group,
                questions: group.questions.filter(question =>
                    [group.category, question.question, ...question.responses.map(response => response.choice)]
                        .some(value => value.toLowerCase().replaceAll("_", " ").includes(query))
                ),
            }))
            .filter(group => group.questions.length > 0);
    }, [data, category, search]);

    return (
        <div className="bg-card border rounded-xl">
            <header className="p-4 flex flex-col gap-4">
                <div className="flex flex-col md:flex-row gap-4 items-end">
                    <Search value={search} setValue={setSearch} className="h-10"/>
                    <div className="grid w-full gap-3 sm:grid-cols-2 items-end">
                        <div className="min-w-0 space-y-2">
                            <Label>From</Label>
                            <DatePicker
                                label="Start date"
                                placeholder="Select start date"
                                value={dates?.from}
                                maxDate={dates?.to}
                                onChange={from => setDates(current =>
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
                                value={dates?.to}
                                minDate={dates?.from}
                                maxDate={new Date()}
                                onChange={to => setDates(current =>
                                    current?.from || to ? { from: current?.from, to } : undefined
                                )}
                                className="w-full"
                            />
                        </div>
                    </div>
                </div>
                <AudienceCategoryPicker value={category} onValueChange={setCategory} hasAll={false} />
            </header>
            <main className="space-y-6 p-4 pt-0" aria-busy={isFetching}>
                {!hasDates ? (
                    <p className="py-8 text-center text-sm text-muted-foreground">Choose a start and end date to view audience behaviors.</p>
                ) : isLoading ? (
                    <div role="status" aria-label="Loading audience behaviors" className="grid gap-4 md:grid-cols-2">
                        <Loader className="h-80 rounded-xl" /><Loader className="h-80 rounded-xl" />
                    </div>
                ) : isError ? (
                    <div role="alert" className="space-y-3 py-8 text-center">
                        <p className="text-sm text-muted-foreground">Could not load audience behaviors.</p>
                    </div>
                ) : (
                    <>
                        {isFetching && <p role="status" className="text-xs text-muted-foreground">Updating audience behaviors…</p>}
                        {!groups.length && <p className="py-8 text-center text-sm text-muted-foreground">No audience behaviors match this date range and filters.</p>}
                        {groups.map(group => (
                            <section key={group.category} className="space-y-3">
                                <h3 className="font-heading font-semibold">{capitalize(group.category, "_")}</h3>
                                {group.isYesNo ? (
                                    <div className="rounded-xl border bg-background p-4"><YesNoBehaviorChart questions={group.questions} /></div>
                                ) : (
                                    <div className="grid items-start gap-4 xl:grid-cols-2">
                                        {group.questions.map(question => <QuestionBehaviorChart key={question.question} question={question} />)}
                                    </div>
                                )}
                            </section>
                        ))}
                    </>
                )}
            </main>
        </div>
    )
}

export default SiteBehaviors
