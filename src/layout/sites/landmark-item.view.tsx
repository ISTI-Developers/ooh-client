import { AdvancedMarker } from "@vis.gl/react-google-maps";
import { getPrimaryLandmarkCategory } from "@/lib/landmark-category-map";
import type { Landmark } from "@/lib/types/misc";

interface LandmarkMarkerProps {
    landmark: Landmark;
    onClick?: (landmark: Landmark) => void;
}

function LandmarkMarker({
    landmark,
    onClick,
}: LandmarkMarkerProps) {
    const category = getPrimaryLandmarkCategory(
        landmark.categories
    );

    if (!category || !category.showOnMap) {
        return null;
    }

    const Icon = category.icon;

    return (
        <AdvancedMarker
            position={{
                lat: Number(landmark.latitude),
                lng: Number(landmark.longitude),
            }}
            title={landmark.name}
            onClick={() => onClick?.(landmark)}
        >
            <button
                type="button"
                className="flex size-8 items-center justify-center rounded-full border bg-primary/75 shadow-md transition-transform hover:scale-110"
            >
                <Icon className="size-4 text-white" />
            </button>
        </AdvancedMarker>
    );
}

export default LandmarkMarker;