import type { EventItem } from "@/lib/types";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="ev reveal">
      <div className="cal" aria-hidden="true">
        <b>{event.day}</b>
        <span>{event.monthYear}</span>
        <i />
      </div>
      <div className="min-w-0 flex-1">
        <div className="t-micro text-gold-text">
          {event.org} · {event.role}
        </div>
        <h3 className="t-h4 mt-1">
          {event.title}
          {event.upcoming ? (
            <span className="up ml-1.5 align-[3px] rounded-pill bg-gold px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-ink">
              Upcoming
            </span>
          ) : null}
        </h3>
        <div className="t-meta text-muted">{event.where}</div>
        <p className="t-body-sm mt-1 text-ink-soft">{event.summary}</p>
        {event.href ? (
          <a
            href={event.href}
            target="_blank"
            rel="noreferrer"
            className="mt-1.5 inline-block text-[12.5px] font-semibold text-clay"
          >
            {event.linkLabel ?? "Link"} ↗
          </a>
        ) : null}
        {event.photos?.length ? (
          <ul className="event-photos mt-4">
            {event.photos.map((photo) => (
              <li key={photo.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
