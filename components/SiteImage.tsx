import Image, { type ImageProps } from "next/image";
import { SITE_IMAGE } from "@/lib/site-config";

type SiteImageProps = Omit<ImageProps, "src"> & {
  src?: string;
};

export function SiteImage({ src, alt, ...props }: SiteImageProps) {
  return <Image src={src ?? SITE_IMAGE} alt={alt} {...props} />;
}
