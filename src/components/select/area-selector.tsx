import { createOptions } from '@/lib/utils';
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '../ui/combobox'
import { useLocations } from '@/hooks/use-locations'

export interface AreaProps {
    area_id: number;
    code: string;
    area: string;
}
interface AreaSelectorProps {
    city_id?: number | null;
    onChange: (value: number | null) => void;
}

function AreaSelector({ city_id, onChange }: AreaSelectorProps) {
    const { data = [] } = useLocations<AreaProps>(undefined, city_id!);

    const options = createOptions(data, "area", "area_id");

    return (
        <Combobox
            key={city_id}
            disabled={!city_id}
            items={options}
            autoHighlight
            itemToStringValue={(item: (typeof options)[number]) => item.label}
            onValueChange={(item) => onChange(item?.value ?? null)}
        >
            <ComboboxInput
                className="rounded-lg"
                placeholder="Select area"
            />

            <ComboboxContent>
                <ComboboxEmpty>Area not found.</ComboboxEmpty>

                <ComboboxList>
                    {(item) => (
                        <ComboboxItem
                            key={item.value}
                            value={item}
                        >
                            {item.label}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    );
}

export default AreaSelector