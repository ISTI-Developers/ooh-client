import AudienceCategoryPicker from "@/components/audience-category-picker";
import Search from "@/components/input-search";
import Loader from "@/components/loader";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useBehaviorOptions } from "@/hooks/use-behaviors"
import { type Behavior } from "@/lib/types/behaviors";
import { capitalize, cn } from "@/lib/utils";
import { PlusIcon } from "lucide-react";
import { RadioGroup, Switch } from "radix-ui";
import { useMemo, useState } from "react";

export type AudienceSelection = {
  category: string;
  question: string;
  type: Behavior["type"];
  keys: string[];
  operator: "OR" | "AND";
};

type AudienceOptionsProps = {
  value?: AudienceSelection[];
  defaultValue?: AudienceSelection[];
  onValueChange?: (value: AudienceSelection[]) => void;
  onRemove: (question: string) => void;
};

function AudienceOptions({ value, defaultValue = [], onValueChange, onRemove }: AudienceOptionsProps) {
  const { data: options = [], isLoading } = useBehaviorOptions();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>()
  const [query, setQuery] = useState("");
  const [audienceOption, setAudienceOption] = useState<Behavior[] | undefined>()
  const [internalValue, setInternalValue] = useState<AudienceSelection[]>(defaultValue);
  const selections = value ?? internalValue;
  const [operators, setOperators] = useState<Record<string, "OR" | "AND">>({});
  const activeGroup = audienceOption?.[0];
  const groupId = activeGroup ? JSON.stringify([activeGroup.category, activeGroup.question]) : "";
  const activeSelection = selections.find(selection =>
    selection.category === activeGroup?.category && selection.question === activeGroup?.question
  );
  const selected = activeSelection?.keys ?? [];
  const operator = activeSelection?.operator ?? operators[groupId] ?? "OR";

  function updateSelection(keys: string[], nextOperator = operator) {
    if (!activeGroup) return;

    const remaining = selections.filter(selection =>
      selection.category !== activeGroup.category || selection.question !== activeGroup.question
    );
    const nextValue: AudienceSelection[] = keys.length ? [...remaining, {
      category: activeGroup.category,
      question: activeGroup.question,
      type: activeGroup.type,
      keys,
      operator: activeGroup.type === "MC" ? nextOperator : "OR",
    }] : remaining;

    if (value === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue);
  }

  const filters = useMemo(() => {
    const search = query.trim().toLowerCase();
    console.log(options)
    const groups = options
      .filter(option => !selectedCategory || option.category === selectedCategory)
      .reduce((acc, option) => {
        const question = JSON.stringify([option.category, option.question]);

        if (!acc[question]) {
          acc[question] = [];
        }

        acc[question].push(option);

        return acc;
      }, {} as Record<string, typeof options>);

    return Object.entries(groups).filter(([, choices]) =>
      !search || choices.some(option =>
        option.question.replace(/_/g, " ").toLowerCase().includes(search) ||
        option.key.toLowerCase().includes(search)
      )
    );
  }, [options, selectedCategory, query]);

  return (
    <>
      <Accordion
        className="bg-card"
        type="single"
        collapsible
        defaultValue="filters"
      >
        <AccordionItem value="filters">
          <AccordionTrigger>
            <div className="font-heading text-sm">
              <div className="flex items-center gap-2">
                <p className="font-semibold">Audience Filters</p>
                <Badge>{selections.reduce((count, selection) => count + selection.keys.length, 0)} selected</Badge>
              </div>
              <p className="text-xs text-muted-foreground leading-loose">
                Choose from available filters below
              </p>
            </div>
          </AccordionTrigger>

          <AccordionContent className="min-w-0 h-full flex flex-col gap-4">
            {isLoading ?
              <>
                <Loader className="w-full h-8 rounded-xl"></Loader>
              </> :
              <AudienceCategoryPicker value={selectedCategory} onValueChange={setSelectedCategory} />
            }
            <ScrollArea className="h-75">
              <Search className="max-w-full bg-muted border-input sticky top-0" value={query} setValue={setQuery} />
              <div className="flex flex-col divide-y pt-2 gap-2">
                {filters.map(([filter, option]) => {
                  const hasAdded = value?.some(val => option.some(opt => opt.question === val.question))
                  return <div role="button" className={cn("p-4 transition-all hover:bg-muted flex justify-between items-center", hasAdded ? "bg-main/30 hover:bg-main/70 rounded-xl text-primary border border-primary" : "")} onClick={() => setAudienceOption(option)} key={filter}>
                    <div>
                      <p className="font-heading uppercase text-xs font-semibold text-muted-foreground mb-0!">{capitalize(option[0].question, "_")}</p>
                      <p className="text-sm truncate font-semibold max-w-sm lg:max-w-3xs">{option.slice(0, 3).map(val => val.key).join(", ")}</p>
                    </div>
                    <PlusIcon size={14} strokeWidth={3} className="text-muted-foreground" />
                  </div>
                })}
              </div>
            </ScrollArea>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Dialog open={!!audienceOption} onOpenChange={(open) => {
        if (!open) {
          setAudienceOption(undefined)
        }
      }}>
        {audienceOption && activeGroup &&
          <DialogContent className="sm:min-w-lg">
            <DialogHeader>
              <DialogTitle className="max-w-xs">{capitalize(audienceOption[0].question, "_")}</DialogTitle>
              <DialogDescription>Please choose from the available options.</DialogDescription>
            </DialogHeader>
            {activeGroup.type === "YN" ? (
              <RadioGroup.Root
                aria-label={capitalize(activeGroup.question, "_")}
                value={selected[0] ?? ""}
                onValueChange={choice => updateSelection([choice])}
                className="flex flex-wrap gap-4"
              >
                {audienceOption.map(option => (
                  <FieldLabel key={option.key} className="w-fit! hover:bg-main/40! has-data-[state=checked]:bg-main/40 has-data-[state=checked]:border-primary active:translate-y-px">
                    <Field orientation="horizontal" className="p-2! px-3!">
                      <RadioGroup.Item value={option.key} aria-label={option.key} className="flex size-4 shrink-0 items-center justify-center rounded-full border border-input data-[state=checked]:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <RadioGroup.Indicator className="size-2 rounded-full bg-primary" />
                      </RadioGroup.Item>
                      <FieldContent>{option.key}</FieldContent>
                    </Field>
                  </FieldLabel>
                ))}
              </RadioGroup.Root>
            ) : activeGroup.type === "MC" ? (
              <main className="flex flex-wrap gap-4">
                {audienceOption.map(option => (
                  <FieldLabel key={option.key} className="w-fit! hover:bg-main/40! has-data-[state=checked]:bg-main/40 has-data-[state=checked]:border-primary active:translate-y-px">
                    <Field orientation="horizontal" className="p-2! px-3!">
                      <Checkbox
                        aria-label={option.key}
                        checked={selected.includes(option.key)}
                        onCheckedChange={checked => updateSelection(checked === true
                          ? [...new Set([...selected, option.key])]
                          : selected.filter(key => key !== option.key))}
                      />
                      <FieldContent>{option.key}</FieldContent>
                    </Field>
                  </FieldLabel>
                ))}
              </main>
            ) : null}
            <DialogFooter className="sm:justify-between">
              {activeGroup.type === "MC" && (
                <label className="flex items-center gap-3 text-sm">
                  <span>Match choices: {operator}</span>
                  <Switch.Root
                    checked={operator === "AND"}
                    onCheckedChange={checked => {
                      const nextOperator = checked ? "AND" : "OR";
                      setOperators(current => ({ ...current, [groupId]: nextOperator }));
                      updateSelection(selected, nextOperator);
                    }}
                    aria-label="Use AND instead of OR to match selected choices"
                    className="inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-input transition-colors data-[state=checked]:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Switch.Thumb className="block size-4 translate-x-0.5 rounded-full bg-background shadow transition-transform data-[state=checked]:translate-x-4.5" />
                  </Switch.Root>
                </label>
              )}
              {value?.some(val => activeGroup.question === val.question) &&
                <Button type="reset" variant="destructive" onClick={() => onRemove(activeGroup.question)}>Clear Selection</Button>
              }
            </DialogFooter>
          </DialogContent>
        }
      </Dialog>
    </>
  );
}

export default AudienceOptions
