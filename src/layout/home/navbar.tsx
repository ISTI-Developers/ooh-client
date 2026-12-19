import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { LogOutIcon, MenuIcon } from "lucide-react";
import ButtonLink from "@/components/ui/buttons/button-link";
import { useAuth } from "@/providers/auth";
import { logout } from "@/lib/functions/auth";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const links = [
    { label: "Home", to: "/home", requiresAuthentication: false },
    { label: "Campaign Planning", to: "/planning", requiresAuthentication: true },
    { label: "Explore Sites", to: "/sites", requiresAuthentication: true },
];

function Navbar() {
    const { isAuthenticated, setUser, user } = useAuth();
    const [open, setOpen] = useState(false);

    const handleLogout = async () => {
        setUser(undefined);
        await logout();
    }
    return (
        <header className="bg-muted">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex container flex-wrap justify-between items-center gap-4 p-4 xl:px-0 sm:flex-nowrap"
            >
                <Link to="/home" aria-label="SCMI Home" className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring flex flex-col font-black">
                    <span className="text-xl leading-none tracking-wide text-primary">OOH</span>
                    <span className="uppercase leading-none text-xs text-main">Incites</span>
                </Link>
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button size="icon-lg" variant="ghost" className="text-xs text-primary font-bold lg:hidden">
                            <MenuIcon />
                        </Button>
                    </SheetTrigger>
                    <SheetContent className="lg:hidden" aria-describedby={undefined}>
                        <SheetHeader>
                            <Link to="/home" aria-label="SCMI Home" className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring flex flex-col font-black">
                                <span className="text-xl leading-none tracking-wide text-primary">OOH</span>
                                <span className="uppercase leading-none text-xs text-main">Incites</span>
                            </Link>
                        </SheetHeader>
                        <main className="flex flex-col gap-4 px-6">
                            {links.map(({ label, to, requiresAuthentication }) => (
                                <NavLink
                                    key={label}
                                    to={to}
                                    onClick={() => setOpen(false)}
                                    aria-disabled={requiresAuthentication && !isAuthenticated}
                                    className={({ isActive }) =>
                                        cn(`rounded-md py-2 text-lg text-end font-medium transition-all hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring`,
                                            isActive ? "text-primary font-semibold underline underline-offset-4" : "text-muted-foreground",
                                            "aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-disabled:cursor-pointer"
                                        )
                                    }
                                >
                                    {label}
                                </NavLink>
                            ))}

                        </main>
                        <SheetFooter>
                            <div className="gap-2 grid sm:grid-cols-2">
                                {isAuthenticated ?
                                    <>
                                        {user?.admin &&
                                            <ButtonLink to={`${import.meta.env.VITE_ADMIN}/v2`} label="Admin Console" isExternal />
                                        }
                                        <Button size="lg" variant="outline" onClick={handleLogout} className="text-xs text-destructive font-bold">
                                            Logout
                                            <LogOutIcon />
                                        </Button>
                                    </>
                                    :
                                    <ButtonLink to="/login" label="Get started" />
                                }
                            </div>
                        </SheetFooter>
                    </SheetContent>
                </Sheet>

                <div className={cn("items-center gap-6 hidden lg:flex", isAuthenticated ? "pl-40" : "pl-30")}>
                    {links.map(({ label, to, requiresAuthentication }) => (
                        <Tooltip key={to}>
                            <TooltipTrigger>
                                <NavLink
                                    to={to}
                                    aria-disabled={requiresAuthentication && !isAuthenticated}
                                    className={({ isActive }) =>
                                        cn(`rounded-md py-2 text-sm font-medium transition-all hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring`,
                                            isActive ? "text-primary font-semibold underline underline-offset-4" : "text-muted-foreground",
                                            "aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-disabled:cursor-pointer"
                                        )
                                    }
                                >
                                    {label}
                                </NavLink>
                            </TooltipTrigger>
                            {requiresAuthentication && !isAuthenticated && <TooltipContent>Please login to visit this page</TooltipContent>}
                        </Tooltip>
                    ))}
                </div>

                <div className="hidden lg:flex gap-2">
                    {isAuthenticated ?
                        <>
                            {user?.admin &&
                                <ButtonLink to={`${import.meta.env.VITE_ADMIN}/v2`} label="Admin Console" isExternal />
                            }
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button size="icon-lg" variant="outline" onClick={handleLogout} className="text-xs text-destructive font-bold">
                                        <LogOutIcon />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>Logout</TooltipContent>
                            </Tooltip>
                        </>
                        :
                        <ButtonLink to="/login" label="Get started" />
                    }
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
