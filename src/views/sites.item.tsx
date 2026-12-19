import ButtonLink from "@/components/ui/buttons/button-link";
import { useCompany } from "@/hooks/use-companies";
import { useSite } from "@/hooks/use-sites";
import LoadingLayout from "@/layout/loading-layout";
import SiteBehaviors from "@/layout/sites/item/site-behaviors";
import SiteDetails from "@/layout/sites/item/site-details"
import SiteImpressions from "@/layout/sites/item/site-impressions";
import SiteImpressionsChart from "@/layout/sites/item/site-impressions-chart";
import { generateMailTo } from "@/lib/email";
import { useAuth } from "@/providers/auth";
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, MailIcon } from "lucide-react"
import { Link, useParams, useSearchParams } from "react-router-dom"

function SiteItem() {
    const params = useParams();
    const [searchParams] = useSearchParams();
    const { user } = useAuth();
    const { data: site, isLoading } = useSite(params.id);
    const { data: company } = useCompany(site?.company_id);
    const tree = searchParams.get("tree");
    return (
        <div className="bg-muted">
            <div className="container mx-auto px-4 xl:px-0 flex flex-col gap-4 transition-all">
                <AnimatePresence mode="wait">
                    <motion.div
                        layoutId="explore-billboards"
                        className="text-muted-foreground"
                    >
                        <Link to={tree ? `/${tree}?t=results` : "/sites"} className="flex items-center gap-2">
                            <ChevronLeft size={20} /> {tree ? "Back to Planning" : "Explore Billboards"}
                        </Link>
                    </motion.div>
                </AnimatePresence>
                <header className="flex items-start justify-between">
                    <div>
                        <p className="text-lg font-semibold font-heading">{site?.site_code}</p>
                        <p className="text-muted-foreground text-sm">{site?.city}</p>
                    </div>
                    <ButtonLink to={generateMailTo(site!, company, user) ?? ""} label="Get Quote" icon={MailIcon} className="rounded-lg" />
                </header>
                <SiteDetails site={site} />
                <section className="flex flex-col gap-4">
                    <header className="font-heading text-lg text-primary font-medium">Impressions Overview</header>
                    <LoadingLayout data={site} isLoading={isLoading} className="h-40">
                        {(site) => <SiteImpressions impressions={site.impressions} />}
                    </LoadingLayout>
                    <LoadingLayout data={site} isLoading={isLoading} className="h-50">
                        {(site) => <SiteImpressionsChart site_code={site.site_code} />}
                    </LoadingLayout>
                </section>
                <section className="flex flex-col gap-4">
                    <header className="font-heading text-lg text-primary font-medium">Audience Behavior</header>
                    <LoadingLayout data={site} isLoading={isLoading} className="h-100">
                        {(site) => <SiteBehaviors site_code={site.site_code} />}
                    </LoadingLayout>
                </section>
            </div>
        </div>
    )
}

export default SiteItem