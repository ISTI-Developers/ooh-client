import { MapSVG } from "@/assets/map"
import { ArrowLeftIcon, ArrowUpRightIcon, Eye, EyeClosed, Loader2Icon } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useForm } from "@tanstack/react-form";
import { defaultLogin, loginSchema } from "@/lib/schema/auth.schema";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { useLoginUser } from "@/hooks/use-auth";
import { toast } from "sonner";
import { useAuth } from "@/providers/auth";
import { motion } from "framer-motion"
import { entrance } from "@/lib/animations";

function Login() {
    const navigate = useNavigate();
    const { setUser, isAuthenticated, isLoading } = useAuth();
    const { mutate: login, isPending } = useLoginUser();
    const [show, setShow] = useState(false);
    const [open, setOpen] = useState(false);
    const form = useForm({
        defaultValues: {
            ...defaultLogin,
            rememberMe: localStorage.getItem("remember_me") === "true"
        },
        validators: {
            onSubmit: loginSchema
        },
        onSubmit: async ({ value }) => {
            if (value.username.trim().length === 0 || value.password.trim().length === 0) {
                toast.error("Email or password is required")
                throw new Error("Email or password is required");
            }
            login(value, {
                onSuccess: (data) => {
                    setUser(data);

                    const params = new URLSearchParams(window.location.search);
                    const redirect = params.get("redirect");

                    if (redirect) {
                        window.location.replace(redirect);
                        return;
                    }
                    // if (data.admin) {
                    navigate("/home", { replace: true })
                    // }
                }
            })
        }
    })
    useEffect(() => {
        if (isLoading) return;

        if (isAuthenticated && !isLoading) {
            const params = new URLSearchParams(window.location.search);
            const redirect = params.get("redirect");

            if (redirect) {
                window.location.replace(redirect);
                return;
            }

            navigate("/home", { replace: true })
        }
    }, [isAuthenticated, isLoading])
    return (
        <div className="h-dvh grid lg:grid-cols-2 overflow-hidden">
            <section className="relative hidden overflow-hidden bg-primary-dark p-12 lg:flex lg:flex-col lg:justify-center">
                {/* Map background — lower half */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2">
                    <MapSVG className="h-full w-full" />

                    {/* Fade the map into the background */}
                    <div className="absolute inset-0 bg-linear-to-b from-primary-dark via-primary/30 to-transparent" />
                </div>

                {/* Centered hero content */}
                <motion.div {...entrance(0)} className="relative z-10 flex flex-col gap-6 pb-32">
                    <motion.div
                        {...entrance(0.05)}
                        className="flex items-center gap-3"
                    >
                        <img
                            src="scmi.png"
                            alt="SCMI Logo"
                            className="w-32 h-auto object-contain"
                        />

                        <motion.div
                            {...entrance(0.1)}
                            className="flex flex-col justify-center font-black"
                        >
                            <span className="text-2xl leading-[0.85] tracking-wide text-white">
                                OOH
                            </span>
                            <span className="text-2xl uppercase leading-none text-main">
                                Incites
                            </span>
                        </motion.div>
                    </motion.div>

                    <motion.div {...entrance(0.2)} className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-main" />
                        <span className="font-heading text-xs font-bold uppercase tracking-widest text-white/70">
                            Insights that Incite
                        </span>
                    </motion.div>

                    <div className="text-6xl font-medium leading-tight text-white">
                        <motion.p {...entrance(0.3)}>A clearer view.</motion.p>
                        <motion.p {...entrance(0.35)} className="text-main">A smarter plan.</motion.p>
                    </div>

                    <motion.p {...entrance(0.45)} className="max-w-sm text-sm text-white/80">
                        Bring your locations, audiences and insights together.
                        Your workspace for more informed out-of-home decisions
                        starts here.
                    </motion.p>
                </motion.div>
            </section>
            <motion.section {...entrance(0)} className="flex flex-col gap-4 items-center p-12 overflow-hidden">
                <Link to="/home" className="flex items-center gap-2 text-xs text-muted-foreground ml-auto">
                    <ArrowLeftIcon size={14} />
                    <span>Back to home</span>
                </Link>
                <div className="w-full max-w-sm h-full justify-center flex flex-col gap-4">
                    <motion.div
                        {...entrance(0.1)}
                        className="flex items-center gap-3 lg:hidden"
                    >
                        <img
                            src="scmi.png"
                            alt="SCMI Logo"
                            className="w-28 h-auto object-contain"
                        />

                        <motion.div className="flex flex-col font-black ">
                            <span className="text-2xl leading-[0.85] tracking-wide text-primary">OOH</span>
                            <span className="uppercase leading-none text-2xl text-main">Incites</span>
                        </motion.div>
                    </motion.div>
                    <div className="space-y-2">
                        <p className="text-3xl font-bold tracking-tight">
                            Welcome back.
                        </p>

                        <p className="text-sm leading-relaxed text-muted-foreground max-w-xs">
                            Sign in to explore insights and plan your next campaign.
                        </p>
                    </div>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        form.handleSubmit()
                    }} className="pt-4 space-y-6">
                        <FieldGroup>
                            <form.Field name="username" children={(field) => {
                                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                return <Field data-invalid={isInvalid}>
                                    <FieldLabel htmlFor={field.name}>Email Address</FieldLabel>
                                    <Input disabled={isPending} id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} aria-invalid={isInvalid} placeholder="name@companydomain.com" className="h-10" />
                                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                </Field>
                            }} />
                            <form.Field name="password" children={(field) => {
                                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                return <Field data-invalid={isInvalid}>
                                    <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                                    <InputGroup className="h-10">
                                        <InputGroupInput disabled={isPending} type={show ? "text" : "password"} id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} aria-invalid={isInvalid} placeholder="Enter your password" autoComplete="off" />
                                        <InputGroupAddon align="inline-end">
                                            <Button type="button" size="icon" variant="ghost" onClick={() => setShow(prev => !prev)}>
                                                {show ? <Eye /> : <EyeClosed />}
                                            </Button>
                                        </InputGroupAddon>
                                    </InputGroup>
                                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                </Field>
                            }} />
                            <form.Field name="rememberMe" children={(field) => {
                                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                                const isChecked = localStorage.getItem("remember_me") ? localStorage.getItem("remember_me") === "true" : field.state.value;
                                return <Field data-invalid={isInvalid}>
                                    <div className="flex items-center gap-2">
                                        <Checkbox id={field.name} name={field.name} checked={isChecked} disabled={isPending} onCheckedChange={(check) => {
                                            localStorage.setItem("remember_me", check ? "true" : "false");
                                            field.handleChange(!!check)
                                        }} />
                                        <FieldLabel htmlFor={field.name} className="leading-none">Remember me for 30 days</FieldLabel>
                                    </div>
                                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                </Field>
                            }} />
                        </FieldGroup>
                        <Button type="submit" size="lg" className="h-10 w-full" disabled={isPending}>
                            {isPending && <Loader2Icon className="animate-spin" />}
                            Login
                        </Button>
                    </form>
                    <div className="text-xs flex pt-8 gap-1 justify-center">
                        <span className="text-muted-foreground">New to SCMI OOH Incites?</span>
                        <Dialog open={open} onOpenChange={setOpen}>
                            <DialogTrigger className="flex items-center font-semibold text-main">
                                <p>Request access</p>
                                <ArrowUpRightIcon size={14} />
                            </DialogTrigger>
                            <DialogContent className="max-w-sm">
                                <DialogHeader>
                                    <DialogTitle>Account Registration</DialogTitle>
                                    <DialogDescription>Ask your company administrator for an invitation. If your company is new to the platform, contact the platform administrator to request a company workspace.</DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button className="w-full" type="button" disabled={isPending} onClick={() => setOpen(false)}>Got it</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </motion.section>
        </div>
    )
}

export default Login