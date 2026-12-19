import { createOptions } from '@/lib/utils';
import { useCities } from '@/hooks/use-locations'
import { Label } from '../ui/label';
import MultiCombobox from '../multi-combobox';

export interface CityProps {
    city_id: number,
    city_code: string,
    city_name: string
}
interface CitySelectorProps {
    division_id?: number | null;
    items?: string[];
    value?: string[]
    onChange: (value: string[]) => void;
}

function CitySelector({ items, onChange, value = [] }: CitySelectorProps) {
    const { data = [] } = useCities();

    const options = createOptions(data, "city_name", "city_code");

    const filteredOptions = options.filter(option => items ? items.some(item => item.toUpperCase() === option.value.toUpperCase()) : true)

    const selectedOptions = filteredOptions.filter((option) =>
        value.includes(option.value)
    )
    return (
        <div>
            <Label>City</Label>
            <MultiCombobox value={selectedOptions} items={filteredOptions} onChange={(value) => onChange(value.map(val => val.value))} placeholder="Select city" />
        </div>
    );
}

export default CitySelector