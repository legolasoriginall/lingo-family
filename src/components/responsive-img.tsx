import { asset, BASE_PATH } from "@/lib/asset";

/**
 * Resized WebP <img> with srcset.
 *
 * Source photos in /images are 1 MB JPGs. Next to them are smaller WebP
 * files made by scripts (e.g. book-1-480.webp). The browser picks the
 * smallest file that fits the screen, so a phone does not download a
 * 1752px image for a 270px card. The original JPG stays as the fallback src.
 */
const COVER_WIDTHS = [320, 480, 720];
const PHOTO_WIDTHS = [480, 800, 1200];

type Props = {
  /** Image URL (with or without the base path), e.g. "/images/book-1.jpg" */
  src: string;
  alt: string;
  className?: string;
  /** CSS sizes hint, e.g. "(min-width: 1024px) 400px, 100vw" */
  sizes?: string;
  /** "cover" = book covers (320/480/720), "photo" = story and hero photos (480/800/1200) */
  variant?: "cover" | "photo";
  priority?: boolean;
  loading?: "lazy" | "eager";
};

export function ResponsiveImg({ src, alt, className, sizes = "100vw", variant = "photo", priority = false, loading }: Props) {
  // Callers pass either a bare path ("/images/x.jpg") or an asset() URL that
  // already has the base path. Resolve once so the base path is never doubled.
  const url = BASE_PATH && src.startsWith(`${BASE_PATH}/`) ? src : asset(src);
  const m = url.match(/^(.*)\.(jpe?g|png)$/i);
  if (!m) return <img src={url} alt={alt} className={className} loading={loading} />;
  const base = m[1];
  const widths = variant === "cover" ? COVER_WIDTHS : PHOTO_WIDTHS;
  const srcSet = widths.map((w) => `${base}-${w}.webp ${w}w`).join(", ");
  return (
    <img
      src={url}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      className={className}
      loading={loading ?? (priority ? "eager" : "lazy")}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
