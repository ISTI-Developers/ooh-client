import { useSiteThumbnail } from '@/hooks/use-uploads';
import type { PlanningSiteResponse } from '@/lib/types/behaviors';
import { cn } from 'cn';
import { ImageOffIcon } from 'lucide-react';
import ButtonLink from '../ui/buttons/button-link';
import ImageGallery from '../image-gallery';
import { Badge } from '../ui/badge';

interface SiteRowProps {
    site: PlanningSiteResponse
}
function SiteRow({ site }: SiteRowProps) {
    const { data } = useSiteThumbnail(site.site_id);
    const numberFormat = new Intl.NumberFormat("en-PH", { maximumFractionDigits: 0 });
    return (
        <tr key={site.site_code} className="transition-colors hover:bg-muted/30">
            <th scope="row" className="px-4 py-5 text-left font-normal">
                <div className="grid grid-cols-[auto_1fr] gap-4">
                    <ImageGallery site_id={site.site_id} className='shrink-0'>
                        {data?.thumbnail ?
                            <img src={data?.thumbnail} alt="" className={cn('shrink-0 w-full max-h-30 lg:h-full lg:max-w-20 lg:aspect-4/3 rounded-xl object-cover')} />
                            : <div className='shrink-0 w-full min-h-30 lg:min-h-15 lg:w-20  text-muted-foreground flex items-center justify-center bg-muted rounded-xl'>
                                <ImageOffIcon />
                            </div>}
                    </ImageGallery>
                    <div className='max-w-sm'>
                        <p className="font-heading font-semibold">{site.site_code} <span className='text-xs'>({site.size})</span></p>
                        <p className="text-xs uppercase tracking-wideline-clamp-2">{site.address}</p>
                        <p className="text-xs text-muted-foreground ">AVG Impressions: {Number.isFinite(site.avg_daily_impressions) ? numberFormat.format(site.avg_daily_impressions) : 'Unavailable'}</p>
                        {/* <p className="mt-1 text-xs text-muted-foreground">{numberFormat.format(site.sites_count)} {site.sites_count === 1 ? 'site' : 'sites'}</p> */}
                    </div>
                </div>
            </th>
            <td valign='middle' className="px-4 py-5 text-right">
                <div className='flex items-center justify-end gap-2'>
                    <span className='font-semibold tracking-wide'>{numberFormat.format(site.fits_profile)}</span>
                    <Badge variant="secondary" className='p-1 px-1.5'>{numberFormat.format(site.fits_rate)}%</Badge>
                </div>
            </td>
            <td className="px-4 py-5 text-right font-medium text-xs">{site.company}</td>
            <td className="px-4 py-5 text-right">
                <ButtonLink label="Interested" to={`/sites/${site.site_code}?tree=planning&t=results`} />
            </td>
        </tr>
    );
}

export default SiteRow