import { useCompanies } from '@/hooks/use-companies';
import { createOptions } from '@/lib/utils';
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '../ui/combobox';

interface CompanySelectorProps {
    defaultValue?: string;
    onChange: (value?: string) => void;
}

function CompanySelector({ defaultValue, onChange }: CompanySelectorProps) {
    const { data = [] } = useCompanies();
    const options = createOptions(data, "name", "company_id");

    return (
        <Combobox defaultValue={options.find(opt => opt.value === defaultValue)} items={options} autoHighlight itemToStringValue={(item: (typeof options)[number]) => item.label} onValueChange={(item) => onChange(item?.value)}>
            <ComboboxInput
                className="rounded-lg"
                placeholder="Select company"
            />

            <ComboboxContent>
                <ComboboxEmpty>Company not found.</ComboboxEmpty>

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
    )
}

export default CompanySelector