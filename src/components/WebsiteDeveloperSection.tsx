import { ArrowRight, Expand } from 'lucide-react';
import { useState } from 'react';
import {
  STUDIO_INFO,
  WEB_CRAFT_PILLARS,
  WEB_ENGINEERING_STANDARDS,
  WEBSITE_PROJECTS,
  type CaseStudy,
  type WebsiteSpecialty,
} from '../data/portfolioData';
import { filterWebsiteProjects } from '../utils/portfolioLogic';

interface WebsiteDeveloperSectionProps {
  onSelectProject: (
    project: CaseStudy,
    initialTab?: 'overview' | 'simulator'
  ) => void;
}

const SPECIALTY_FILTERS: { id: WebsiteSpecialty; label: string }[] = [
  { id: 'all', label: 'All Websites' },
  { id: 'business', label: 'Business & Studio' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'saas', label: 'SaaS & Portals' },
];

export function WebsiteDeveloperSection({
  onSelectProject,
}: WebsiteDeveloperSectionProps) {
  const [specialty, setSpecialty] = useState<WebsiteSpecialty>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterWebsiteProjects(WEBSITE_PROJECTS, specialty);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="developer"
      className="bg-editorial-grid border-b border-white/10 py-20 text-[#F4F2EC] md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Top Website Developer Intro Split */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#F2643B]">
              Website Developer · {STUDIO_INFO.founderName}
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.8vw,3.15rem)] font-extrabold leading-[1.06] tracking-tight text-[#F4F2EC]"
              style={{ textWrap: 'balance' }}
            >
              Custom websites built from semantic code to{' '}
              <span className="text-[#F2643B]">sub-second launch.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C8C6BF]">
              As a dedicated website developer, I architect and ship custom
              business flagships, headless e-commerce storefronts, reservation
              portals, and SaaS websites without sluggish page builders or
              recycled themes. Every breakpoint, font scale, and API call is tuned
              for clarity and conversion.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#151918] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-display text-sm font-bold text-[#F4F2EC]">
                  Website Engineering Standards
                </h3>
                <span className="font-mono text-xs text-[#A9A8A2]">
                  Production SLA
                </span>
              </div>

              <dl className="mt-4 divide-y divide-white/10">
                {WEB_ENGINEERING_STANDARDS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="text-[#C8C6BF]">{item.label}</dt>
                    <dd className="font-mono font-semibold text-[#F4F2EC] tabular-nums">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href="#contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F2643B] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#e1552d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2643B]"
              >
                <span>Request a Custom Website</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Website Engineering Pillars */}
        <div className="mt-14 grid gap-6 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {WEB_CRAFT_PILLARS.map((pillar) => (
            <div
              key={pillar.step}
              className="min-w-0 rounded-2xl border border-white/10 bg-[#141817] p-6"
            >
              <div className="font-mono text-xs font-semibold text-[#F2643B] tabular-nums">
                {pillar.step}
              </div>
              <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[#F4F2EC]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B8B6AF]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Suited Website Projects Showcase */}
        <div
          id="website-projects"
          className="mt-16 border-t border-white/10 pt-14"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#F4F2EC] md:text-3xl">
                Selected Website Builds
              </h3>
              <p
                data-testid="website-projects-count"
                className="mt-2 text-sm text-[#A9A8A2] tabular-nums"
              >
                Showing {visibleProjects.length} of {WEBSITE_PROJECTS.length}{' '}
                website portfolio builds
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter website builds by specialty"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/15 bg-[#161A19] p-1 self-start"
            >
              {SPECIALTY_FILTERS.map((option) => {
                const active = specialty === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSpecialty(option.id)}
                    aria-pressed={active}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#F2643B] text-white'
                        : 'text-[#C8C6BF] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                data-testid="website-project-card"
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#151918] p-6 transition-colors hover:border-white/25"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0D100F]">
                    {failedImages[project.id] ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#191D1B] to-[#282D2A] p-6 text-center text-[#F4F2EC]">
                        <span className="font-display text-lg font-bold">
                          {project.title}
                        </span>
                        <span className="mt-1 text-xs text-[#A9A8A2]">
                          {project.liveDomain}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={project.image}
                        alt={`${project.title} desktop showcase`}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(project.id)}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    )}
                  </div>

                  {/* Clean unboxed metadata line */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#A9A8A2]">
                    <span className="text-[#F2643B]">
                      {project.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[#D0CEC7]">
                      {project.liveDomain}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.duration}</span>
                  </div>

                  <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F4F2EC]">
                    {project.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-[#C8C6BF]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="min-w-0">
                        <div className="font-mono text-xs font-semibold text-[#F4F2EC] tabular-nums sm:text-sm">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-[#A9A8A2]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="truncate text-xs text-[#9D9B94] max-w-[210px]">
                      {project.stack.slice(0, 3).join(' · ')}
                    </span>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project, 'simulator')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[#F4F2EC] whitespace-nowrap shrink-0 transition-colors hover:border-white/35"
                      >
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Preview</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project, 'overview')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2643B] whitespace-nowrap shrink-0 hover:underline"
                      >
                        <span>Inspect Project</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
