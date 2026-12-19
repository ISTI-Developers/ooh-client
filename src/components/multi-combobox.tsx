import React from "react";
import { Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent, ComboboxEmpty, ComboboxItem, ComboboxList, ComboboxValue, useComboboxAnchor } from "./ui/combobox"
import { cn } from "cn";

interface Item {
    label: string;
    value: string | number;
}


interface MultiComboboxProps<TData extends Item> {
    value: TData[];
    items: TData[];
    onChange: (items: TData[]) => void;
    placeholder?: string;
    emptyPlaceholder?: string;
    className?: string;
}

function MultiCombobox<TData extends Item>({ value, items, onChange, placeholder = "Select record", emptyPlaceholder = 'No items found', className }: MultiComboboxProps<TData>) {
    const anchor = useComboboxAnchor();
    return (
        <Combobox items={items} value={value} multiple itemToStringValue={(item: (typeof items)[number]) => item.label} onValueChange={onChange} autoHighlight>
            <ComboboxChips ref={anchor} className={cn("w-full max-w-sm rounded-lg", className)}>
                <ComboboxValue>
                    {(values: TData[]) => (
                        <React.Fragment>
                            {values.slice(0, 1).map((value) => (
                                <ComboboxChip key={value.label} className="capitalize">{value.label}</ComboboxChip>
                            ))}
                            {values.length > 1 && (
                                <ComboboxChip>
                                    {values.length - 1} more
                                </ComboboxChip>
                            )}
                            <ComboboxChipsInput placeholder={placeholder} />
                        </React.Fragment>
                    )}
                </ComboboxValue>
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>
                <ComboboxEmpty>{emptyPlaceholder}</ComboboxEmpty>
                <ComboboxList>
                    {(item) => (
                        <ComboboxItem
                            key={item.value}
                            value={item}
                            className="whitespace-nowrap capitalize"
                        >
                            {item.label}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    )
}

export default MultiCombobox