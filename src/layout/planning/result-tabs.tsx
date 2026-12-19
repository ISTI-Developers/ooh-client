import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { usePlanningBehavior } from '@/hooks/use-behaviors';
import type { PlanningRequest, PlanningSiteResponse } from '@/lib/types/behaviors'
import { useMemo, useState } from 'react'
import AreaTab from './area.result-tab';
import { Badge } from '@/components/ui/badge';
import SitesTab from './sites.result-tab';
import { motion, useReducedMotion } from 'framer-motion';
import { LoaderCircleIcon } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

interface ResultTabsProps {
  params: PlanningRequest;
  selectedAreas: string[];
  onSelectedAreasChange: (areas: string[]) => void;
}
function ResultTabs({ params, selectedAreas, onSelectedAreasChange }: ResultTabsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get("t") ?? "areas")

  const { data = [], isLoading, isFetching } = usePlanningBehavior(params);
  const reducedMotion = useReducedMotion();
  const isUpdating = isFetching && !isLoading;

  const areaData = useMemo(() => {
    if (!data || isLoading) return [];

    return data
      .filter(item => item.fits_no > 0)
      .map(item => {
        // Remove duplicate sites by site_code
        const uniqueSites = [
          ...new Map(
            item.sites.map(site => [site.site_code, site])
          ).values()
        ];

        const siteImpressions = uniqueSites.reduce(
          (sum, site) => sum + site.avg_daily_impressions,
          0
        );

        return {
          area: item.city,
          sites_count: uniqueSites.length,
          fits_profile: item.fits_no,
          fits_rate: item.fits_rate,
          avg_monthly_impressions: uniqueSites.length
            ? Math.max(Math.round(siteImpressions / uniqueSites.length), 0)
            : 0,
        };
      })
      .sort((a, b) => b.fits_rate - a.fits_rate);
  }, [data, isLoading]);

  const sitesData: PlanningSiteResponse[] = useMemo(() => {
    const filteredResults = data.filter(
      item =>
        item.fits_no > 0 &&
        (selectedAreas.length === 0 || selectedAreas.includes(item.city))
    );

    const sites = filteredResults.flatMap(item =>
      item.sites.map(site => ({
        ...site,
        fits_rate: item.fits_rate,
        fits_profile: Math.round(
          site.avg_daily_impressions * (item.fits_rate / 100)
        ),
      }))
    );

    return [...new Map(
      sites.map(site => [site.site_code, site])
    ).values()].sort((a, b) => b.fits_profile - a.fits_profile);
  }, [selectedAreas, data]);
  return (
    <main className='bg-card rounded-xl border p-4'>
      <Tabs value={activeTab} onValueChange={(value) => {
        setActiveTab(value);
        setSearchParams({ t: value })
      }}>
        <div className="relative">
          <TabsList variant="line" className='w-full'>
            <TabsTrigger value='areas'>
              <p>Areas</p>
              {!!selectedAreas.length &&
                <Badge className='p-0 size-5'>{selectedAreas.length}</Badge>
              }
            </TabsTrigger>
            <TabsTrigger value='results' disabled={!selectedAreas.length && !params.filters.length}>
              <p>Site Results</p>
              {((!!sitesData.length && !!selectedAreas.length) || params.filters.length > 0) &&
                <Badge className='p-0 size-5'>{sitesData.length}</Badge>
              }
            </TabsTrigger>
          </TabsList>
          <div role="status" className="pointer-events-none absolute right-0 top-0 flex h-full items-center">
            <motion.span
              initial={false}
              animate={{ opacity: isUpdating ? 1 : 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
              className="flex items-center gap-2 text-xs text-muted-foreground"
            >
              {isUpdating && <><LoaderCircleIcon aria-hidden="true" className="size-3.5 animate-spin motion-reduce:animate-none" />Updating results…</>}
            </motion.span>
          </div>
        </div>
        <motion.div
          aria-busy={isFetching}
          initial={false}
          animate={{ opacity: isUpdating ? 0.50 : 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.25, ease: 'easeInOut' }}
        >
          <TabsContent value='areas'>
            <AreaTab data={areaData} value={selectedAreas} onValueChange={onSelectedAreasChange} isLoading={isLoading} hasFilters={!!params.filters.length} />
          </TabsContent>
          <TabsContent value='results'>
            <SitesTab data={sitesData} isLoading={isLoading} />
          </TabsContent>
        </motion.div>
      </Tabs>
    </main>
  )
}

export default ResultTabs

