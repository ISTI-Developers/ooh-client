import { Button } from '@/components/ui/button';
import type { DataTableFeatures } from '@/lib/features'
import type { Site } from '@/lib/schema/site.schema';
import type { ReactTable } from '@tanstack/react-table'
import { cn } from 'cn';
import { ChevronLeft, ChevronRight } from 'lucide-react';
interface PaginationProps {
    table: ReactTable<DataTableFeatures, Site>;
}
function Pagination({ table }: PaginationProps) {
    const pageIndex = table.state.pagination.pageIndex
    const pageCount = table.getPageCount()

    const getVisiblePages = (siblings: number) => {
        const pages = Array.from({ length: pageCount }, (_, i) => i)

        return pages.filter((page) => {
            return (
                page === 0 ||
                page === pageCount - 1 ||
                Math.abs(page - pageIndex) <= siblings
            )
        })
    }
    return (
        <div className="flex items-center justify-center gap-2 pt-6">
            <Button
                variant="ghost"
                size="icon"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="shrink-0 rounded-full"
            >
                <ChevronLeft className="size-4" />
            </Button>

            {/* Mobile */}
            <div className="flex w-43 items-center justify-center sm:hidden">
                <PaginationPages
                    pages={getVisiblePages(0)}
                    pageIndex={pageIndex}
                    onPageChange={(page) => table.setPageIndex(page)}
                />
            </div>

            {/* Desktop */}
            <div className="hidden w-65 items-center justify-center sm:flex">
                <PaginationPages
                    pages={getVisiblePages(1)}
                    pageIndex={pageIndex}
                    onPageChange={(page) => table.setPageIndex(page)}
                />
            </div>

            <Button
                variant="ghost"
                size="icon"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="shrink-0 rounded-full"
            >
                <ChevronRight className="size-4" />
            </Button>
        </div>
    )
}

interface PaginationPagesProps {
    pages: number[]
    pageIndex: number
    onPageChange: (page: number) => void
}

function PaginationPages({
    pages,
    pageIndex,
    onPageChange,
}: PaginationPagesProps) {
    return (
        <div className="flex items-center justify-center gap-1">
            {pages.map((page, index) => {
                const previousPage = pages[index - 1]

                const hasGap =
                    previousPage !== undefined &&
                    page - previousPage > 1

                return (
                    <div key={page} className="flex items-center gap-1">
                        {hasGap && (
                            <span className="flex size-9 items-center justify-center text-sm text-muted-foreground">
                                …
                            </span>
                        )}

                        <button
                            type="button"
                            onClick={() => onPageChange(page)}
                            className={cn(
                                "flex size-9 shrink-0 items-center justify-center rounded-full text-sm transition-colors",
                                page === pageIndex
                                    ? "bg-primary font-semibold text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            {page + 1}
                        </button>
                    </div>
                )
            })}
        </div>
    )
}
export default Pagination