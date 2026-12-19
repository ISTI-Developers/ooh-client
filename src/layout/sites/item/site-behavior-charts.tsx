import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import type { SiteBehavior } from "@/lib/types/behaviors";
import { capitalize } from "@/lib/utils";
import { useReducedMotion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, Pie, PieChart, XAxis, YAxis } from "recharts";

const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];
const formatCount = (value: number) => new Intl.NumberFormat("en-PH").format(value);
const compactCount = (value: number) => new Intl.NumberFormat("en-PH", { notation: "compact" }).format(value);
const label = (value: string) => capitalize(value, "_");
const shorten = (value: string) => value.length > 28 ? `${value.slice(0, 27)}…` : value;

export function YesNoBehaviorChart({ questions }: { questions: SiteBehavior[] }) {
    const reducedMotion = useReducedMotion();
    const rows = questions.map(question => ({
        question: label(question.question),
        yes: question.responses.find(response => response.choice === "Yes")?.count ?? 0,
        no: question.responses.find(response => response.choice === "No")?.count ?? 0,
    }));
    if (!rows.some(row => row.yes + row.no > 0)) return <p className="py-8 text-center text-sm text-muted-foreground">No responses in this date range.</p>;
    return (
        <div>
            <div className="mb-3 flex gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-chart-1" />Yes</span>
                <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-chart-2" />No</span>
            </div>
            <div className="max-h-144 overflow-y-auto">
                <ChartContainer config={{ yes: { label: "Yes", color: colors[0] }, no: { label: "No", color: colors[1] } }} className="w-full aspect-auto" style={{ height: Math.max(220, rows.length * 52 + 40) }}>
                    <BarChart accessibilityLayer data={rows} layout="vertical" margin={{ left: 0, right: 16 }}>
                        <CartesianGrid horizontal={false} />
                        <XAxis type="number" allowDecimals={false} tickFormatter={compactCount} />
                        <YAxis type="category" dataKey="question" width={155} tickLine={false} axisLine={false} tickFormatter={shorten} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="yes" stackId="responses" fill="var(--color-yes)" maxBarSize={28} isAnimationActive={!reducedMotion} />
                        <Bar dataKey="no" stackId="responses" fill="var(--color-no)" maxBarSize={28} isAnimationActive={!reducedMotion} />
                    </BarChart>
                </ChartContainer>
            </div>
            <details className="mt-3 text-xs text-muted-foreground">
                <summary className="cursor-pointer">View response counts</summary>
                <ul className="mt-2 space-y-2">{rows.map(row => <li key={row.question}>{row.question}: Yes {formatCount(row.yes)} · No {formatCount(row.no)}</li>)}</ul>
            </details>
        </div>
    );
}

export function QuestionBehaviorChart({ question }: { question: SiteBehavior }) {
    const reducedMotion = useReducedMotion();
    const rows = question.responses.map((response, index) => ({ ...response, choice: label(response.choice), fill: colors[index % colors.length] }));
    const total = rows.reduce((sum, row) => sum + row.count, 0);
    const config = { count: { label: "Responses", color: colors[0] } };
    const donut = rows.length <= 5;
    return (
        <article className="min-w-0 rounded-xl border bg-background p-4">
            <h4 className="font-heading text-sm font-semibold">{label(question.question)}</h4>
            {total === 0 ? <p className="py-12 text-center text-sm text-muted-foreground">No responses in this date range.</p> : donut ? (
                <>
                    <ChartContainer config={config} className="mx-auto h-56 w-full aspect-auto">
                        <PieChart accessibilityLayer>
                            <ChartTooltip content={<ChartTooltipContent nameKey="choice" hideLabel />} />
                            <Pie data={rows} dataKey="count" nameKey="choice" innerRadius="45%" outerRadius="82%" paddingAngle={2} strokeWidth={2} isAnimationActive={!reducedMotion} />
                        </PieChart>
                    </ChartContainer>
                    <ul className="space-y-2 text-xs">{rows.map(row => (
                        <li key={row.choice} className="flex items-start justify-between gap-3">
                            <span className="flex min-w-0 items-start gap-2"><span className="mt-0.5 size-2.5 shrink-0 rounded-sm" style={{ background: row.fill }} />{row.choice}</span>
                            <span className="shrink-0 tabular-nums text-muted-foreground">{formatCount(row.count)}</span>
                        </li>
                    ))}</ul>
                </>
            ) : (
                <div className="mt-4 max-h-112 overflow-y-auto">
                    <ChartContainer config={config} className="w-full aspect-auto" style={{ height: Math.max(260, rows.length * 38 + 40) }}>
                        <BarChart accessibilityLayer data={rows} layout="vertical" margin={{ right: 16 }}>
                            <CartesianGrid horizontal={false} />
                            <XAxis type="number" allowDecimals={false} tickFormatter={compactCount} />
                            <YAxis dataKey="choice" type="category" width={130} tickFormatter={shorten} tickLine={false} axisLine={false} />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="count" fill="var(--primary)" radius={[0, 4, 4, 0]} maxBarSize={24} isAnimationActive={!reducedMotion} />
                        </BarChart>
                    </ChartContainer>
                </div>
            )}
        </article>
    );
}

