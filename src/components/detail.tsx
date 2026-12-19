import { capitalize, cn } from '@/lib/utils';
import { type ReactNode } from 'react'

interface DetailProps {
    label: string | ReactNode;
    value: string | ReactNode;
    className?: string;
}
function Detail({ label, value, className }: DetailProps) {
    return (
        <div className="border-b p-2 py-4 lg:py-3 flex items-center justify-between gap-4">
            <div className="text-sm font-semibold text-muted-foreground">{label}</div>
            <div className={cn("font-semibold text-end", className)}>{typeof value === "string" ? capitalize(value.toLowerCase() ?? "", " ") : value}</div>
        </div>
    )
}

export default Detail