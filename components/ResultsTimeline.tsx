import type { TimelineItem } from "@/lib/types";

export function ResultsTimeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="tl">
      {items.map((item) => (
        <li
          key={item.date + item.title}
          className={`tl-item reveal ${item.kind === "win" ? "win" : ""}`}
        >
          <div className="t-micro text-muted">
            {item.date}
            <b
              className={
                item.kind === "win"
                  ? "ml-2 font-semibold text-forest"
                  : "ml-2 font-medium text-muted"
              }
            >
              {item.kind === "win" ? "Result" : "Built / submitted"}
            </b>
          </div>
          <h3 className={`t-h4 mt-0.5 ${item.kind === "win" ? "text-forest" : ""}`}>
            {item.title}: {item.result}
          </h3>
          {item.summary ? (
            <p className="t-body-sm text-ink-soft">{item.summary}</p>
          ) : null}
          {item.proofHref ? (
            <a
              href={item.proofHref}
              target="_blank"
              rel="noreferrer"
              className="mt-0.5 inline-block text-[12.5px] font-semibold text-clay"
            >
              Proof: {item.proofLabel ?? "source"} ↗
            </a>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
