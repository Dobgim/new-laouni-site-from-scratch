import Image from "next/image";
import { images, type ImageKey, type SiteImage } from "@/config/images";

/** next/image wrapper that takes a key from config/images.ts */
export function Img({
  name,
  image,
  className = "object-cover",
  sizes = "100vw",
  priority = false,
  alt,
}: {
  name?: ImageKey;
  image?: SiteImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
  alt?: string;
}) {
  const img = image ?? images[name!];
  return <Image src={img.src} alt={alt ?? img.alt} fill sizes={sizes} priority={priority} className={className} />;
}
