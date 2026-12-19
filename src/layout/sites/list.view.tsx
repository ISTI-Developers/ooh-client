import Image from '@/components/image';
import { Badge } from '@/components/ui/badge';
import ButtonLink from '@/components/ui/buttons/button-link';
import { useCompany } from '@/hooks/use-companies';
import { useCities } from '@/hooks/use-locations';
import { useType } from '@/hooks/use-misc';
import { useSiteThumbnail } from '@/hooks/use-uploads';
import { generateMailTo } from '@/lib/email';
import type { Site } from '@/lib/schema/site.schema'
import { useAuth } from '@/providers/auth';
import { MailIcon, RulerIcon, SignpostBigIcon } from 'lucide-react';
import { useMemo } from 'react';

interface ListViewProps {
    site: Site;
    srp: { min: number; max: number }
}
function ListView({ site, srp }: ListViewProps) {
    const { user } = useAuth();
    const { data: cities = [] } = useCities();
    const type = useType(site.type);
    const { data, isLoading } = useSiteThumbnail(site.site_id);
    const { data: company } = useCompany(site.company_id)

    const city = useMemo(() => {
        const cityCode = site.site_code.substring(4, 7);
        return cities.find(c => c.city_code.toUpperCase() === cityCode.toUpperCase());
    }, [site.site_code, cities])

    const minLog = Math.log(srp.min);
    const maxLog = Math.log(srp.max);

    const ratio = maxLog === minLog
        ? 0
        : (Math.log(site.srp) - minLog) / (maxLog - minLog);

    const level = Math.min(4, Math.floor(ratio * 4) + 1);
    return (
        <div className='border p-4 rounded-2xl grid grid-cols-[auto_1fr_auto] gap-4 bg-card'>
            <div className='relative'>
                <Badge className='uppercase font-bold tracking-wide h-6 absolute top-2 left-2 bg-main rounded-lg' variant="secondary">{type?.name}</Badge>
                <Image
                    src={data?.thumbnail}
                    alt={`${site.site_code} billboard`}
                    isLoading={isLoading}
                    containerClassName="min-h-32 w-50 aspect-4/3 rounded-xl"
                />
            </div>
            <div className='flex flex-col gap-2'>
                <div className="flex items-center text-xs gap-0.5">
                    {Array.from({ length: 4 }, (_, i) => (
                        <span
                            key={i}
                            className={i < level ? "text-primary font-bold" : "text-muted-foreground/30"}
                        >
                            ₱
                        </span>
                    ))}
                </div>
                <p className='tracking-wider font-semibold text-muted-foreground text-sm'>{site.site_code}</p>
                <div className='flex items-center gap-2 leading-tight'>
                    <p className='font-semibold'>{city?.city_name} · {site.region}</p>
                </div>
                <p className='text-sm'>{site.address}</p>
                <div className='pt-2 flex items-center gap-4'>
                    <div className='flex items-center gap-2 leading-none'>
                        <SignpostBigIcon size={16} />
                        <p className='text-xs uppercase font-semibold text-muted-foreground tracking-wide'>FACING {site.board_facing}</p>
                    </div>
                    <div className='flex items-center gap-2 leading-tight'>
                        <RulerIcon size={16} />
                        <p className='text-xs uppercase font-semibold text-muted-foreground tracking-wide'>{site.size}</p>
                    </div>
                </div>
            </div>
            <div className='flex justify-end items-end gap-2'>
                <ButtonLink to={generateMailTo(site, company, user) ?? ""} label='Get Quote' className='rounded-lg' disabled={!company || !user} icon={MailIcon} isExternal />
                <ButtonLink to={`/sites/${site.site_code}`} variant="default" label='View Details' className='rounded-lg text-white' />
            </div>
        </div>
    )
}

export default ListView