import { createColumnHelper, type FilterFn } from "@tanstack/react-table"
import { type DataTableFeatures } from "../features"
import type { PlanningSiteResponse } from "../types/behaviors"

const columnHelper = createColumnHelper<
  DataTableFeatures,
  PlanningSiteResponse
>()

const multiSelectFilter: FilterFn<DataTableFeatures, PlanningSiteResponse> = (
  row,
  columnId,
  filterValue: string[]
) => {
  if (!filterValue?.length) return true

  // console.log(filterValue, row.getValue(columnId))
  return filterValue.includes(row.getValue<string>(columnId))
}

export const columns = columnHelper.columns([
  columnHelper.accessor("site_code", {
    enableColumnFilter: false,
  }),
  columnHelper.accessor("avg_daily_impressions", {
    enableColumnFilter: false,
  }),
  columnHelper.accessor("fits_profile", {
    filterFn: multiSelectFilter,
  }),
  columnHelper.accessor("fits_rate", {
    filterFn: multiSelectFilter,
  }),
])
