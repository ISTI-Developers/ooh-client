import useDataTable from "@/hooks/use-datatable"
import { columns } from "@/lib/columns/areas";
import type { AreaData } from "@/lib/types/behaviors"
import Search from "@/components/input-search"
import { CheckIcon, MapPinIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"


interface AreaTabProps {
    data: AreaData[];
    value: string[];
    isLoading: boolean;
    hasFilters: boolean;
    onValueChange: (areas: string[]) => void;
}

function AreaTab({ data, value, isLoading, onValueChange, hasFilters }: AreaTabProps) {
    const { table, globalFilter, setGlobalFilter } = useDataTable({
        tableKey: "area-table",
        data,
        columns
    })
    const rows = table.getFilteredRowModel().rows;
    const filteredAreas = table.getFilteredRowModel().rows.map(row => row.original.area);
    const selectedAreas = new Set(value);
    const allSelected = filteredAreas.length > 0 && filteredAreas.every(area => selectedAreas.has(area));
    const numberFormat = new Intl.NumberFormat("en-PH", { maximumFractionDigits: 2 });

    return (
        <div className="min-w-0 space-y-5 py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <Search value={globalFilter} setValue={setGlobalFilter} className="w-full" />
                <div className="flex gap-2">
                    {hasFilters &&
                        <Button type="button" variant="secondary" size="sm" disabled={!filteredAreas.length} onClick={() => onValueChange(allSelected
                            ? value.filter(area => !filteredAreas.includes(area))
                            : [...new Set([...value, ...filteredAreas])])}>
                            {allSelected ? 'Deselect matching areas' : 'Choose all matching areas'}
                        </Button>
                    }
                    {value.length > 0 && <Button type="button" variant="destructive" size="sm" onClick={() => onValueChange([])}>Clear</Button>}
                </div>
            </div>
            <ScrollArea className="overflow-hidden bg-background **:data-[slot=scroll-area-viewport]:h-auto **:data-[slot=scroll-area-viewport]:max-h-128" role="region" aria-label="Campaign areas">
                <table className="w-full min-w-150 text-sm">
                    <caption className="sr-only">Explore and choose campaign areas</caption>
                    <thead className="sticky top-0 z-10 bg-background">
                        <tr className="border-b border-border/60 text-xs text-muted-foreground uppercase">
                            <th scope="col" className="px-4 py-3 text-left font-medium">Location</th>
                            <th scope="col" className="px-4 py-3 text-right font-medium">Fits Profile</th>
                            <th scope="col" className="px-4 py-3 text-right font-medium">Fit Rate</th>
                            <th scope="col" className="px-4 py-3 text-right font-medium">AVG Daily impressions</th>
                            <th scope="col" className="px-4 py-3 text-right font-medium"><span className="sr-only">Choose area</span></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {rows.map(({ original: area }) => {
                            const isSelected = selectedAreas.has(area.area);
                            return (
                                <tr key={area.area} data-selected={isSelected} className="transition-colors hover:bg-muted/30 data-[selected=true]:bg-primary/5">
                                    <th scope="row" className="px-4 py-5 text-left font-normal">
                                        <div className="flex items-center gap-3">
                                            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-main/10 text-primary">
                                                <MapPinIcon className="size-4" aria-hidden="true" />
                                            </span>
                                            <div>
                                                <p className="font-heading font-semibold">{area.area}</p>
                                                <p className="mt-1 text-xs text-muted-foreground">{numberFormat.format(area.sites_count)} {area.sites_count === 1 ? 'site' : 'sites'}</p>
                                            </div>
                                        </div>
                                    </th>
                                    <td className="px-4 py-5 text-right tabular-nums">{numberFormat.format(Math.round(area.avg_monthly_impressions * (area.fits_rate / 100)))}</td>
                                    <td className="px-4 py-5 text-right">
                                        <span className="inline-flex rounded-full bg-main/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-primary">{numberFormat.format(area.fits_rate)}%</span>
                                    </td>
                                    <td className="px-4 py-5 text-right font-medium tabular-nums">{Number.isFinite(area.avg_monthly_impressions) ? numberFormat.format(area.avg_monthly_impressions) : 'Unavailable'}</td>
                                    <td className="px-4 py-5 text-right">
                                        <Button
                                            type="button"
                                            variant={isSelected ? 'default' : 'outline'}
                                            size="sm"
                                            aria-pressed={isSelected}
                                            aria-label={`${isSelected ? 'Remove' : 'Choose'} ${area.area}`}
                                            className="rounded-full"
                                            onClick={() => onValueChange(isSelected ? value.filter(selected => selected !== area.area) : [...value, area.area])}
                                        >
                                            {isSelected ? <CheckIcon aria-hidden="true" /> : <PlusIcon aria-hidden="true" />}
                                            {isSelected ? 'Added' : 'Choose'}
                                        </Button>
                                    </td>
                                </tr>
                            );
                        })}
                        {isLoading ?
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center">
                                    <MapPinIcon className="mx-auto mb-3 size-6 text-muted-foreground" aria-hidden="true" />
                                    <p className="mt-1 text-sm text-muted-foreground">Fetching results...</p>
                                </td>
                            </tr> :
                            !rows.length && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center">
                                        <MapPinIcon className="mx-auto mb-3 size-6 text-muted-foreground" aria-hidden="true" />
                                        <p className="font-heading font-semibold">{globalFilter ? 'No areas found' : 'No areas available yet'}</p>
                                        <p className="mt-1 text-sm text-muted-foreground">{globalFilter ? 'Try another search to find your next campaign location.' : 'Your available campaign locations will appear here.'}</p>
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
                <ScrollBar orientation="horizontal" />
            </ScrollArea>
        </div>
    )
}

export default AreaTab

