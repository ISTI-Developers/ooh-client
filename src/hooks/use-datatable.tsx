/* eslint-disable react-hooks/set-state-in-effect */
import { features, type DataTableFeatures } from "@/lib/features";
import type { Filter } from "@/lib/types/tanstack-table";
import { type SortingState, useTable, type ColumnDef, type RowData, type ColumnFiltersState, type ColumnVisibilityState, type PaginationState, type FilterFn } from "@tanstack/react-table";
import { useEffect, useState } from "react";

interface DataTableProps<TData extends RowData> {
    columns: ColumnDef<DataTableFeatures, TData>[]
    data: TData[],
    tableKey: string;
    size?: number;
    getSubRows?: (row: TData) => TData[] | undefined;
    globalFilterFn?: FilterFn<DataTableFeatures, TData>
}

function useDataTable<TData extends RowData>({ columns, data, tableKey, size = 10, getSubRows, globalFilterFn }: DataTableProps<TData>) {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [globalFilter, setGlobalFilter] = useState("");
    const [isEditingFilter, setEditingFilter] = useState<Filter>();

    const [columnVisibility, setColumnVisibility] =
        useState<ColumnVisibilityState>(() => {
            const saved = localStorage.getItem(
                `visibility${location.pathname}`
            );

            return saved ? JSON.parse(saved) : {};
        });

    const [paginationState, setPaginationState] =
        useState<PaginationState>({
            pageIndex: 0,
            pageSize: size,
        });


    const table = useTable({
        key: tableKey,
        features,
        columns,
        data,
        globalFilterFn: globalFilterFn ?? "auto",
        getSubRows,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        onPaginationChange: setPaginationState,
        onGlobalFilterChange: setGlobalFilter,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            globalFilter,
            pagination: paginationState
        },
    })

    // Persist column visibility
    useEffect(() => {
        localStorage.setItem(
            `visibility${location.pathname}`,
            JSON.stringify(columnVisibility)
        );
    }, [columnVisibility]);

    // Restore filters
    useEffect(() => {
        const storedFilters = sessionStorage.getItem(
            `filter${location.pathname}`
        );

        if (storedFilters) {
            try {
                setColumnFilters(JSON.parse(storedFilters));
            } catch {
                // Ignore invalid stored filters
            }
        }
    }, []);

    // Persist filters
    useEffect(() => {
        if (columnFilters.length > 0) {
            sessionStorage.setItem(
                `filter${location.pathname}`,
                JSON.stringify(columnFilters)
            );
        }
    }, [columnFilters]);


    return {
        table,
        sorting,
        columnFilters,
        globalFilter,
        columnVisibility,
        paginationState,
        isEditingFilter,
        setSorting,
        setColumnFilters,
        setGlobalFilter,
        setColumnVisibility,
        setEditingFilter,
    }
}

export default useDataTable