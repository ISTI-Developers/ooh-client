import { motion, useReducedMotion } from "framer-motion"

function Banner() {
    const reducedMotion = useReducedMotion();
    const entrance = (delay: number) => ({
        initial: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : delay, ease: "easeOut" as const },
    });
    const steps = [
        {
            title: "Define your audience",
            description: "Start with the people that matter."
        },
        {
            title: "Choose your area",
            description: "Focus on your target geographies."
        },
        {
            title: "Explore the insights",
            description: "Turn your requirements into a plan."
        }
    ]
    return (
        <div className="p-4 lg:p-0">
            <motion.div {...entrance(0.5)} className="bg-primary p-8 rounded-2xl text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <motion.div {...entrance(0.62)} className="text-3xl">Better perspective.<br />In three simple steps.</motion.div>
                <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
                    {steps.map((step, index) => (<motion.div {...entrance(0.74 + index * 0.2)} key={step.title} className="grid grid-cols-[auto_1fr] lg:grid-cols-1 items-center gap-2 lg:gap-4">
                        <p className="font-bold text-main">{`0${index + 1}`}</p>
                        <p className="font-semibold">{step.title}</p>
                        <p className="text-muted text-sm col-[2/3] lg:col-1">{step.description}</p>
                    </motion.div>))}
                </div>
            </motion.div>
        </div>
    )
}

export default Banner
