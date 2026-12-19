import type { Site } from '@/lib/schema/site.schema'
import { AdvancedMarker, Pin } from '@vis.gl/react-google-maps'

interface MapViewItemProps {
    site: Site;
    handleMarkerClick: (site: Site) => void;
}
function MapViewItem({ site, handleMarkerClick }: MapViewItemProps) {
    return (
        <AdvancedMarker
            key={site.id}
            position={{
                lat: Number(site.latitude),
                lng: Number(site.longitude),
            }}
            title={site.site_code}
            onClick={() => handleMarkerClick(site)}
        >
            <Pin
                background="#f69836"
                borderColor="#fbfbfb"
                glyphColor="#1e477d"
            />
        </AdvancedMarker>
    )
}

export default MapViewItem