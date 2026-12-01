export function SectionHeading({
  index,
  title,
  italic,
}: {
  index: string;
  title: string;
  italic?: string;
}) {
  return (
    <div className="mb-7 flex items-baseline gap-3.5">
      <span className="t-eyebrow text-gold-text">{index}</span>
      <h2 className="t-h2">
        {title}
        {italic ? (
          <>
            {" "}
            <em className="t-accent not-italic-reset italic">{italic}</em>
          </>
        ) : null}
      </h2>
    </div>
  );
}
