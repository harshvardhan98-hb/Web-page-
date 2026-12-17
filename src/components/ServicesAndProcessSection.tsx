import { Check } from 'lucide-react';
import { PROCESS_STEPS, SERVICES } from '../data/portfolioData';

export function ServicesAndProcessSection() {
  return (
    <>
      {/* Services Section — Burnt Coral Editorial Block */}
      <section
        id="services"
        className="border-b border-[#D8532C] bg-[#F2643B] py-20 text-[#111413] md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-wider text-[#111413]/80">
              End-to-End Capabilities
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.06] tracking-tight text-[#111413]"
              style={{ textWrap: 'balance' }}
            >
              Engineered for Modern UI &amp; Fast Performance.
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-[#111413]/85">
              Everything your product needs to stand out visually, load
              instantaneously, and scale cleanly across web and mobile.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.number}
                className="flex flex-col justify-between rounded-2xl border border-[#111413]/15 bg-[#F8F6F1] p-7 shadow-sm"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#C44521]">
                    {service.number}. Service
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#111413]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#454440]">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-[#E4E0D6] pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#272623]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C44521]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section — Clean 4-Step Sprint Grid */}
      <section
        id="process"
        className="border-b border-[#E2DFD7] bg-[#F4F2EC] py-20 text-[#111413] md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#C44521]">
              How We Ship
            </p>
            <h2
              className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold tracking-tight text-[#111413]"
              style={{ textWrap: 'balance' }}
            >
              Predictable Sprints. Zero Bloat.
            </h2>
            <p className="mt-3 text-base text-[#454440]">
              From architecture blueprint to verified production launch in weeks,
              not months.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#DEDAD0] bg-white p-6"
              >
                <div className="font-mono text-sm font-bold text-[#F2643B] tabular-nums">
                  {item.step}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#111413]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#454440]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
