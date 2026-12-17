import { Monitor, Smartphone, Tablet, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CaseStudy } from '../data/portfolioData';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  initialTab: 'overview' | 'simulator';
  onClose: () => void;
}

type DeviceViewport = 'desktop' | 'tablet' | 'mobile';

export function CaseStudyModal({
  study,
  initialTab,
  onClose,
}: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'simulator'>(
    initialTab
  );
  const [device, setDevice] = useState<DeviceViewport>('desktop');

  useEffect(() => {
    setActiveTab(initialTab);
    setDevice(study?.category === 'mobile' ? 'mobile' : 'desktop');
  }, [study, initialTab]);

  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  const frameWidthClass =
    device === 'mobile'
      ? 'max-w-[360px]'
      : device === 'tablet'
        ? 'max-w-[680px]'
        : 'max-w-full';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121514] text-[#F4F2EC] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#A9A8A2]">
              {study.categoryLabel} · {study.client} · {study.duration}
            </p>
            <h2
              id="case-study-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#F4F2EC] truncate"
            >
              {study.title}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Case study view mode"
              className="inline-flex rounded-lg border border-white/15 bg-[#0D100F] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'overview'
                    ? 'bg-[#F2643B] text-white'
                    : 'text-[#C8C6BF] hover:text-white'
                }`}
              >
                Case Study
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'simulator'}
                onClick={() => setActiveTab('simulator')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'simulator'
                    ? 'bg-[#F2643B] text-white'
                    : 'text-[#C8C6BF] hover:text-white'
                }`}
              >
                Device Simulator
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#F4F2EC] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#F2643B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6">
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-[#181C1A] p-4"
                  >
                    <div className="font-display text-2xl font-extrabold text-[#F2643B] tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs text-[#C8C6BF]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-[#181C1A] p-5">
                  <h3 className="font-display text-sm font-bold text-[#F4F2EC]">
                    01. Challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8C6BF]">
                    {study.challenge}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#181C1A] p-5">
                  <h3 className="font-display text-sm font-bold text-[#F4F2EC]">
                    02. Engineering Solution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8C6BF]">
                    {study.solution}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#181C1A] p-5">
                  <h3 className="font-display text-sm font-bold text-[#F4F2EC]">
                    03. Measured Outcome
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8C6BF]">
                    {study.outcome}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="text-xs text-[#A9A8A2]">
                  <span className="font-semibold text-[#F4F2EC]">Tech Stack: </span>
                  {study.stack.join(' · ')}
                </div>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center rounded-lg bg-[#F2643B] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#e1552d]"
                >
                  Request Similar Build
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#A9A8A2]">
                  Interactive responsive layout frame for {study.client}
                </p>
                <div
                  role="group"
                  aria-label="Viewport size selector"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#0D100F] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setDevice('desktop')}
                    aria-pressed={device === 'desktop'}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                      device === 'desktop'
                        ? 'bg-white text-[#111413]'
                        : 'text-[#C8C6BF] hover:text-white'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDevice('tablet')}
                    aria-pressed={device === 'tablet'}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                      device === 'tablet'
                        ? 'bg-white text-[#111413]'
                        : 'text-[#C8C6BF] hover:text-white'
                    }`}
                  >
                    <Tablet className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tablet</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDevice('mobile')}
                    aria-pressed={device === 'mobile'}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                      device === 'mobile'
                        ? 'bg-white text-[#111413]'
                        : 'text-[#C8C6BF] hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mobile</span>
                  </button>
                </div>
              </div>

              {/* Simulated Live UI Preview Container */}
              <div className="flex justify-center rounded-xl border border-white/10 bg-[#0A0C0B] p-4 sm:p-6">
                <div
                  data-testid="device-simulator-frame"
                  data-viewport={device}
                  className={`w-full ${frameWidthClass} overflow-hidden rounded-xl border border-white/15 bg-[#F4F2EC] text-[#111413] transition-all duration-200`}
                >
                  <div className="flex items-center justify-between border-b border-[#DEDAD0] bg-white px-4 py-3">
                    <span className="font-display text-xs font-bold text-[#111413]">
                      {study.client}
                    </span>
                    <span className="font-mono text-[11px] text-[#5A5954]">
                      {device.toUpperCase()} VIEW
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-semibold text-[#C44521]">
                      {study.categoryLabel} · Live Production Build
                    </p>
                    <h3 className="mt-2 font-display text-xl font-extrabold leading-tight text-[#111413]">
                      {study.previewHeadline}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#454440]">
                      {study.previewSubline}
                    </p>

                    <div
                      className={`mt-5 grid gap-3 ${
                        device === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'
                      }`}
                    >
                      {study.previewFeatures.map((feature, idx) => (
                        <div
                          key={feature}
                          className="rounded-lg border border-[#DEDAD0] bg-white p-3"
                        >
                          <div className="font-mono text-[11px] font-semibold text-[#F2643B]">
                            0{idx + 1}
                          </div>
                          <div className="mt-1 text-xs font-semibold text-[#111413]">
                            {feature}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
