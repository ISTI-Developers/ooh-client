import { useMemo } from 'react'
import { ScrollFade } from './scroll-fade'
import { Button } from './ui/button'
import { useBehaviorOptions } from '@/hooks/use-behaviors'

interface AudienceCategoryPickerProps {
    onValueChange: (value?: string) => void;
    value?: string;
    hasAll?: boolean
}
function AudienceCategoryPicker({ value, onValueChange, hasAll = true }: AudienceCategoryPickerProps) {
    const { data: options = [] } = useBehaviorOptions();

    const categories = useMemo(() => {
        return [...new Set(options.map(option => option.category))];
    }, [options]);
    return (
        <ScrollFade>
            {hasAll &&
                <Button variant="outline"
                    onClick={() => onValueChange(undefined)}
                    data-active={value === undefined}
                    className="shrink-0 data-active:bg-primary data-active:text-white hover:bg-primary hover:text-white">All</Button>
            }
            {categories.map((category) => (
                <Button
                    key={category}
                    variant="outline"
                    onClick={() => onValueChange(category)}
                    data-active={value === category}
                    className="shrink-0 data-active:bg-primary data-active:text-white hover:bg-primary hover:text-white"
                >
                    {category}
                </Button>
            ))}
        </ScrollFade>
    )
}

export default AudienceCategoryPicker