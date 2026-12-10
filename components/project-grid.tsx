import Image from 'next/image';
import { useState } from 'react';
import { Project, ProjectKind, projects } from '../content/resume';
import { Badge, Card, Chip } from './ui';

const filters: ('All' | ProjectKind)[] = ['All', 'Web', 'SaaS', 'Mobile'];

export default function ProjectGrid() {
  const [active, setActive] = useState<'All' | ProjectKind>('All');
  const shown: Project[] = projects.filter(
    (p) => active === 'All' || p.kind === active
  );
  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`rounded-lg border px-4 py-1.5 text-sm font-medium ${
              active === f
                ? 'border-accent bg-accent text-accent-fg'
                : 'border-line bg-surface text-muted hover:text-fg'
            }`}>
            {f}
          </button>
        ))}
      </div>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.name}>
            <Card className="flex h-full flex-col !p-0 overflow-hidden">
              <Image
                src={p.image}
                alt={`${p.name} screenshot`}
                width={500}
                height={300}
                className="h-44 w-full border-b border-line object-cover object-top"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold">{p.name}</h3>
                  <Badge>{p.kind}</Badge>
                </div>
                <p className="mt-2 text-[15px] text-muted">{p.description}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {p.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
