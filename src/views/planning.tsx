import Main from "@/layout/planning/main"
import { entrance } from "@/lib/animations"
import { motion } from "framer-motion"

function Planning() {
    return (
        <div className="container mx-auto px-4 xl:px-0 space-y-4 transition-all">
            <motion.header {...entrance(0)}>
                <div className="flex items-center gap-2 py-4">
                    <div className="size-2 bg-main rounded-full" />
                    <span className="text-xs uppercase text-primary/80 font-bold font-heading tracking-widest">PLAN SMARTER. REACH FURTHER.</span>
                </div>
                <motion.div {...entrance(0.15)} className="font-semibold text-3xl tracking-wide">
                    <p className="text-2xl font-bold">Campaign Planning</p>
                    <p className="text-sm tracking-normal font-normal text-muted-foreground max-w-md">Define who you want to reach. Discover where your campaign belongs.</p>
                </motion.div>
            </motion.header>
            <Main />
        </div>
    )
}

export default Planning