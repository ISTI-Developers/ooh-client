import type { ReactNode } from "react";
import Loader from "@/components/loader";
import { cn } from "cn";

interface LoadingLayoutProps<T> {
    data: T | null | undefined;
    isLoading?: boolean;
    isFetching?: boolean;
    className?: string;
    children: ReactNode | ((data: NonNullable<T>) => ReactNode);
}

function LoadingLayout<T>({
    data,
    isLoading = false,
    isFetching = false,
    className,
    children,
}: LoadingLayoutProps<T>) {
    if (isLoading || isFetching || data == null) {
        return (
            <div role="status" aria-label="Loading" aria-busy="true">
                <Loader className={cn("h-32 w-full rounded-lg bg-zinc-200", className)} />
            </div>
        );
    }

    return <>{typeof children === "function" ? children(data) : children}</>;
}

export default LoadingLayout;
