import useDataTable from "@/hooks/use-datatable"
import { columns } from "@/lib/columns/site-results";
import type { PlanningSiteResponse } from "@/lib/types/behaviors"
import Search from "@/components/input-search"
import { MapPinIcon, PrinterIcon } from "lucide-react"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import SiteRow from "@/components/planning/site-row";
import { Button } from "@/components/ui/button";
import { printPlanningResults } from "@/lib/print";
import { useState } from "react";
import { toast } from "sonner";


interface SitesTabProps {
    data: PlanningSiteResponse[];
    isLoading: boolean;
}

function SitesTab({ data, isLoading }: SitesTabProps) {
    const [isExporting, setIsExporting] = useState(false);
    const { table, globalFilter, setGlobalFilter } = useDataTable({
        tableKey: "area-table",
        data,
        columns
    })
    const rows = table.getFilteredRowModel().rows;

    const handlePrint = async () => {
        const sites = rows.map(row => row.original);

        setIsExporting(true);
        try {
            await printPlanningResults(sites);
        } catch {
            toast.error("Could not export results. Please try again.");
        } finally {
            setIsExporting(false);
        }
    }

    return (
        <div className="min-w-0 space-y-5 py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <Search value={globalFilter} setValue={setGlobalFilter} className="w-full" />
                <Button type="button" onClick={handlePrint} disabled={isLoading || isExporting || !rows.length}><PrinterIcon />{isExporting ? "Exporting…" : "Export Results"}</Button>
            </div>
            <ScrollArea className="overflow-hidden bg-background **:data-[slot=scroll-area-viewport]:h-auto **:data-[slot=scroll-area-viewport]:max-h-128" role="region" aria-label="Campaign areas">
                <table className="w-full min-w-150 text-sm">
                    <caption className="sr-only">Explore and choose campaign areas</caption>
                    <thead className="sticky top-0 z-10 bg-background">
                        <tr className="border-b border-border/60 text-xs text-muted-foreground uppercase">
                            <th scope="col" className="px-4 py-3 text-left font-medium">Site</th>
                            <th scope="col" className="px-4 py-3 text-right font-medium whitespace-nowrap">Fits Profile</th>
                            <th scope="col" className="px-4 py-3 text-right font-medium whitespace-nowrap">Site Owner</th>
                            <th scope="col" className="px-4 py-3 text-right font-medium"><span className="sr-only">View</span></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {rows.map(({ original: site }) => {
                            return <SiteRow key={site.site_code} site={site} />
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

export default SitesTab

