import { Star } from 'lucide-react';
import { useState } from 'react';
import { TESTIMONIALS, type ProjectCategory } from '../data/portfolioData';
import { filterTestimonials } from '../utils/portfolioLogic';

const REVIEW_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Reviews' },
  { id: 'web', label: 'Web Platforms' },
  { id: 'mobile', label: 'Mobile Apps' },
];

export function ReviewsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const visibleReviews = filterTestimonials(TESTIMONIALS, filter);

  return (
    <section
      id="reviews"
      className="bg-editorial-grid border-b border-white/10 py-20 text-[#F4F2EC] md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-center text-center">
          <p className="text-xs font-semibold tracking-wider text-[#C4C9B8]">
            Client Testimonials &amp; Verified Outcomes
          </p>

          <h2
            className="mt-4 max-w-3xl font-display text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.06] tracking-tight text-[#F4F2EC]"
            style={{ textWrap: 'balance' }}
          >
            Trusted by Founders Across{' '}
            <span className="text-[#F2643B]">India &amp; Internationally.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C8C6BF] md:text-base">
            Real outcomes from custom web flagships, cross-platform mobile apps,
            and UI performance transformations engineered at Eye webstudio.
          </p>

          {/* Interactive Review Filter Controls */}
          <div
            role="group"
            aria-label="Filter client testimonials"
            className="mt-8 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#161A19] p-1"
          >
            {REVIEW_FILTERS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  aria-pressed={active}
                  className={`rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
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

          <p
            data-testid="reviews-count"
            className="mt-3 text-xs font-medium text-[#9D9B94] tabular-nums"
          >
            Showing {visibleReviews.length} of {TESTIMONIALS.length} verified client
            reviews
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              data-testid="testimonial-card"
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#FAF9F5] p-6 text-[#111413] shadow-sm"
            >
              <div>
                {/* Top Rating + Unboxed Metadata */}
                <div className="flex items-center justify-between gap-3 border-b border-[#E8E5DC] pb-3.5">
                  <div
                    className="flex items-center gap-0.5 text-[#D97706]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#5A5954]">
                    {review.location}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#2D2C29]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#E8E5DC] pt-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#111413]">
                      {review.clientName}
                    </h3>
                    <p className="text-xs text-[#5A5954]">
                      {review.role}, {review.company}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs font-semibold text-[#C44521] tabular-nums">
                      {review.impactMetric}
                    </div>
                    <div className="text-[11px] text-[#5A5954]">
                      {review.serviceLabel}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
