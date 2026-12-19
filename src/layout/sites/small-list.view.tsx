import { Badge } from '@/components/ui/badge';
import { useCities } from '@/hooks/use-locations';
import { useType } from '@/hooks/use-misc';
import { useSiteThumbnail } from '@/hooks/use-uploads';
import type { Site } from '@/lib/schema/site.schema'
import { cn } from 'cn';
import { ImageIcon } from 'lucide-react';
import { useMemo } from 'react';

interface SmallListViewProps {
    site: Site;
    setSite: (site: Site) => void;
    isSelected: boolean
}
function SmallListView({ site, setSite, isSelected }: SmallListViewProps) {
    const { data: cities = [] } = useCities();
    const type = useType(site.type);
    const { data } = useSiteThumbnail(site.site_id);

    const city = useMemo(() => {
        const cityCode = site.site_code.substring(4, 7);
        return cities.find(c => c.city_code.toUpperCase() === cityCode.toUpperCase());
    }, [site.site_code, cities])
    return (
        <div
            role='button' onClick={() => setSite(site)} className={cn("relative rounded-2xl border p-2 grid lg:grid-cols-[auto_1fr] gap-4 bg-background",
            isSelected && "bg-primary text-white"
        )}>
            <div>
                <Badge className='uppercase font-bold tracking-wide h-6 absolute top-2 right-2 bg-main rounded-lg' variant="secondary">{type?.name}</Badge>
                {data?.thumbnail ?
                    <img src={data?.thumbnail} alt="" className={cn('shrink-0 w-full max-h-30 lg:h-full lg:max-w-20 lg:aspect-4/3 rounded-xl object-cover')} />
                    : <div className='shrink-0 w-full min-h-30 lg:min-h-15 lg:w-20  text-muted-foreground flex items-center justify-center bg-muted rounded-xl'>
                        <ImageIcon />
                    </div>}
            </div>
            <div className='flex flex-col pt-2.5'>
                <p className={cn('tracking-wider font-semibold text-muted-foreground text-xs', isSelected && "text-white")}>{site.site_code}</p>
                <p className='font-semibold text-sm whitespace-nowrap lg:whitespace-normal'>{city?.city_name} · {site.region}</p>
            </div>
        </div>
    )
}

export default SmallListView
