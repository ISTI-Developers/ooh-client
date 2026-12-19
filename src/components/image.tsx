import { cn } from "cn";
import { ImageOff } from "lucide-react";
import { useCallback, useState, type ComponentPropsWithoutRef } from "react";
import Loader from "./loader";

type ImageProps = ComponentPropsWithoutRef<"img"> & {
    containerClassName?: string;
    isLoading?: boolean;
};

function ImageContent({
    containerClassName,
    isLoading = false,
    src,
    srcSet,
    alt = "",
    className,
    loading = "lazy",
    decoding = "async",
    onLoad,
    onError,
    ...props
}: ImageProps) {
    const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
    const hasSource = Boolean(src || srcSet);
    const pending = isLoading || (hasSource && status === "loading");
    const showFallback = !pending && (!hasSource || status === "error");

    // Cached images may already be complete when React attaches the element.
    const handleRef = useCallback((image: HTMLImageElement | null) => {
        if (image?.complete && (image.getAttribute("src") || image.srcset)) {
            setStatus(image.naturalWidth > 0 ? "loaded" : "error");
        }
    }, []);

    return (
        <div aria-busy={pending} className={cn("relative isolate aspect-video overflow-hidden bg-muted", containerClassName)}>
            {pending && (
                <div role="status" aria-label="Loading image" className="absolute inset-0">
                    <Loader className="h-full w-full bg-transparent" />
                </div>
            )}
            {hasSource && (
                <img
                    {...props}
                    ref={handleRef}
                    src={src || undefined}
                    srcSet={srcSet}
                    alt={alt}
                    loading={loading}
                    decoding={decoding}
                    onLoad={event => {
                        setStatus("loaded");
                        onLoad?.(event);
                    }}
                    onError={event => {
                        setStatus("error");
                        onError?.(event);
                    }}
                    hidden={showFallback}
                    className={cn(
                        "h-full w-full object-cover transition-opacity duration-200 motion-reduce:transition-none",
                        className,
                        pending || status !== "loaded" ? "opacity-0" : "opacity-100",
                        showFallback && "hidden"
                    )}
                />
            )}
            {showFallback && (
                <div
                    role="img"
                    aria-label={alt ? `${alt} (image unavailable)` : "Image unavailable"}
                    className="absolute inset-0 flex items-center justify-center text-muted-foreground"
                >
                    <ImageOff size={40} aria-hidden="true" />
                </div>
            )}
        </div>
    );
}

function Image(props: ImageProps) {
    // Reset loading state when the source or responsive source selection changes.
    return <ImageContent key={JSON.stringify([props.src, props.srcSet, props.sizes])} {...props} />;
}

export default Image;
