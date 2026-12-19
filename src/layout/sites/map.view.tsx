import { useSiteLandmarks } from "@/hooks/use-misc";
import type { Site } from "@/lib/schema/site.schema";
import type { Landmark } from "@/lib/types/misc";
import {
    AdvancedMarker,
    InfoWindow,
    Map,
    Pin,
    type MapEvent,
} from "@vis.gl/react-google-maps";
import { useState } from "react";
import LandmarkMarker from "./landmark-item.view";
import MapSiteItem from "./map-site.view";
import SmallListView from "./small-list.view";
import { Badge } from "@/components/ui/badge";
import { capitalize } from "@/lib/utils";

export interface Coordinate {
    lat: number;
    lng: number;
}

interface MapViewProps {
    sites: Site[];
}

const DEFAULT_CENTER: Coordinate = {
    lat: 12.8797,
    lng: 121.7740,
};

function MapView({ sites }: MapViewProps) {
    const [visibleSites, setVisibleSites] = useState<Site[]>([]);
    const [zoom, setZoom] = useState(6);
    const [center, setCenter] = useState(DEFAULT_CENTER)
    const [selectedSite, setSelectedSite] = useState<Site | null>(null);
    const [selectedLandmark, setSelectedLandmark] =
        useState<Landmark | null>(null);

    const { data: landmarks = [] } = useSiteLandmarks(visibleSites.map(site => site.site_code), 300, visibleSites.length > 0 && zoom > 16)

    const handleMarkerClick = (site: Site) => {
        console.log(site);
        setSelectedSite(site);
        setZoom(17)
        console.log(site)
        setCenter({ lat: Number(site.latitude), lng: Number(site.longitude) })
    };

    const handleIdle = (event: MapEvent<unknown>) => {
        const bounds = event.map.getBounds();

        if (!bounds) return;

        const visible = sites.filter((site) => {
            const lat = Number(site.latitude);
            const lng = Number(site.longitude);

            if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
                return false;
            }

            return bounds.contains({
                lat,
                lng,
            });
        });

        setVisibleSites(visible);
    };

    return (
        <div className="grid min-w-0 gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
            <section className="flex overflow-x-auto min-w-0 lg:flex-col gap-2 row-[2/3] lg:row-auto lg:max-h-[65vh] overflow-y-auto scrollbar-none">
                {sites.map((site) => (
                    <SmallListView
                        key={site.id}
                        site={site}
                        setSite={handleMarkerClick}
                        isSelected={site.id === selectedSite?.id}
                    />
                ))}
            </section>

            <section className="min-w-0 min-h-130">
                <div className="relative isolate h-full overflow-hidden rounded-lg border">
                    <Map
                        mapId={import.meta.env.VITE_GOOGLE_MAPS_MAP_ID}
                        style={{
                            width: "100%",
                            height: "100%",
                        }}
                        center={center}
                        zoom={zoom}
                        onZoomChanged={(event) => setZoom(event.detail.zoom)}
                        onBoundsChanged={(event) => {
                            setCenter(event.detail.center)
                        }}
                        onIdle={handleIdle}
                        mapTypeControl={false}
                        fullscreenControl={false}
                        streetViewControl={false}
                    >
                        {sites.map((site) => (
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
                                    background="#1e477d"
                                    borderColor="#1e477d"
                                    glyphColor="#f69836"
                                />
                            </AdvancedMarker>
                        ))}

                        {zoom > 16 && landmarks.map((landmark) => (
                            <LandmarkMarker
                                key={landmark.landmark_id}
                                landmark={landmark}
                                onClick={setSelectedLandmark}
                            />
                        ))}



                        {selectedSite && (
                            <InfoWindow
                                position={{
                                    lat: Number(selectedSite.latitude),
                                    lng: Number(selectedSite.longitude),
                                }}
                                onCloseClick={() => setSelectedSite(null)}
                                className="pl-1.5"
                                headerContent={<div className="font-semibold tracking-wide font-heading">{selectedSite.site_code}</div>}
                            >
                                <MapSiteItem site={selectedSite} />
                            </InfoWindow>
                        )}

                        {selectedLandmark && (
                            <InfoWindow
                                position={{
                                    lat: Number(selectedLandmark.latitude),
                                    lng: Number(selectedLandmark.longitude),
                                }}
                                onCloseClick={() => setSelectedLandmark(null)}
                                headerContent={<div className="font-semibold tracking-wide font-heading">{selectedLandmark.name}</div>}
                            >
                                <div className="flex flex-wrap gap-2 max-w-2xs">
                                    {selectedLandmark.categories.map(category => <Badge key={category} className="pt-1">{capitalize(category, "_")}</Badge>)}
                                </div>
                            </InfoWindow>
                        )}
                    </Map>
                </div>
            </section>

        </div>

    );
}

export default MapView;