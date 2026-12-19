import { useImpressions } from "@/hooks/use-impressions";
import { type Period, type default as ImpressionTrend } from "@/lib/types/impressions";
import { format } from "date-fns";
import { useCallback, useId, useState } from "react";
import PeriodToggle from "@/components/period-toggle";
import DatePicker from "@/components/ui/date-picker";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Area, Bar, ComposedChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { usePlanningDraft } from "@/hooks/use-planning-draft";

interface SiteImpressionsChartProps {
    site_code: string;
}

// function getDefaultDates(period: Period): DateRange {
//     const to = new Date();
//     const from = period === "monthly"
//         ? subMonths(to, 6)
//         : period === "weekly" ? subWeeks(to, 4) : subDays(to, 30);
//     return { from, to };
// }

const emptyImpressions: ImpressionTrend[] = [];
const dateFormatters = {
    daily: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }),
    monthly: new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }),
};
const countFormatter = new Intl.NumberFormat("en-PH", {
    notation: "compact", minimumFractionDigits: 0, maximumFractionDigits: 2,
});
const tooltipCountFormatter = new Intl.NumberFormat();
const formatCount = (value: number) => countFormatter.format(value);

const chartConfig = {
    impressions: {
        label: "Impressions",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig;

const formatDate = (value: string, period: Period) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return dateFormatters[period === "monthly" ? "monthly" : "daily"].format(date);
};

function SiteImpressionsChart({ site_code }: SiteImpressionsChartProps) {
    const { dateRange, setDateRange } = usePlanningDraft();
    const gradientId = useId().replace(/:/g, "");
    const [period, setPeriod] = useState<Period>("daily");
    const today = new Date();
    const from = dateRange?.from ? format(dateRange.from, "yyyy-MM-dd") : undefined;
    const to = dateRange?.to ? format(dateRange.to, "yyyy-MM-dd") : undefined;
    const { data = emptyImpressions } = useImpressions(site_code, from, to, period);
    const formatPeriod = useCallback((value: unknown) => formatDate(String(value), period), [period]);
    const handlePeriodChange = (value: Period) => {
        if (value === period) return;
        // setDates(getDefaultDates(value))
        setPeriod(value)
    }

    return (
        <div className="border bg-background rounded-lg">
            <header className="relative flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between border-b">
                <div className="flex flex-col gap-2 w-full">
                    <p className="capitalize font-semibold">{period} Impressions</p>
                    <div className="grid grid-cols-[1fr_auto] md:flex md:flex-wrap items-center gap-2">
                        <span className="uppercase font-medium text-sm md:hidden">from</span>
                        <DatePicker
                            mode="single"
                            label="Start date"
                            placeholder="From"
                            value={dateRange?.from}
                            maxDate={dateRange?.to ?? today}
                            onChange={(from) =>
                                setDateRange(prev => ({
                                    ...prev,
                                    from: from
                                }))
                            }
                        />
                        <span className="uppercase font-medium text-sm md:lowercase">to</span>
                        <DatePicker
                            mode="single"
                            label="End date"
                            placeholder="To"
                            value={dateRange?.to}
                            minDate={dateRange?.from}
                            maxDate={today}
                            onChange={(to) =>
                                setDateRange((prev) => ({ from: prev?.from, to }))
                            }
                        />
                    </div>
                </div>
                <div className="w-full flex flex-row-reverse gap-2 items-end">
                    <PeriodToggle value={period} onChange={handlePeriodChange} />
                </div>
            </header>
            <main className="pb-4">
                <ChartContainer config={chartConfig} className="aspect-auto h-80 w-full">
                    <ComposedChart
                        accessibilityLayer
                        data={data}
                        margin={{
                            top: 20,
                            right: 20,
                            left: 0,
                            bottom: 0,
                        }}
                    >
                        <defs>
                            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--color-impressions)" stopOpacity={0.35} />
                                <stop offset="80%" stopColor="var(--color-impressions)" stopOpacity={0.02} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid
                            vertical={false}
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="period"
                            axisLine={false}
                            tickLine={false}
                            tickMargin={10}
                            minTickGap={28}
                            tickFormatter={formatPeriod}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tickMargin={8}
                            width={55}
                            tickFormatter={formatCount}
                        />

                        <ChartTooltip
                            cursor={false}
                            content={
                                <ChartTooltipContent
                                    indicator="dot"
                                    labelFormatter={formatPeriod}
                                    formatter={(value) => (
                                        <div className="flex w-full items-center justify-between gap-6">
                                            <span className="text-muted-foreground">
                                                Impressions
                                            </span>
                                            <span className="font-mono font-medium tabular-nums">
                                                {tooltipCountFormatter.format(Number(value))}
                                            </span>
                                        </div>
                                    )}
                                />
                            }
                        />

                        {period === "monthly" ? <Bar
                            dataKey="impressions"
                            fill="var(--color-impressions)"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={48}
                        /> : <Area
                            dataKey="impressions"
                            type="monotone"
                            fill={`url(#${gradientId})`}
                            stroke="var(--color-impressions)"
                            strokeWidth={3}
                            dot={{ r: 4, fill: "var(--color-primary)", stroke: "var(--primary)", strokeWidth: 2 }}
                            activeDot={{ r: 5, fill: "var(--primary)", stroke: "var(--primary)", strokeWidth: 2 }}
                        />}
                    </ComposedChart>
                </ChartContainer>
            </main>
        </div>
    )
}

export default SiteImpressionsChart
