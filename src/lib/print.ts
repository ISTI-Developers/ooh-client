import templateUrl from "@/assets/planning-export-template.xlsx?url"
import type { PlanningSiteResponse } from "./types/behaviors"

/** Populate the sample's formatting with the current result rows. */
export async function createPlanningResultsWorkbook(
  sites: readonly PlanningSiteResponse[]
) {
  const [{ default: ExcelJS }, response] = await Promise.all([
    import("exceljs"),
    fetch(templateUrl),
  ])
  if (!response.ok)
    throw new Error("Could not load the planning export template.")
  const workbook = new ExcelJS.Workbook()
  await workbook.xlsx.load(await response.arrayBuffer())
  const sheet = workbook.getWorksheet("Planning Results")
  if (!sheet)
    throw new Error("Planning export template is missing its worksheet.")

  // Template tables retain their original range and column names after row edits.
  // Keep the cell formatting and use the worksheet AutoFilter below instead.
  // ExcelJS 4.4's getTables declaration differs from its runtime return type.
  const templateTables = sheet.getTables() as unknown as { name: string }[]
  for (const table of templateTables) {
    sheet.removeTable(table.name)
  }

  // Preserve both alternating row styles before removing the template's blank rows.
  const rowStyles = [9, 10].map((row) =>
    Array.from({ length: 10 }, (_, column) =>
      structuredClone(sheet.getRow(row).getCell(column + 1).style)
    )
  )
  sheet.spliceRows(9, sheet.rowCount - 8)
  const average = (values: number[]) =>
    values.length
      ? values.reduce((sum, value) => sum + value, 0) / values.length
      : 0
  sheet.getCell("A5").value = sites.length
  sheet.getCell("D5").value =
    average(sites.map((site) => site.fits_rate).filter(Number.isFinite)) / 100
  sheet.getCell("G5").value = Math.round(
    average(
      sites.map((site) => site.avg_daily_impressions).filter(Number.isFinite)
    )
  )
  sheet.getCell("G4").value = "AVG. MONTHLY IMPRESSIONS"
  sheet.getCell("H8").value = "Monthly Avg Impressions"

  sites.forEach((site, index) => {
    const link = site.ideal_view.trim()
    const row = sheet.getRow(index + 9)
    row.values = [
      site.site_code,
      site.region,
      site.city,
      site.address,
      site.board_facing,
      site.size,
      { text: "Open Street View", hyperlink: link },
      Number.isFinite(site.avg_daily_impressions)
        ? site.avg_daily_impressions
        : null,
      Number.isFinite(site.fits_rate) ? site.fits_rate / 100 : null,
      Number.isFinite(site.fits_profile) ? site.fits_profile : null,
    ]
    row.height = 39
    row.eachCell({ includeEmpty: true }, (cell, column) => {
      cell.style = structuredClone(rowStyles[index % 2][column - 1])
    })
  })
  const lastRow = Math.max(8, sites.length + 8)
  sheet.autoFilter = `A8:J${lastRow}`
  sheet.removeConditionalFormatting(undefined)
  if (sites.length) {
    // ExcelJS supports color at runtime but omits it from DataBarRuleType.
    const dataBar = {
      type: "dataBar" as const,
      priority: 1,
      cfvo: [{ type: "min" as const }, { type: "max" as const }],
      color: { argb: "FFF69836" },
    }
    sheet.addConditionalFormatting({
      ref: `I9:I${lastRow}`,
      rules: [dataBar],
    })
  }
  sheet.pageSetup.printArea = `A1:J${lastRow}`
  sheet.pageSetup.printTitlesRow = "8:8"
  return workbook
}

export async function printPlanningResults(
  sites: readonly PlanningSiteResponse[]
) {
  const workbook = await createPlanningResultsWorkbook(sites)
  const buffer = await workbook.xlsx.writeBuffer()
  const blob = new Blob([new Uint8Array(buffer)], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement("a")
  const date = new Date()
  const stamp = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-")
  anchor.href = url
  anchor.download = `ooh_incites_planning_results_${stamp}.xlsx`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
