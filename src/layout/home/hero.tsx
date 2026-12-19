import ButtonLink from "@/components/ui/buttons/button-link"
import { TrendingUp } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useAuth } from "@/providers/auth";

function Hero() {
    const { isAuthenticated } = useAuth();
    const reducedMotion = useReducedMotion();
    const entrance = (delay: number, direction: "up" | "right" = "up") => ({
        initial: { opacity: reducedMotion ? 1 : 0, x: !reducedMotion && direction === "right" ? 28 : 0, y: !reducedMotion && direction === "up" ? 14 : 0 },
        animate: { opacity: 1, x: 0, y: 0 },
        transition: { duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : delay, ease: "easeOut" as const },
    });
    const barData = [20, 45, 40, 65, 50, 70, 60, 72, 90];
    return (
        <div className="p-4 xl:px-0 lg:py-16 space-y-4">
            <motion.div {...entrance(0)} className="flex items-center gap-2">
                <div className="size-2 bg-main rounded-full" />
                <span className="text-xs uppercase text-primary/80 font-bold font-heading tracking-widest">OUT-OF-HOME. INFORMED BY DATA.</span>
            </motion.div>
            <div className="grid gap-8 lg:grid-cols-2">
                <div className="space-y-8">
                    <div className="font-semibold text-[45px] lg:text-6xl lg:font-medium leading-tight">
                        <motion.p {...entrance(0.08)}>The right place.</motion.p>
                        <motion.p {...entrance(0.16)}>The right audience.</motion.p>
                        <motion.p {...entrance(0.24)} className="text-primary">A clearer impact.</motion.p>
                    </div>
                    <motion.p {...entrance(0.32)} className="tracking-wide leading-relaxed text-muted-foreground font-heading lg:max-w-lg">Bring a new perspective to your outdoor campaign. Discover billboard locations and plan with audience insights that help every placement count.</motion.p>
                    <motion.div {...entrance(0.4)} className="flex items-center gap-4">
                        <ButtonLink disabled={!isAuthenticated} variant="default" to="/sites" label="Explore sites" className="text-white" />
                        <ButtonLink disabled={!isAuthenticated} to="/planning" label="Start planning" />
                    </motion.div>
                </div>
                <motion.div {...entrance(0.35, "right")} className="relative lg:mr-8 2xl:mr-0 transition-all">
                    <img src={`${import.meta.env.BASE_URL}hero.png`} className="w-full h-full aspect-square md:aspect-auto object-center object-cover rounded-2xl lg:rounded-4xl brightness-90 contrast-125" />
                    <div className="absolute top-0 w-full h-full rounded-xl lg:rounded-4xl bg-linear-to-t from-primary/90 to-black/30 flex flex-col justify-end p-4 text-white font-semibold text-lg lg:text-xl">
                        <motion.p {...entrance(0.85)}>More than a location.</motion.p>
                        <motion.p {...entrance(0.95)}>A connection waiting to happen.</motion.p>
                        <motion.p {...entrance(1.05)} className="text-xs leading-loose lg:text-sm lg:pt-2">DISCOVER • UNDERSTAND • PLAN</motion.p>
                    </div>
                    <motion.div {...entrance(0.55, "right")} className="absolute top-4 lg:top-10 right-4 lg:-right-10 w-full max-w-70 h-45 rounded-xl shadow-lg border bg-background flex flex-col p-4 gap-2">
                        <motion.div {...entrance(0.95)} className="text-sm uppercase font-black text-primary/80 flex items-center gap-1">
                            <TrendingUp size={16} className="text-main" />
                            Potential Impressions
                        </motion.div>
                        <motion.p {...entrance(1.05)} className="text-xs font-medium">See the opportunity behind every site</motion.p>
                        <div className="grid grid-cols-9 gap-2 w-full h-full items-end">
                            {barData.map((item, index) => {
                                return <motion.div key={index} initial={{ scaleY: reducedMotion ? 1 : 0 }} animate={{ scaleY: 1 }} transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.9 + index * 0.04 }} className="origin-bottom border bg-primary rounded-t-lg" style={{ height: `${item}%`, background: index < 4 ? "var(--secondary)" : index > 3 && index < 7 ? "" : "var(--main)" }} />
                            })}
                        </div>
                        <motion.p {...entrance(1.15)} className="text-xs text-muted-foreground">*Illustrative data</motion.p>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}

export default Hero
