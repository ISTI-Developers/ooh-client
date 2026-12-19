import type { AverageImpressions } from "@/lib/types/impressions"
import { formatNumber } from "@/lib/utils";

interface SiteImpressionsProps {
  impressions: AverageImpressions;
}

const periods = [
  { key: "daily", label: "Daily", caption: "Typical day" },
  { key: "weekly", label: "Weekly", caption: "Typical week" },
  { key: "monthly", label: "Monthly", caption: "Typical month" },
] as const;

function SiteImpressions({ impressions }: SiteImpressionsProps) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {Object.values(impressions).map((value, index) => {
        const details = periods[index]
        return <ImpressionCard key={details.key} label={details.label} count={value} caption={details.caption} />
      })}
    </div>
  )
}

interface ImpressionCardProps {
  label: string;
  count: number;
  caption: string
}
const ImpressionCard = ({ label, count, caption }: ImpressionCardProps) => {
  return <div className="group w-full bg-background p-4 rounded-lg border last:bg-primary">
    <header className="text-xs uppercase font-heading font-semibold text-muted-foreground tracking-wide p-2 flex items-center gap-3 group-last:text-white/80">
      <div className="size-2 bg-main rotate-45"/>
      <p>{label} Average Impressions</p>
    </header>
    <div className="text-3xl font-semibold text-primary pt-4 px-2 group-last:text-white">{formatNumber(count, { style: "decimal", minimumFractionDigits: 0 })}</div>
    <div className="text-xs px-2 pt-2 text-muted-foreground group-last:text-white/70">{caption}</div>
  </div>
}

export default SiteImpressions