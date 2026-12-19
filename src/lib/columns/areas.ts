import { createColumnHelper, type FilterFn } from "@tanstack/react-table"
import { type DataTableFeatures } from "../features"
import type { AreaData } from "../types/behaviors"

const columnHelper = createColumnHelper<DataTableFeatures, AreaData>()

const multiSelectFilter: FilterFn<DataTableFeatures, AreaData> = (
  row,
  columnId,
  filterValue: string[]
) => {
  if (!filterValue?.length) return true

  // console.log(filterValue, row.getValue(columnId))
  return filterValue.includes(row.getValue<string>(columnId))
}

export const columns = columnHelper.columns([
  columnHelper.accessor("area", {
    enableColumnFilter: false,
  }),
  columnHelper.accessor("avg_monthly_impressions", {
    enableColumnFilter: false,
  }),
  columnHelper.accessor("fits_profile", {
    filterFn: multiSelectFilter,
  }),
  columnHelper.accessor("fits_rate", {
    filterFn: multiSelectFilter,
  }),
])
