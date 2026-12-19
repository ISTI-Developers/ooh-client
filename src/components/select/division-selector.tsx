import { cn, createOptions } from "@/lib/utils"
import { useLocations } from "@/hooks/use-locations"
import MultiCombobox from "../multi-combobox"
import { Label } from "../ui/label"

export interface DivisionProps {
    division_id: number
    division_code: string
    division_name: string
}

interface DivisionSelectorProps {
    value?: string[]
    items?: string[];
    className?: string;
    onChange: (value: string[]) => void
}

function DivisionSelector({
    value = [],
    onChange,
    items,
    className
}: DivisionSelectorProps) {
    const { data = [] } = useLocations<DivisionProps>()

    const options = createOptions(
        data,
        "division_name",
        "division_name"
    )
    const filteredOptions = options.filter(option => items ? items.some(item => item === option.label) : true)

    const selectedOptions = filteredOptions.filter((option) =>
        value.includes(option.value)
    )


    return (
        <div>
            <Label>Region</Label>
            <MultiCombobox value={selectedOptions} items={filteredOptions} onChange={(value) => onChange(value.map(val => val.value))} className={cn("min-w-xs", className)} placeholder="Select region" />
        </div>
    )
}

export default DivisionSelector