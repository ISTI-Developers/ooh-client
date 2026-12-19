import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/layout/home/navbar";
import Footer from "./home/footer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useRef } from "react";

export default function HomeLayout() {
    const { pathname } = useLocation();
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const viewport = scrollRef.current?.querySelector(
            "[data-radix-scroll-area-viewport]"
        );

        viewport?.scrollTo({
            top: 0,
            behavior: "instant",
        });
    }, [pathname]);

    return (
        <div className="flex h-dvh w-full min-w-0 flex-col overflow-hidden">
            <ScrollArea
                ref={scrollRef}
                className="min-h-0 min-w-0 w-full flex-1"
            >
                <Navbar />
                <main className="w-full min-w-0 max-w-full">
                    <Outlet />
                </main>
                <Footer />
            </ScrollArea>
        </div>
    );
}