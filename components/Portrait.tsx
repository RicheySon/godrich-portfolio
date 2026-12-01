import { site } from "@/content/site";

const PORTRAIT_ALT = "Godrich Armah speaking at a community meetup";

export function Portrait({ className = "" }: { className?: string }) {
  const photo = "portrait" in site ? site.portrait : undefined;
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
          src={photo}
          alt={("portraitAlt" in site && site.portraitAlt) || PORTRAIT_ALT}
          className="arch-photo"
          width={132}
          height={165}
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
