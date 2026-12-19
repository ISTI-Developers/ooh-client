import { useTypes } from '@/hooks/use-misc';
import { createOptions } from '@/lib/utils';
import { Label } from '../ui/label';
import MultiCombobox from '../multi-combobox';

interface TypeSelectorProps {
    value?: number[]
    items?: number[];
    onChange: (value: number[]) => void;
}

function TypeSelector({
    value = [],
    onChange,
    items
}: TypeSelectorProps) {
    const { data = [] } = useTypes();

    const options = createOptions(data, "name", "type_id");
    const filteredOptions = options.filter(option => items ? items.some(item => item === option.value) : true)

    const selectedOptions = filteredOptions.filter((option) =>
        value.includes(option.value)
    )
    return (
        <div>
            <Label>Type</Label>
            <MultiCombobox value={selectedOptions} items={filteredOptions} onChange={(value) => onChange(value.map(val => val.value))} className="max-w-2xs" placeholder="Select type" />
        </div>
    )
}

export default TypeSelector