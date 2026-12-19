import ButtonLink from '@/components/ui/buttons/button-link';
import { useCompany } from '@/hooks/use-companies';
import { useSiteThumbnail } from '@/hooks/use-uploads';
import { generateMailTo } from '@/lib/email';
import type { Site } from '@/lib/schema/site.schema'
import { useAuth } from '@/providers/auth';
import { ImageIcon, MailIcon } from 'lucide-react';

interface MapSiteItemProps {
    site: Site;
}
function MapSiteItem({ site }: MapSiteItemProps) {
    const { user } = useAuth();
    const { data: company } = useCompany(site.company_id)
    const { data: thumbnail } = useSiteThumbnail(site.site_id);
    return (
        <div className="w-full max-w-xs flex flex-col gap-2">
            {thumbnail?.thumbnail ?
                <img src={thumbnail?.thumbnail} alt="" className='w-full aspect-video rounded object-cover' />
                : <div className='w-full aspect-video flex items-center justify-center bg-muted rounded'>
                    <ImageIcon />
                </div>}

            <p className="text-xs font-normal capitalize"> {site.address.toLowerCase()} </p>
            <div className='flex items-center justify-between'>
                <p className='text-xs truncate capitalize'>Facing {site.board_facing.toLowerCase()}</p>
                <p className='text-xs'>{site.size}</p>
            </div>
            <div className='grid grid-cols-2 gap-2'>
                <ButtonLink to={generateMailTo(site, company, user) ?? ""} label='Get Quote' className='rounded-lg' disabled={!company || !user} icon={MailIcon} isExternal />
                <ButtonLink to={`./${site.site_code}`} variant="default" className='rounded-lg text-white font-sans' label='View Details' />
            </div>
        </div>
    )
}

export default MapSiteItem