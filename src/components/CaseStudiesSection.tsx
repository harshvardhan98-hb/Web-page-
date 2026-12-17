import { ArrowRight, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { useState } from 'react';
import {
  CASE_STUDIES,
  type CaseStudy,
  type ProjectCategory,
} from '../data/portfolioData';
import { filterCaseStudies, wrapCarouselIndex } from '../utils/portfolioLogic';

interface CaseStudiesSectionProps {
  onSelectStudy: (study: CaseStudy, initialTab?: 'overview' | 'simulator') => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'web', label: 'Web Platforms' },
  { id: 'mobile', label: 'Mobile Apps' },
];

export function CaseStudiesSection({ onSelectStudy }: CaseStudiesSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleStudies = filterCaseStudies(CASE_STUDIES, category);
  const safeIndex =
    visibleStudies.length > 0 ? activeIndex % visibleStudies.length : 0;
  const currentStudy = visibleStudies[safeIndex] ?? CASE_STUDIES[0];

  const handleFilterChange = (nextCategory: ProjectCategory) => {
    setCategory(nextCategory);
    setActiveIndex(0);
  };

  const handleStep = (delta: number) => {
    setActiveIndex((prev) =>
      wrapCarouselIndex(prev, delta, visibleStudies.length)
    );
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="work"
      className="border-b border-[#E2DFD7] bg-[#F4F2EC] py-20 text-[#111413] md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Top Interactive Showcase Split */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Interactive Showcase Card Deck */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative rounded-2xl border border-[#DEDAD0] bg-white p-4 shadow-sm sm:p-5">
              {/* Top Window Bar */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#ECEAE3] pb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="truncate font-display text-sm font-bold text-[#111413]">
                    {currentStudy.title}
                  </span>
                </div>
                <span className="text-xs font-medium text-[#5A5954] whitespace-nowrap shrink-0">
                  {currentStudy.categoryLabel} · {currentStudy.year}
                </span>
              </div>

              {/* Main Visual Stage */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#1A1D1B]">
                {failedImages[currentStudy.id] ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#191C1A] to-[#2B2F2C] p-6 text-center text-[#F4F2EC]">
                    <p className="font-display text-xl font-bold">
                      {currentStudy.title}
                    </p>
                    <p className="mt-2 text-sm text-[#C8C6BF]">
                      {currentStudy.categoryLabel} · {currentStudy.duration}
                    </p>
                  </div>
                ) : (
                  <img
                    src={currentStudy.image}
                    alt={`${currentStudy.title} interface showcase`}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(currentStudy.id)}
                    className="h-full w-full object-cover"
                  />
                )}

                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous case study"
                  className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#111413] shadow-sm transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#F2643B]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next case study"
                  className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#111413] shadow-sm transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#F2643B]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Bottom Control Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-[#111413] truncate">
                    {currentStudy.client}
                  </p>
                  <p className="text-xs text-[#5A5954]">
                    {currentStudy.stack.slice(0, 3).join(' · ')}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectStudy(currentStudy, 'simulator')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111413] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#272B29] focus-visible:outline-2 focus-visible:outline-[#F2643B]"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Device Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectStudy(currentStudy, 'overview')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4D0C5] bg-white px-3.5 py-2 text-xs font-semibold text-[#111413] whitespace-nowrap shrink-0 transition-colors hover:border-[#111413] focus-visible:outline-2 focus-visible:outline-[#F2643B]"
                  >
                    <span>Read Case Study</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Slide Indicator Row */}
            <div className="mt-4 flex items-center justify-between px-1">
              <span className="font-mono text-xs font-medium text-[#5A5954] tabular-nums">
                0{safeIndex + 1} / 0{visibleStudies.length} · {currentStudy.client}
              </span>
              <div className="flex items-center gap-2">
                {visibleStudies.map((study, idx) => (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${study.title}`}
                    className={`h-2 rounded-full transition-all duration-150 ${
                      idx === safeIndex
                        ? 'w-6 bg-[#F2643B]'
                        : 'w-2 bg-[#CFCBC0] hover:bg-[#9E9B92]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column Editorial Proposition */}
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#C44521]">
              Selected Case Studies · Web &amp; Mobile Engineering
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-tight text-[#111413]"
              style={{ textWrap: 'balance' }}
            >
              Products engineered to convert and stay{' '}
              <span className="text-[#F2643B]">effortlessly fast.</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#454440]">
              Slow interfaces leak user trust. Every website and mobile app built at{' '}
              <strong className="font-semibold text-[#111413]">Eye webstudio</strong>{' '}
              pairs disciplined visual hierarchy with sub-second rendering—so users
              finish signups, bookings, and purchases without friction.
            </p>

            {/* Active Case Study Quick Metrics */}
            <div className="mt-7 grid grid-cols-3 gap-2 border-y border-[#DEDAD0] py-5 sm:gap-4">
              {currentStudy.metrics.map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <div className="font-display text-lg font-extrabold text-[#111413] tabular-nums sm:text-2xl">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[#5A5954] sm:text-xs">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2 text-sm text-[#454440]">
              <p>
                <strong className="font-semibold text-[#111413]">Outcome:</strong>{' '}
                {currentStudy.outcome}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectStudy(currentStudy, 'overview')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#111413] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#272B29] focus-visible:outline-2 focus-visible:outline-[#F2643B]"
              >
                <span>Inspect Full Case Study</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#reviews"
                className="text-sm font-semibold text-[#111413] underline underline-offset-4 hover:text-[#F2643B]"
              >
                See Client Testimonials
              </a>
            </div>
          </div>
        </div>

        {/* Filterable Case Studies Grid */}
        <div id="case-studies" className="mt-20 border-t border-[#DEDAD0] pt-14">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#111413] md:text-3xl">
                Featured Web &amp; Mobile Case Studies
              </h3>
              <p className="mt-2 text-sm text-[#5A5954]">
                Showing {visibleStudies.length} of {CASE_STUDIES.length} documented
                client launches.
              </p>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              role="group"
              aria-label="Filter case studies by platform"
              className="inline-flex items-center gap-1 rounded-lg border border-[#DEDAD0] bg-[#EAE7DF] p-1 self-start"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = category === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleFilterChange(option.id)}
                    aria-pressed={active}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#111413] text-white shadow-sm'
                        : 'text-[#454440] hover:text-[#111413]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visibleStudies.map((study) => (
              <article
                key={study.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DEDAD0] bg-white p-6 transition-colors hover:border-[#B8B3A7]"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#1A1D1B]">
                    {failedImages[study.id] ? (
                      <div className="flex h-full w-full items-center justify-center p-4 text-center text-white">
                        <span className="font-display text-lg font-bold">
                          {study.title}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={study.image}
                        alt={`${study.title} product preview`}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(study.id)}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    )}
                  </div>

                  {/* Unboxed quiet metadata */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#5A5954]">
                    <span className="text-[#C44521]">{study.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.duration}</span>
                  </div>

                  <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-[#111413]">
                    {study.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-[#454440]">
                    {study.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#ECEAE3] pt-4">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {study.metrics.map((metric) => (
                      <div key={metric.label} className="min-w-0">
                        <div className="font-mono text-xs font-semibold text-[#111413] tabular-nums sm:text-sm">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-[#5A5954]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="truncate text-xs text-[#5A5954]">
                      {study.stack.slice(0, 3).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectStudy(study, 'overview')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111413] whitespace-nowrap shrink-0 hover:text-[#F2643B]"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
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
