/* eslint-disable react-hooks/exhaustive-deps */
import { useSiteFiles } from '@/hooks/use-uploads';
import { cn } from 'cn';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Image from './image';

interface ImageGalleryProps {
    site_id?: number;
    children: ReactNode;
    className?: string
}
function ImageGallery({ site_id, children, className }: ImageGalleryProps) {
    const { data: files = [], isLoading, isError } = useSiteFiles(site_id)
    const images = files.filter((file) => file.content_type?.startsWith('image/'));
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const selectedImage = images.find((image) => image.upload_id === selectedId) ?? images[0];
    const [open, setOpen] = useState(false);
    const closeRef = useRef<HTMLButtonElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    useEffect(() => {
        if (!open) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
            triggerRef.current?.focus();
        };
    }, [open]);
    return (
        <div className="grid min-h-0 min-w-0">
            <div ref={triggerRef} role='button' tabIndex={0} aria-label='Open image gallery' onClick={() => {
                if (files.length === 0) return;

                setOpen(true)
            }} onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setOpen(true);
                }
            }} className={cn('min-h-0 cursor-pointer', className)}>
                {children}
            </div>
            <AnimatePresence>
                {open && (
                    <motion.div
                        key='gallery-overlay'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
                        onClick={() => setOpen(false)}
                        className='fixed inset-0 z-50 flex h-dvh w-dvw items-center justify-center bg-black/80 p-4 backdrop-blur-xl pointer-events-auto sm:p-8'
                    >
                        <motion.div
                            role='dialog'
                            aria-label='Image gallery'
                            className='relative flex h-full max-h-225 w-full max-w-6xl flex-col gap-4 text-white'
                            onClick={(event) => event.stopPropagation()}
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: reduceMotion ? 1 : 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.98 }}
                            transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <header className='flex shrink-0 items-center justify-between gap-4'>
                                <p className='truncate text-sm font-medium'>
                                    {selectedImage?.original_filename || 'Site images'}
                                </p>
                                <button ref={closeRef} type='button' aria-label='Close image gallery' onClick={() => setOpen(false)} className='rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white'>
                                    <X size={20} />
                                </button>
                            </header>

                            <div className='flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-black/40'>
                                {isLoading ? <p className='text-sm text-white/70' role='status'>Loading images…</p>
                                    : isError ? <p className='text-sm text-white/70' role='alert'>Unable to load images.</p>
                                        : selectedImage && (
                                            <AnimatePresence mode='wait' initial={false}>
                                                <motion.div
                                                    key={selectedImage.upload_id}
                                                    initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: reduceMotion ? 0 : 0.15 }}
                                                    className="h-full w-full"
                                                >
                                                    <Image
                                                        src={selectedImage.url || selectedImage.thumbnail}
                                                        alt={selectedImage.original_filename}
                                                        loading="eager"
                                                        containerClassName="h-full w-full aspect-auto bg-transparent"
                                                        className="object-contain"
                                                    />
                                                </motion.div>
                                            </AnimatePresence>
                                        )}
                            </div>
                            {images.length > 0 && (
                                <div aria-label='Choose an image' className='flex shrink-0 gap-3 overflow-x-auto p-1 pb-2'>
                                    {images.map((image, index) => (
                                        <button
                                            key={image.upload_id}
                                            type='button'
                                            aria-label={`View image ${index + 1}: ${image.original_filename}`}
                                            aria-pressed={selectedImage?.upload_id === image.upload_id}
                                            onClick={() => setSelectedId(image.upload_id)}
                                            className={cn('h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-20 sm:w-28', selectedImage?.upload_id === image.upload_id ? 'ring-white opacity-100' : 'ring-transparent opacity-50 hover:opacity-100')}
                                        >
                                            <Image src={image.thumbnail || image.url} alt='' loading='lazy' containerClassName='h-full w-full object-cover' />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default ImageGallery
