import { assetPath } from "../lib/site";

const portraitWidths = [256, 360, 496, 720];
const portraitPath = (width: number) => assetPath(`/misagh-khateri-${width}.webp`);
const transparentPixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export const portraitAlt = "Portrait of Misagh Khateri";
const portraitSrcSet = portraitWidths
  .map((width) => `${portraitPath(width)} ${width}w`)
  .join(", ");
const portraitSizes = "(min-width: 428px) 246px, calc(64.7vw - 31px)";

export default function Portrait({ className, desktopOnly = false }: { className?: string; desktopOnly?: boolean }) {
  return (
    <div className={className}>
      <div className="portrait">
        <div className="portrait-background" aria-hidden="true" />
        <picture>
          <source
            media={desktopOnly ? "(min-width: 768px)" : undefined}
            srcSet={portraitSrcSet}
            sizes={portraitSizes}
          />
          <img
            src={desktopOnly ? transparentPixel : portraitPath(256)}
            width={256}
            height={431}
            loading={desktopOnly ? "eager" : "lazy"}
            fetchPriority={desktopOnly ? "high" : undefined}
            decoding="async"
            alt={portraitAlt}
          />
        </picture>
      </div>
    </div>
  );
}
