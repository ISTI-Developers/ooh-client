import { Label } from "../ui/label";
import MultiCombobox from "../multi-combobox";
import { LANDMARK_GROUPS } from "@/lib/landmark-category-map";

interface LandmarksSelectorProps {
    value: string[];
    onChange: (value: string[]) => void;
}

function LandmarksSelector({
    value,
    onChange
}: LandmarksSelectorProps) {

    const options = Object.entries(LANDMARK_GROUPS)
        .filter(([, config]) => config.filterable)
        .map(([value, config]) => ({
            value,
            label: config.label,
            icon: config.icon,
        }));

    const selectedOptions = options.filter((option) =>
        value.includes(option.value)
    );

    return (
        <div>
            <Label>Landmark</Label>

            <MultiCombobox
                value={selectedOptions}
                items={options}
                onChange={(selected) =>
                    onChange(selected.map((item) => item.value))
                }
                className="max-w-sm"
                placeholder="Select landmark"
            />
        </div>
    );
}

export default LandmarksSelector;