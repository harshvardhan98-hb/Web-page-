import { ArrowRight } from 'lucide-react';
import { HERO_STATS, STUDIO_INFO } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section className="bg-editorial-grid overflow-hidden border-b border-white/10">
      <div className="mx-auto max-w-[1200px] px-6 pt-16 pb-14 md:pt-24 md:pb-20">
        <div className="max-w-4xl">
          <p className="text-sm font-medium tracking-wide text-[#C4C9B8]">
            {STUDIO_INFO.tagline}
          </p>

          <h1
            className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-extrabold leading-[1.03] tracking-tight text-[#F4F2EC]"
            style={{ textWrap: 'balance' }}
          >
            Websites engineered for{' '}
            <span className="text-[#F2643B]">modern UI and sub-second speed.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#C8C6BF] md:text-lg">
            {STUDIO_INFO.brandName} is the website &amp; product portfolio of{' '}
            <strong className="font-semibold text-[#F4F2EC]">
              {STUDIO_INFO.founderName}
            </strong>
            . I design and build custom business websites, e-commerce
            storefronts, SaaS web apps, and companion mobile apps built to load
            instantaneously and convert.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F2643B] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#e1552d] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2643B]"
            >
              <span>Start a Website Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#developer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-[#F4F2EC] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/40 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2643B]"
            >
              <span>View Website Projects</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/10 pt-6 text-sm text-[#A9A8A2]">
            <span className="font-medium text-[#F4F2EC]">
              Led by {STUDIO_INFO.founderName}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="text-[#F2643B] underline-offset-4 hover:underline"
            >
              {STUDIO_INFO.email}
            </a>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <a
              href={STUDIO_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4F2EC] underline-offset-4 hover:text-[#F2643B] hover:underline"
            >
              WhatsApp {STUDIO_INFO.whatsappNumber}
            </a>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>{STUDIO_INFO.availability}</span>
          </div>
        </div>

        {/* Full-width 4-column studio metrics strip */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 md:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="font-display text-3xl font-extrabold tracking-tight text-[#F4F2EC] tabular-nums md:text-4xl">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-[#A9A8A2] md:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div className="overflow-hidden border-t border-white/10 bg-[#141817] py-3.5">
        <div className="animate-marquee items-center gap-8 text-xs font-medium tracking-wider text-[#C8C6BF]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>Modern Web Applications</span>
              <span aria-hidden="true" className="text-[#F2643B]">
                ·
              </span>
              <span>60fps iOS &amp; Android Mobile Apps</span>
              <span aria-hidden="true" className="text-[#F2643B]">
                ·
              </span>
              <span>Sub-Second Core Web Vitals</span>
              <span aria-hidden="true" className="text-[#F2643B]">
                ·
              </span>
              <span>Design Systems &amp; UI Architecture</span>
              <span aria-hidden="true" className="text-[#F2643B]">
                ·
              </span>
              <span>Full-Stack TypeScript Delivery</span>
              <span aria-hidden="true" className="text-[#F2643B]">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
