import { Portrait } from "@/components/Portrait";
import { ProjectCard } from "@/components/ProjectCard";
import { ResultsTimeline } from "@/components/ResultsTimeline";
import { EventCard } from "@/components/EventCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionNav } from "@/components/SectionNav";
import { MobileNav } from "@/components/MobileNav";
import { Reveal } from "@/components/Reveal";
import { events, headerSocials, projects, results, site, socials } from "@/content/site";

export function HomePage() {
  return (
    <>
      <a className="skip-link t-button" href="#work">
        Skip to selected work
      </a>
      <MobileNav />
      <div className="mband kente-h kente-h--thin md:hidden" aria-hidden="true" />
      <div className="site-shell relative" id="top">
        <aside className="hero-col">
          <div className="flex items-center gap-3.5">
            <Portrait />
            <div>
              <p className="t-eyebrow text-forest">{site.location}</p>
              <p className="text-[13px] font-medium text-muted">
                {site.aka}
              </p>
            </div>
          </div>
          <h1 className="t-display mt-8">
            {site.givenName} <em className="t-accent italic">{site.familyName}</em>
          </h1>
          <p className="t-role mt-4 max-w-[470px]">{site.role}</p>
          <p className="t-body-sm mt-3.5 max-w-[450px] text-ink-soft">{site.supporting}</p>
          <div className="mt-6 flex gap-2.5">
            <a className="btn btn-primary flex-1 md:flex-none" href="#work">
              View work
            </a>
            <a className="btn btn-ghost flex-1 md:flex-none" href="#contact">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hidden md:block">
            <SectionNav />
          </div>
          <div className="mt-8 flex flex-wrap gap-5 text-[14px] font-medium text-muted md:mt-auto">
            {headerSocials.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </aside>

        <main className="main-col">
          <section id="work" className="section" aria-labelledby="work-heading">
            <div className="mb-7 flex items-baseline gap-3.5">
              <span className="t-eyebrow text-gold-text">01</span>
              <h2 id="work-heading" className="t-h2">
                Selected <em className="t-accent italic">work</em>
              </h2>
            </div>
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
            {site.also ? (
              <p className="t-body-sm mt-6 text-muted">{site.also}</p>
            ) : null}
          </section>

          <section id="results" className="section" aria-labelledby="results-heading">
            <SectionHeading index="02" title="Results" italic="timeline" />
            <ResultsTimeline items={results} />
          </section>

          <section id="community" className="section" aria-labelledby="community-heading">
            <SectionHeading index="03" title="Community" />
            <div className="flex flex-col gap-3.5">
              {events.map((e) => (
                <EventCard key={e.when + e.title} event={e} />
              ))}
            </div>
          </section>

          <section id="about" className="section about" aria-labelledby="about-heading">
            <SectionHeading index="04" title="About" />
            {site.about.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "t-lead mb-4 text-ink"
                    : "t-body mb-4 text-ink-soft"
                }
              >
                {para}
              </p>
            ))}
            <p className="t-stack mt-4">
              {site.stack.map((s, i) => (
                <span key={s}>
                  {s}
                  {i < site.stack.length - 1 ? (
                    <span className="text-gold" aria-hidden="true">
                      {" · "}
                    </span>
                  ) : null}
                </span>
              ))}
            </p>
            <p className="t-body-sm mt-4 text-muted">{site.practices.join(" · ")}</p>
          </section>

          <section id="contact" className="mb-0" aria-labelledby="contact-heading">
            <div className="contact-panel">
              <span className="kente-h kente-h--thick" aria-hidden="true" />
              <div className="px-8 py-11 md:px-11">
                <h2 id="contact-heading" className="t-contact text-bg">
                  Let&apos;s build something{" "}
                  <em className="italic text-gold-on-dark">useful.</em>
                </h2>
                <p className="mt-3 text-[15px] text-muted-on-dark">
                  {site.sections.contact.sub}
                </p>
                {site.contactDirect?.length ? (
                  <div className="mt-7 grid grid-cols-1 gap-x-9 md:grid-cols-2">
                    {site.contactDirect.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="flex items-baseline justify-between border-b border-[rgba(245,238,226,0.15)] py-4"
                      >
                        <b className="font-display text-[22px] font-medium text-bg">
                          {l.label}
                        </b>
                        <small className="text-[13.5px] text-[#A79A8B]">
                          {l.handle}
                        </small>
                      </a>
                    ))}
                  </div>
                ) : null}
                <div className="mt-0 grid grid-cols-1 gap-x-9 md:grid-cols-2">
                  {socials.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-baseline justify-between border-b border-[rgba(245,238,226,0.15)] py-4"
                    >
                      <b className="font-display text-[22px] font-medium text-bg">
                        {l.label}
                      </b>
                      <small className="text-[13.5px] text-[#A79A8B]">
                        {l.handle} ↗
                      </small>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <footer className="mt-7 text-[13px] text-muted">
              {site.footer}
            </footer>
          </section>
        </main>
      </div>
      <Reveal />
    </>
  );
}
