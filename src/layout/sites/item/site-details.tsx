import Detail from "@/components/detail";
import Image from "@/components/image";
import ImageGallery from "@/components/image-gallery";
import Loader from "@/components/loader";
import ButtonLink from "@/components/ui/buttons/button-link";
import { useAreas } from "@/hooks/use-locations";
import { useType } from "@/hooks/use-misc";
import { useSiteFiles } from "@/hooks/use-uploads";
import type { Site } from "@/lib/schema/site.schema"
import { useMemo } from "react";

interface SiteDetailsProps {
  site?: Site;
}

function SiteDetails({ site }: SiteDetailsProps) {
  const { data: images = [], isLoading } = useSiteFiles(site?.site_id);
  const type = useType(site?.type ?? 0);
  const { data: areas } = useAreas();

  const area = useMemo(() => {
    if (!site || !areas) return undefined;

    return areas.find(a => a.code === site.site_code.substring(7, 10))!;

  }, [site, areas])
  return (
    <section className="grid gap-4 lg:grid-cols-2 lg:gap-4">
      <ImageGallery
        site_id={site?.site_id}
        className="relative aspect-video overflow-hidden rounded-xl border lg:aspect-auto"
      >
        <Image
          src={images[0]?.url}
          alt="Billboard location"
          isLoading={isLoading}
          containerClassName="absolute inset-0 aspect-auto"
          className="object-center transition-all duration-300 hover:scale-120 hover:translate-y-8"
        />
      </ImageGallery>
      <div className="bg-background rounded-xl border">
        <header className="p-4">
          <p className="font-semibold">Site Specifications</p>
        </header>
        {!site ?
          <>
            <main className="flex flex-col p-4 pt-0 gap-4">
              {Array(7).fill(0).map((_, index) => {
                return <Loader key={index} className="p-4 rounded-lg h-12" />
              })}
            </main>
          </> :
          <main className="flex flex-col p-4 pt-0">
            <Detail label="Billboard Type" value={type?.name} />
            <Detail label="Area" value={area?.area} />
            <Detail label="Address" value={site?.address} />
            <Detail label="Board Facing" value={`Facing ${site?.board_facing}`} />
            <Detail label="Billboard Traffic" value={site?.bound} />
            <Detail label="Size" value={site?.size} className="lowercase" />
            <Detail label="Street View" value={
              <ButtonLink variant="ghost" className="p-0 h-0" label="View" to={site?.ideal_view ?? ""} isExternal />
            } />

          </main>
        }
      </div>
    </section>
  )
}

export default SiteDetails