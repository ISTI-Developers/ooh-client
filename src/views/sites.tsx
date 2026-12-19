import Search from "@/components/input-search";
import MorphContainer from "@/components/morph-container"
import CitySelector from "@/components/select/city-selector";
import DivisionSelector from "@/components/select/division-selector";
import LandmarksSelector from "@/components/select/landmarks-selector";
import TypeSelector from "@/components/select/type-selector";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import useDataTable from "@/hooks/use-datatable";
import { useSitesByLandmarks } from "@/hooks/use-misc";
import { useSites } from "@/hooks/use-sites"
import GridView from "@/layout/sites/grid.view";
import ListView from "@/layout/sites/list.view";
import MapView from "@/layout/sites/map.view";
import Pagination from "@/layout/sites/pagination";
import { columns } from "@/lib/columns/sites";
import { getCategoriesByGroups } from "@/lib/landmark-category-map";
import { cn } from "cn";
import { LayoutGridIcon, LayoutListIcon, MapIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { entrance } from "@/lib/animations";

function Sites() {
  const reducedMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);
  const views = [{ type: "GRID", icon: LayoutGridIcon }, { type: "LIST", icon: LayoutListIcon }, { type: "MAP", icon: MapIcon }];
  const { data: sites = [] } = useSites();
  const { pathname } = useLocation();
  const [params, setParams] = useSearchParams()
  const [activeView, setActiveView] = useState(params.get("t") ?? "GRID");
  const [landmarkCategories, setLandmarkCategories] = useState<string[]>([]);

  const parsedLandmarkCategories = useMemo(
    () => getCategoriesByGroups(landmarkCategories),
    [landmarkCategories]
  );

  const { data: landmarkSites = [] } = useSitesByLandmarks(parsedLandmarkCategories);

  const filteredSites = useMemo(() => {
    if (!landmarkSites.length) return sites;

    return sites.filter(site => landmarkSites.some(landmarkSite => landmarkSite.id === site.id))
  }, [landmarkSites, sites])

  const { table, setGlobalFilter, globalFilter } = useDataTable({
    data: filteredSites,
    columns,
    tableKey: "sites-table",
    size: 20
  })

  const srps = useMemo(() => {
    const data = table.getCoreRowModel().rows ?? [];

    if (data.length === 0) return { min: 0, max: 0 };

    const minSRP = Math.min(...data.map(site => site.original.srp));
    const maxSRP = Math.max(...data.map(site => site.original.srp));
    return {
      min: minSRP, max: maxSRP
    }
  }, [table])
  const rows = table.getPaginatedRowModel().rows;
  const hasFilters = table.state.columnFilters.length > 0 || !!table.state.globalFilter || landmarkCategories.length > 0

  return (
    <div className="bg-muted">
      <div className="container mx-auto px-4 xl:px-0 transition-all">
        <motion.header {...entrance(0)}>
          <div className="flex items-center gap-2 py-4">
            <div className="size-2 bg-main rounded-full" />
            <span className="text-xs uppercase text-primary/80 font-bold font-heading tracking-widest">A PLACE FOR YOUR BRAND</span>
          </div>
          <motion.div {...entrance(.15)} className="font-semibold text-3xl tracking-wide">
            <AnimatePresence mode="wait">
              <motion.p
                layoutId="explore-billboards"
                className="text-2xl font-bold"
              >
                Explore Billboards
              </motion.p>
            </AnimatePresence>
            <p className="text-sm tracking-normal font-normal text-muted-foreground max-w-sm">Find your place in the real world. Explore outdoor locations. Get a closer look. Discover your next connection.</p>
          </motion.div>
        </motion.header>
        <main className="flex flex-col gap-4 min-h-0">
          <MorphContainer className="flex flex-col gap-4">
            <div className="flex flex-col-reverse md:flex-row gap-2">
              <Search value={globalFilter} setValue={setGlobalFilter} className="max-w-full" />
              <ButtonGroup>
                {views.map(view => {
                  return <Button
                    type="button"
                    key={view.type}
                    data-active={view.type === activeView}
                    variant="outline"
                    onClick={() => {
                      setActiveView(view.type)
                      setParams({ t: view.type })
                    }}
                    className="text-xs data-[active=true]:bg-primary data-[active=true]:text-white capitalize rounded-lg">
                    <view.icon />{view.type.toLowerCase()}
                  </Button>
                })}
              </ButtonGroup>
            </div>
            <div className="flex w-full max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-6xl xl:max-w-full overflow-x-auto gap-2 items-end">
              <DivisionSelector value={table.getColumn("region")?.getFilterValue() as string[]} onChange={(value) => table.getColumn("region")?.setFilterValue(value)} items={Array.from(table.getColumn("region")?.getFacetedUniqueValues().keys() ?? [])} />
              <CitySelector value={table.getColumn("city")?.getFilterValue() as string[]} onChange={(value) => table.getColumn("city")?.setFilterValue(value)} items={Array.from(table.getColumn("city")?.getFacetedUniqueValues().keys() ?? [])} />
              <TypeSelector value={table.getColumn("type")?.getFilterValue() as number[]} onChange={(value) => table.getColumn("type")?.setFilterValue(value)} items={Array.from(table.getColumn("type")?.getFacetedUniqueValues().keys() ?? [])} />
              <LandmarksSelector value={landmarkCategories} onChange={setLandmarkCategories} />
              {hasFilters &&
                <Button className="rounded-lg bg-main" onClick={() => {
                  table.resetColumnFilters()
                  table.resetGlobalFilter()
                  setGlobalFilter("")
                  setLandmarkCategories([]);
                  sessionStorage.removeItem(`filter${pathname}`)
                  sessionStorage.getItem(`filter${pathname}`)
                }}
                >Reset Filters</Button>
              }
            </div>
          </MorphContainer>
          {activeView === "MAP" ?
            <MapView sites={table.getFilteredRowModel().rows.map(row => row.original)} />
            : <>
              <main className={cn("flex gap-4",
                activeView === "LIST" && "flex-col",
                activeView === "GRID" && "grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4",
                (activeView === "GRID" && rows.length < 4) && "grid grid-cols-[repeat(auto-fit,minmax(300px,350px))] gap-4",
              )}>
                {rows.map(({ original: site }, index) => (
                  <motion.div
                    key={`${activeView}-${site.id}`}
                    {...entrance(hasEntered ? 0 : Math.min(index * 0.05, 0.35), "up", !!reducedMotion)}
                    initial={hasEntered ? false : entrance(0, "up", !!reducedMotion).initial}
                    layout={reducedMotion ? false : "position"}
                    transition={{
                      ...entrance(hasEntered ? 0 : Math.min(index * 0.05, 0.35), "up", !!reducedMotion).transition,
                      layout: { duration: reducedMotion ? 0 : 0.35, ease: "easeInOut" },
                    }}
                    onAnimationComplete={() => setHasEntered(true)}
                    className="min-w-0"
                  >
                    {activeView === "LIST" ? <ListView site={site} srp={srps} /> : <GridView site={site} srp={srps} />}
                  </motion.div>
                ))}
              </main>
              <Pagination table={table} />
            </>}
        </main>
      </div>
    </div>
  )
}

export default Sites
