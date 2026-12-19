import { createColumnHelper, type FilterFn } from "@tanstack/react-table"
import { type DataTableFeatures } from "../features"
import type { Site } from "../schema/site.schema"

const columnHelper = createColumnHelper<DataTableFeatures, Site>()

const multiSelectFilter: FilterFn<DataTableFeatures, Site> = (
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
  columnHelper.accessor("address", {
    enableColumnFilter: false,
  }),
  columnHelper.accessor("region", {
    filterFn: multiSelectFilter,
  }),
  columnHelper.accessor((row) => row.site_code.slice(4, 7), {
    id: "city",
    filterFn: multiSelectFilter,
  }),
  columnHelper.accessor("type", {
    filterFn: multiSelectFilter,
  }),
])
