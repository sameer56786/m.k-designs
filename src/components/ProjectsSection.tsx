import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectFilter,
  type ProjectItem,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

const FILTER_OPTIONS: ProjectFilter[] = [
  'All',
  'Construction',
  'Interiors',
  'Plans',
  'Studio',
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterTags.includes(filter));

  return (
    <section
      id="projects"
      className="py-20 md:py-28 px-6 md:px-10 lg:px-14 bg-stone-soft/55 hairline-t"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 hairline-b">
          <div className="max-w-2xl">
            <p className="text-xs text-slate-subtle mb-3">
              Selected Portfolio · M.K Designs
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-slate-ink leading-[1.08]">
              Residential villas, interiors, and architectural plans
            </h2>
            <p className="mt-4 text-sm md:text-base text-slate-muted leading-relaxed">
              Select any project to explore full multi-angle renders, interior
              room sequences, and dimensioned floor planning sheets.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 bg-stone-soft p-1 rounded-xs self-start lg:self-end"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 rounded-xs ${
                    isActive
                      ? 'bg-slate-ink text-limestone'
                      : 'text-slate-muted hover:text-slate-ink'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-12">
          {visibleProjects.map((project) => (
            <article key={project.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex flex-col h-full w-full text-left"
              >
                <div
                  className={`relative aspect-[3/2] w-full overflow-hidden rounded-xs ${
                    project.coverBgClass ?? 'bg-slate-ink/5'
                  }`}
                >
                  <SafeImage
                    src={project.coverSrc}
                    alt={project.coverAlt}
                    fallbackTitle={project.title}
                    className={`h-full w-full ${
                      project.coverContain ? 'object-contain' : 'object-cover'
                    } ${
                      project.coverObjectPosition ?? 'object-center'
                    } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-subtle font-mono-num">
                      {project.index} · {project.categoryLabel}
                      {project.frames.length > 1
                        ? ` · ${project.frames.length} views`
                        : ''}
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl font-medium text-slate-ink mt-1 group-hover:text-brass-dark transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <ArrowUpRight
                    className="w-5 h-5 text-slate-muted shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass-dark"
                    strokeWidth={1.5}
                  />
                </div>

                <p className="mt-2 text-sm text-slate-muted leading-relaxed max-w-2xl">
                  {project.summary}
                </p>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
