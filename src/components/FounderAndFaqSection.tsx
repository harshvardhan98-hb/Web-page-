import { Mail, MessageCircle, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { FAQS, STUDIO_INFO } from '../data/portfolioData';

const CORE_STACK = [
  'React & Next.js',
  'TypeScript',
  'React Native & Flutter',
  'Tailwind CSS',
  'Node.js & REST / GraphQL',
  'Performance Optimization',
];

export function FounderAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Founder Section — Text & Studio Information Only */}
      <section
        id="founder"
        className="border-b border-[#E2DFD7] bg-[#F4F2EC] py-20 text-[#111413] md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#C44521]">
                Website Developer &amp; Studio Founder
              </p>

              <h2
                className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-tight text-[#111413]"
                style={{ textWrap: 'balance' }}
              >
                {STUDIO_INFO.founderName}
              </h2>

              <p className="mt-2 text-sm font-semibold text-[#454440]">
                {STUDIO_INFO.founderTitle} · {STUDIO_INFO.brandName}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#383733]">
                I founded {STUDIO_INFO.brandName} to craft custom websites and
                mobile applications with clean architecture rather than bloated
                templates. Every website portfolio, e-commerce storefront, and
                web platform is engineered for sharp visual hierarchy, WCAG AA
                accessibility, and sub-second speed on real networks.
              </p>

              <div className="mt-6 border-y border-[#DEDAD0] py-4">
                <p className="text-xs font-semibold text-[#5A5954]">
                  Website &amp; App Engineering Stack
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#111413]">
                  {CORE_STACK.join(' · ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111413] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#272B29]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#111413]/25 bg-white px-4 py-3 text-sm font-semibold text-[#111413] whitespace-nowrap shrink-0 transition-colors hover:border-[#111413]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C44521]" aria-hidden="true" />
                  <span>WhatsApp {STUDIO_INFO.whatsappNumber}</span>
                </a>
                <a
                  href="#contact"
                  className="px-1 text-sm font-semibold text-[#C44521] underline underline-offset-4 hover:text-[#111413] whitespace-nowrap shrink-0"
                >
                  Book a Project Sprint
                </a>
              </div>
            </div>

            {/* Structured Developer & Studio Information Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-2xl border border-[#DEDAD0] bg-white p-6 sm:p-7">
                <div className="border-b border-[#ECEAE3] pb-3.5">
                  <h3 className="font-display text-base font-bold text-[#111413]">
                    Developer &amp; Studio Information
                  </h3>
                  <p className="mt-1 text-xs text-[#5A5954]">
                    Direct collaboration with zero agency layers
                  </p>
                </div>

                <dl className="mt-2 divide-y divide-[#ECEAE3] text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <dt className="text-xs font-medium text-[#5A5954]">Studio</dt>
                    <dd className="font-semibold text-[#111413]">
                      {STUDIO_INFO.brandName}
                    </dd>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <dt className="text-xs font-medium text-[#5A5954]">Location</dt>
                    <dd className="font-medium text-[#111413]">
                      {STUDIO_INFO.location}
                    </dd>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <dt className="text-xs font-medium text-[#5A5954]">
                      Availability
                    </dt>
                    <dd className="font-medium text-[#111413]">
                      {STUDIO_INFO.availability}
                    </dd>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <dt className="text-xs font-medium text-[#5A5954]">
                      Direct Email
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${STUDIO_INFO.email}`}
                        className="font-semibold text-[#C44521] hover:underline"
                      >
                        {STUDIO_INFO.email}
                      </a>
                    </dd>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <dt className="text-xs font-medium text-[#5A5954]">
                      WhatsApp
                    </dt>
                    <dd>
                      <a
                        href={STUDIO_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#111413] hover:text-[#C44521] hover:underline"
                      >
                        {STUDIO_INFO.whatsappNumber}
                      </a>
                    </dd>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 pt-3">
                    <dt className="text-xs font-medium text-[#5A5954]">
                      Code &amp; IP
                    </dt>
                    <dd className="font-medium text-[#111413]">
                      100% Client Ownership
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="border-b border-white/10 bg-[#0D100F] py-20 text-[#F4F2EC] md:py-24"
      >
        <div className="mx-auto max-w-[900px] px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-[#C4C9B8]">
              Common Questions
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold tracking-tight text-[#F4F2EC]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 text-left font-display text-base font-bold text-[#F4F2EC] transition-colors hover:text-[#F2643B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2643B] md:text-lg"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus className="h-5 w-5 shrink-0 text-[#F2643B]" aria-hidden="true" />
                    ) : (
                      <Plus className="h-5 w-5 shrink-0 text-[#A9A8A2]" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div
                      id={`panel-${item.id}`}
                      className="mt-3 pr-8 text-sm leading-relaxed text-[#C8C6BF]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
