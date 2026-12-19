export const entrance = (
  delay: number,
  direction: "up" | "right" = "up",
  reducedMotion: boolean = false
) => ({
  initial: {
    opacity: reducedMotion ? 1 : 0,
    x: !reducedMotion && direction === "right" ? 28 : 0,
    y: !reducedMotion && direction === "up" ? 14 : 0,
  },
  animate: { opacity: 1, x: 0, y: 0 },
  transition: {
    duration: reducedMotion ? 0 : 0.6,
    delay: reducedMotion ? 0 : delay,
    ease: "easeOut" as const,
  },
})
