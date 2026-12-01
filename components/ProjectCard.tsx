import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card reveal">
      {project.thumb ? (
        <div className="card-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.thumb} alt={project.thumbAlt ?? ""} />
          <span className="kente-h kente-h--thin" aria-hidden="true" />
        </div>
      ) : null}
      <div className="card-body">
        <div>
          <div className="t-micro flex flex-wrap items-center gap-2.5 text-muted">
            <span>{project.date}</span>
            {project.network ? (
              <span
                className={
                  project.networkKind === "test"
                    ? "rounded-pill bg-gold-tint px-2.5 py-0.5 tracking-wide text-gold-on-tint"
                    : "rounded-pill bg-forest-tint px-2.5 py-0.5 tracking-wide text-forest"
                }
              >
                {project.network}
              </span>
            ) : null}
          </div>
          <h3 className="t-h3 mt-3 mb-2.5">{project.title}</h3>
          {project.subtitle ? (
            <p className="t-meta mb-2 text-gold-text">{project.subtitle}</p>
          ) : null}
          {project.oneLiner ? (
            <p className="t-body-sm text-ink-soft">{project.oneLiner}</p>
          ) : null}
          {project.role ? (
            <p className="t-meta mt-2 text-muted">{project.role}</p>
          ) : null}
          {project.stack.length ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-pill bg-forest-tint px-2.5 py-1 text-[11.5px] font-semibold text-forest"
                >
                  {s}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <div className="card-aside flex flex-col gap-2.5 border-l border-line pl-6">
          {project.results.map((r) =>
            r.kind === "win" ? (
              <div key={r.title} className="badge badge-win">
                {r.title}
                {r.proofHref ? (
                  <small>
                    <a
                      href={r.proofHref}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-2 hover:underline"
                    >
                      {r.proofLabel ?? "Proof"} ↗
                    </a>
                  </small>
                ) : r.proofLabel ? (
                  <small>{r.proofLabel}</small>
                ) : null}
              </div>
            ) : (
              <div key={r.title} className="badge badge-built">
                {r.title}
                {r.proofHref ? (
                  <small>
                    <a
                      href={r.proofHref}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-2 hover:underline"
                    >
                      {r.proofLabel ?? "Proof"} ↗
                    </a>
                  </small>
                ) : r.extra ? (
                  <small>{r.extra}</small>
                ) : null}
              </div>
            ),
          )}
          {project.links.length ? (
            <div className="mt-auto flex flex-col gap-1.5">
              {project.links.map((l) => (
                <a
                  key={l.href + l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-pill"
                >
                  <span>{l.label}</span>
                  <span aria-hidden="true">
                    {l.label.toLowerCase().includes("demo") ? "▶" : "↗"}
                  </span>
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
