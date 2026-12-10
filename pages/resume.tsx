import Seo from '../components/seo';
import {
  Chip,
  Container,
  ExternalLink,
  SectionHeading,
} from '../components/ui';
import { LogoRow, TestimonialCard, YouTubeLite } from '../components/parts';
import ProjectGrid from '../components/project-grid';
import {
  education,
  roles,
  skillGroups,
  testimonials,
  videoTestimonials,
} from '../content/resume';
import { site } from '../content/site';
import { breadcrumbJsonLd } from '../lib/jsonld';

function H2({ id, children }: { id?: string; children: string }) {
  return (
    <h2
      id={id}
      className="mb-8 scroll-mt-24 font-display text-3xl font-normal md:text-[2rem]">
      {children}
    </h2>
  );
}

export default function Resume() {
  return (
    <>
      <Seo
        title="Resume — Lead Full Stack Engineer | Wasif Jameel"
        description="Resume of Wasif Jameel, Lead Full Stack Engineer: experience, selected projects, skills, education and client testimonials."
        path="/resume"
        jsonLd={[breadcrumbJsonLd([{ name: 'Resume', path: '/resume' }])]}
      />
      <Container className="py-16 md:py-24">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-5xl font-normal">{site.name}</h1>
            <p className="mt-2 text-xl text-muted">Lead Full Stack Engineer</p>
            <p className="mt-1 text-sm text-muted">
              Remote
            </p>
          </div>
          <div className="flex gap-3">
            {site.resumePdf && (
              <a
                href={site.resumePdf}
                className="rounded-lg bg-accent px-5 py-2.5 text-[15px] font-medium text-accent-fg hover:opacity-90">
                Download PDF
              </a>
            )}
            <ExternalLink
              href="https://www.linkedin.com/in/chwasifjameel"
              variant="secondary">
              LinkedIn
            </ExternalLink>
          </div>
        </header>

        <section className="mt-16">
          <H2 id="experience">Experience</H2>
          <ol className="space-y-10 border-l border-line pl-6">
            {roles.map((r, i) => (
              <li key={i} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-accent"
                />
                <p className="text-sm text-muted">{r.dates}</p>
                <h3 className="text-lg font-semibold">
                  {r.title}
                  <span className="font-normal text-muted"> · {r.company}</span>
                </h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {r.skills.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {r.skills.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20">
          <H2 id="projects">Selected projects</H2>
          <ProjectGrid />
        </section>

        <section className="mt-20">
          <H2 id="skills">Skills</H2>
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.group}>
                <h3 className="text-sm font-semibold">{g.group}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <Chip key={i}>{i}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <H2 id="education">Education</H2>
          <p className="text-sm text-muted">{education.dates}</p>
          <p className="text-lg font-semibold">
            {education.degree}
            <span className="font-normal text-muted"> · {education.school}</span>
          </p>
          <p className="mt-1 max-w-article text-muted">{education.note}</p>
        </section>

        <section className="mt-20">
          <H2 id="testimonials">Testimonials</H2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {videoTestimonials.map((v) => (
              <YouTubeLite key={v.id} id={v.id} title={v.title} />
            ))}
          </div>
        </section>

        <section className="mt-20">
          <H2 id="clients">Clients</H2>
          <LogoRow />
        </section>
      </Container>
    </>
  );
}
