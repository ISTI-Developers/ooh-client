import Image from "@/components/image";
import { Badge } from "@/components/ui/badge";
import ButtonLink from "@/components/ui/buttons/button-link";
import { Card, CardContent } from "@/components/ui/card";
import { useCompany } from "@/hooks/use-companies";
import { useCities } from "@/hooks/use-locations";
import { useType } from "@/hooks/use-misc";
import { useSiteThumbnail } from "@/hooks/use-uploads";
import { generateMailTo } from "@/lib/email";
import type { Site } from "@/lib/schema/site.schema";
import { useAuth } from "@/providers/auth";
import { MailIcon, RulerIcon, SignpostBigIcon } from "lucide-react";
import { useMemo } from "react";

interface GridViewProps {
    site: Site;
    srp: { min: number; max: number }
}
function GridView({ site, srp }: GridViewProps) {
    const { data: cities = [] } = useCities();
    const { user } = useAuth();
    const { data: company } = useCompany(site.company_id)
    const type = useType(site.type);
    const { data, isLoading } = useSiteThumbnail(site.site_id);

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
        <Card className="group overflow-hidden rounded-xl p-0">
            {/* Image */}
            <div className="relative aspect-16/10 overflow-hidden bg-muted">
                <Badge className='uppercase font-bold tracking-wide h-6 absolute top-2 left-2 bg-main rounded-lg z-2' variant="secondary">{type?.name}</Badge>

                <Image src={data?.thumbnail}
                    alt={`${site.site_code} billboard`}
                    isLoading={isLoading}
                    containerClassName="size-full shrink-0 object-cover transition-transform duration-300 group-hover:scale-[1.1]" />
            </div>

            <CardContent className="flex flex-1 flex-col gap-4 p-4 pt-0">
                {/* Main information */}
                <div className="space-y-1">
                    <div className="flex justify-between">
                        <p className="text-xs font-semibold tracking-wider text-muted-foreground">
                            {site.site_code}
                        </p>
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
                    </div>

                    <h3 className="line-clamp-1 font-semibold leading-tight">
                        {city?.city_name} · {site.region}
                    </h3>
                </div>

                {/* Site metadata */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex min-w-0 items-center gap-2">
                        <SignpostBigIcon
                            size={16}
                            className="shrink-0 text-muted-foreground"
                        />

                        <span className="truncate capitalize">
                            Facing {site.board_facing.toLowerCase()}
                        </span>
                    </div>

                    <div className="flex min-w-0 items-center justify-end gap-2">
                        <RulerIcon
                            size={16}
                            className="shrink-0 text-muted-foreground"
                        />

                        <span className="truncate">
                            {site.size}
                        </span>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-auto">
                    <ButtonLink to={generateMailTo(site, company, user) ?? ""} label='Get Quote' className='rounded-lg' disabled={!company || !user} icon={MailIcon} isExternal />
                    {/* Action */}
                    <ButtonLink
                        to={`/sites/${site.site_code}`}
                        label="View Details"
                        variant="default"
                        className="text-white w-full rounded-lg"
                    />
                </div>
            </CardContent>
        </Card>
    )
}

export default GridView
