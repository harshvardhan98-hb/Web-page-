import { ArrowUp, CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { STUDIO_INFO } from '../data/portfolioData';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormInput,
} from '../utils/portfolioLogic';

const SERVICE_OPTIONS = [
  'Modern Web Application',
  'iOS & Android Mobile App',
  'Web + Mobile Product Suite',
  'UI/UX Redesign & Speed Audit',
];

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  service: SERVICE_OPTIONS[0],
  budget: '',
  details: '',
};

export function ContactAndFooter() {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedPayload, setSubmittedPayload] =
    useState<ContactFormInput | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedPayload(form);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedPayload(null);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="contact"
        className="bg-editorial-grid border-b border-white/10 py-20 text-[#F4F2EC] md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#F2643B]">
                Initiate Project Sprint
              </p>
              <h2
                className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-tight text-[#F4F2EC]"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s build something fast and unmistakable.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C8C6BF] md:text-base">
                Share what you are building—whether a custom website, a React
                Native / Flutter mobile app, or a complete UI overhaul. I reply
                within 24 hours with a clear technical roadmap and timeline.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
                <div>
                  <div className="text-xs text-[#A9A8A2]">Founder &amp; Lead</div>
                  <div className="mt-0.5 font-semibold text-[#F4F2EC]">
                    {STUDIO_INFO.founderName} · {STUDIO_INFO.brandName}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#A9A8A2]">Direct Email</div>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="mt-0.5 inline-flex items-center gap-2 font-semibold text-[#F2643B] hover:underline"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{STUDIO_INFO.email}</span>
                  </a>
                </div>

                <div>
                  <div className="text-xs text-[#A9A8A2]">Contact on WhatsApp</div>
                  <a
                    href={STUDIO_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-2 font-semibold text-[#F4F2EC] hover:text-[#F2643B] hover:underline"
                  >
                    <MessageCircle className="h-4 w-4 text-[#F2643B]" aria-hidden="true" />
                    <span>{STUDIO_INFO.whatsappNumber}</span>
                  </a>
                </div>

                <div>
                  <div className="text-xs text-[#A9A8A2]">Availability</div>
                  <div className="mt-0.5 text-[#D0CEC7]">
                    {STUDIO_INFO.availability} · {STUDIO_INFO.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="min-w-0 lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-[#151918] p-6 sm:p-8">
                {submittedPayload ? (
                  <div
                    data-testid="contact-confirmation"
                    className="space-y-5 py-4"
                  >
                    <div className="flex items-center gap-3 text-[#4ADE80]">
                      <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-xl font-bold text-[#F4F2EC]">
                        Project Brief Prepared for {STUDIO_INFO.founderName}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-[#C8C6BF]">
                      Thank you,{' '}
                      <strong className="text-[#F4F2EC]">
                        {submittedPayload.name}
                      </strong>
                      . Your inquiry for{' '}
                      <strong className="text-[#F4F2EC]">
                        {submittedPayload.service}
                      </strong>{' '}
                      ({submittedPayload.budget}) has been recorded. Send it
                      directly via your email client or reach us at{' '}
                      <span className="text-[#F2643B]">{STUDIO_INFO.email}</span>.
                    </p>

                    <div className="rounded-xl border border-white/10 bg-[#0D100F] p-4 text-xs text-[#C8C6BF] space-y-1.5">
                      <div>
                        <span className="text-[#8E8C84]">From:</span>{' '}
                        {submittedPayload.email}
                      </div>
                      <div>
                        <span className="text-[#8E8C84]">Scope:</span>{' '}
                        {submittedPayload.details}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={buildMailtoHref(STUDIO_INFO.email, submittedPayload)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#F2643B] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#e1552d]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>
                      <a
                        href={buildWhatsAppHref(STUDIO_INFO.whatsappNumber, submittedPayload)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-[#F4F2EC] whitespace-nowrap shrink-0 hover:border-white/40"
                      >
                        <MessageCircle className="h-4 w-4 text-[#F2643B]" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-[#D0CEC7] hover:bg-white/5"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-semibold text-[#D0CEC7]"
                        >
                          Your Name *
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={form.name}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Aarav Mehta"
                          aria-invalid={Boolean(errors.name)}
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#0D100F] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#6E6C65] focus:border-[#F2643B] focus:outline-none"
                        />
                        {errors.name && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs text-[#FF8A65]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-semibold text-[#D0CEC7]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          aria-invalid={Boolean(errors.email)}
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#0D100F] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#6E6C65] focus:border-[#F2643B] focus:outline-none"
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs text-[#FF8A65]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-service"
                          className="block text-xs font-semibold text-[#D0CEC7]"
                        >
                          Platform &amp; Service
                        </label>
                        <select
                          id="inquiry-service"
                          value={form.service}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              service: e.target.value,
                            }))
                          }
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#0D100F] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#F2643B] focus:outline-none"
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-budget"
                          className="block text-xs font-semibold text-[#D0CEC7]"
                        >
                          Estimated Budget *
                        </label>
                        <input
                          id="inquiry-budget"
                          type="text"
                          value={form.budget}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, budget: e.target.value }))
                          }
                          placeholder="e.g. $2,500 or ₹1,50,000"
                          aria-invalid={Boolean(errors.budget)}
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#0D100F] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#6E6C65] focus:border-[#F2643B] focus:outline-none"
                        />
                        {errors.budget && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs text-[#FF8A65]"
                          >
                            {errors.budget}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-details"
                        className="block text-xs font-semibold text-[#D0CEC7]"
                      >
                        Project Goals &amp; Timeline *
                      </label>
                      <textarea
                        id="inquiry-details"
                        rows={4}
                        value={form.details}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, details: e.target.value }))
                        }
                        placeholder="Describe the website or mobile app you want to build, key user flows, and target launch window..."
                        aria-invalid={Boolean(errors.details)}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0D100F] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#6E6C65] focus:border-[#F2643B] focus:outline-none"
                      />
                      {errors.details && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs text-[#FF8A65]"
                        >
                          {errors.details}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F2643B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#e1552d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2643B]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Project Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0A0C0B] py-12 text-[#C8C6BF]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="font-display text-lg font-extrabold text-[#F4F2EC]">
                {STUDIO_INFO.brandName}
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9D9B94]">
                Websites and mobile apps engineered with modern UI and fast
                performance by {STUDIO_INFO.founderName}.
              </p>
              <div className="mt-4 flex flex-col items-start gap-2">
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F2643B] hover:underline"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F2EC] hover:text-[#F2643B] hover:underline"
                >
                  <MessageCircle className="h-4 w-4 text-[#F2643B]" aria-hidden="true" />
                  <span>WhatsApp: {STUDIO_INFO.whatsappNumber}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wider text-[#F4F2EC]">
                Portfolio
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#work" className="hover:text-white">
                    Case Studies
                  </a>
                </li>
                <li>
                  <a href="#developer" className="hover:text-white">
                    Website Developer &amp; Projects
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    Web &amp; Mobile Services
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white">
                    Client Testimonials
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-wider text-[#F4F2EC]">
                Studio Info
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#founder" className="hover:text-white">
                    Founder — {STUDIO_INFO.founderName}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Start a Project
                  </a>
                </li>
                <li className="text-xs text-[#7E7D77]">
                  100% Source Code &amp; IP Ownership
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8E8C84]">
            <p>
              © {new Date().getFullYear()} {STUDIO_INFO.brandName} ·{' '}
              {STUDIO_INFO.founderName}
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-[#D0CEC7] hover:border-white/30 hover:text-white"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
