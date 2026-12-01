import { hasPortrait } from "@/lib/portrait";
import { site } from "@/content/site";

export function Portrait({ className = "" }: { className?: string }) {
  const photo = hasPortrait();
  return (
    <div
      className={`arch-frame ${className}`.trim()}
      {...(photo
        ? {}
        : { role: "img", "aria-label": `${site.name} monogram` })}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/portrait.jpg"
          alt={`Portrait of ${site.name}`}
          className="arch-photo"
        />
      ) : (
        <span className="arch-mono" aria-hidden="true">
          {site.monogram}
        </span>
      )}
      <span className="kente-h kente-h--thin arch-band" aria-hidden="true" />
    </div>
  );
}
