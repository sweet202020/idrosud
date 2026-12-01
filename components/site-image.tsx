import Image from "next/image";
import { storePhoto, type SitePhoto } from "@/content/media";

export function SiteImage({
  photo = storePhoto,
  ratio = "landscape",
  sizes = "(max-width: 700px) 92vw, (max-width: 1000px) 45vw, 30vw",
  eager = false,
  contain = photo.fit === "contain",
}: {
  photo?: SitePhoto;
  label: string;
  ratio?: "landscape" | "portrait" | "wide";
  sizes?: string;
  eager?: boolean;
  contain?: boolean;
}) {
  return (
    <div className={`media media--${ratio} photo-media${contain ? " photo-media--contain" : ""}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        style={photo.position ? { objectPosition: photo.position } : undefined}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className={`site-photo${photo.focus === "upper" ? " site-photo--upper" : ""}`}
      />
      {photo.caption && <span className="photo-caption">{photo.caption}</span>}
    </div>
  );
}
