import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { capitalize } from "@/lib/utils"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { XIcon } from "lucide-react"
import { type AudienceSelection } from "./audience-options"

type WishlistProps = {
  selections: AudienceSelection[];
  onClear: () => void;
  onRemove: (category: string, question: string, key?: string) => void;
  onRemoveCategory: (category: string) => void;
};

function Wishlist({ selections, onRemove, onClear, onRemoveCategory }: WishlistProps) {
  const reducedMotion = useReducedMotion();
  const transition = { duration: reducedMotion ? 0 : 0.2 };
  const animation = {
    initial: { opacity: 0, height: 0 },
    animate: { opacity: 1, height: "auto" },
    exit: { opacity: 0, height: 0 },
    transition,
  };
  const categories = new Map<string, AudienceSelection[]>();
  let selectedCount = 0;
  for (const selection of selections) {
    if (!selection.keys.length) continue;
    const questions = categories.get(selection.category) ?? [];
    questions.push(selection);
    categories.set(selection.category, questions);
    selectedCount += selection.keys.length;
  }

  return (
    <Accordion className="bg-card" type="single" defaultValue="wishlist">
      <AccordionItem value="wishlist">
        <div className="flex items-center gap-2 pr-4 justify-between">
          <AccordionTrigger hasIcon={false}>
            <div className="font-heading text-sm">
              <p className="font-semibold">Wishlist</p>
              <p className="text-xs text-muted-foreground leading-loose">Your selected audience filters</p>
            </div>
          </AccordionTrigger>
          {selectedCount > 0 && <Button type="button" onClick={onClear} variant="destructive">Clear Wishlist</Button>}
        </div>
        <AccordionContent className="min-w-0 h-auto">
          <motion.div layout={!reducedMotion} transition={transition}>
            <AnimatePresence initial={false}>
              {selectedCount === 0 && (
                <motion.p key="empty" {...animation} className="overflow-hidden py-4 text-sm text-muted-foreground">
                  Choose audience options above to add them to your wishlist.
                </motion.p>
              )}
              {[...categories].map(([category, questions]) => (
                <motion.section key={category} {...animation} className="overflow-hidden">
                  <div className="space-y-3 pb-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-sm font-semibold">{capitalize(category, "_")}</h3>
                      <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${capitalize(category, "_")} category`} onClick={() => onRemoveCategory(category)}>
                        <XIcon className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                    <div className="divide-y rounded-2xl border">
                      <AnimatePresence initial={false}>
                        {questions.map(selection => (
                          <motion.div key={selection.question} {...animation} className="overflow-hidden">
                            <div className="space-y-2 p-4">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-heading text-xs font-semibold uppercase text-muted-foreground">{capitalize(selection.question, "_")}</h4>
                                <div className="flex shrink-0 items-center gap-2">
                                  {selection.keys.length > 1 && <Badge variant="outline">{selection.operator}</Badge>}
                                  <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${capitalize(selection.question, "_")} selection`} onClick={() => onRemove(category, selection.question)}>
                                    <XIcon className="size-4" aria-hidden="true" />
                                  </Button>
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                <AnimatePresence initial={false}>
                                  {selection.keys.map(key => (
                                    <motion.div key={key} layout={!reducedMotion} initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.85 }} transition={transition} className="flex min-w-0">
                                      <Badge variant="secondary" className="h-auto min-h-5 whitespace-normal wrap-break-word">
                                        {key}
                                        <button type="button" aria-label={`Remove ${key} from ${capitalize(selection.question, "_")}`} className="inline-flex size-4 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => onRemove(category, selection.question, key)}>
                                          <XIcon className="size-3" aria-hidden="true" />
                                        </button>
                                      </Badge>
                                    </motion.div>
                                  ))}
                                </AnimatePresence>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.section>
              ))}
            </AnimatePresence>
          </motion.div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export default Wishlist
