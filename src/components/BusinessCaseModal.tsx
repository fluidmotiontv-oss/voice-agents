import { useState } from 'react';
import { Download, X } from 'lucide-react';

interface BusinessCaseModalProps {
  open: boolean;
  onClose: () => void;
}

export function BusinessCaseModal({ open, onClose }: BusinessCaseModalProps) {
  const [companyName, setCompanyName] = useState('');
  const [monthlyCalls, setMonthlyCalls] = useState(600);
  const [missedRate, setMissedRate] = useState(22);
  const [downloaded, setDownloaded] = useState(false);

  if (!open) return null;

  const missedCalls = Math.round((monthlyCalls * missedRate) / 100);
  const lostCallers = Math.round(missedCalls * 0.85);
  const estimatedVoiceCost = Math.round(monthlyCalls * 0.35);

  const handleDownload = () => {
    const label = companyName.trim() || 'Your New Zealand Business';
    const content = [
      `KAIRO — AI VOICE AGENT BUSINESS CASE TEMPLATE`,
      `Prepared for: ${label}`,
      `============================================================`,
      ``,
      `1. EXECUTIVE SUMMARY`,
      `- Objective: Deploy a custom AI Voice Agent owned outright inside ${label}'s cloud infrastructure.`,
      `- Target Launch Window: 2 weeks from Solution Design Workshop.`,
      `- Ownership Model: Built once, owned forever. Zero per-seat SaaS lock-in.`,
      ``,
      `2. CURRENT CALL VOLUME & OPPORTUNITY BASELINE`,
      `- Monthly Inbound / Outbound Calls: ${monthlyCalls.toLocaleString()}`,
      `- Estimated Unanswered / Voicemail Rate: ${missedRate}% (${missedCalls.toLocaleString()} calls/month)`,
      `- Callers Unlikely to Call Back (85% benchmark): ~${lostCallers.toLocaleString()} opportunities/month`,
      ``,
      `3. PROPOSED KAIRO ARCHITECTURE`,
      `- Infrastructure: Customer-owned cloud environment & analytics dashboard`,
      `- Knowledge Base: Website, service guides, FAQs, pricing rules, escalation matrix`,
      `- Integrations: CRM, Calendar, SMS / Email confirmation, Microsoft / Google Workspace`,
      `- Intelligent Handoff: Warm transfer to internal specialists with live call summary`,
      ``,
      `4. COST & ROI MODEL (INDICATIVE)`,
      `- Typical Direct Infrastructure Usage: From $0.30 NZD per interaction (~$${estimatedVoiceCost.toLocaleString()}/mo at current volume)`,
      `- Typical Operating Cost Reduction: Up to 70% vs traditional call handling`,
      `- Expected Payback Period: 3–9 months`,
      ``,
      `5. 5-STEP DEPLOYMENT PATH`,
      `01. Discovery Meeting — Align goals, customer journey, and existing systems`,
      `02. Tailored Business Case & Demo — Working voice demo built around ${label}`,
      `03. Solution Design Workshop — Refine workflows, Kiwi voice, tone, and integrations`,
      `04. Build & Integration — End-to-end engineering and security testing`,
      `05. Launch & Handover — Production cutover, training, and full documentation`,
      ``,
      `Contact KAIRO Auckland: connect@kairoai.nz | 0800 KAIRO AI`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(companyName.trim() || 'kairo').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-business-case-template.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="business-case-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-lg border border-neutral-200 bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200">
          <div>
            <div className="text-xs font-medium text-[#0D6E5B]">KAIRO Business Case Kit</div>
            <h3 id="business-case-modal-title" className="mt-1 font-display text-2xl font-bold text-[#111315]">
              Download our Business Case Template
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 text-[#4A4E54] hover:bg-neutral-100 hover:text-[#111315]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <p className="text-sm leading-relaxed text-[#4A4E54]">
            Customise the leadership summary figures below or download the standard template immediately for internal review.
          </p>

          <div>
            <label htmlFor="bc-company" className="block text-xs font-semibold text-[#111315]">
              Business Name (Optional)
            </label>
            <input
              id="bc-company"
              type="text"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value);
                setDownloaded(false);
              }}
              placeholder="e.g. Waitemata Dental Group"
              className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-neutral-400 focus:border-[#0D6E5B] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="bc-calls" className="block text-xs font-semibold text-[#111315]">
                Estimated Monthly Calls
              </label>
              <input
                id="bc-calls"
                type="number"
                min={50}
                max={100000}
                value={monthlyCalls}
                onChange={(e) => setMonthlyCalls(Math.max(50, Number(e.target.value) || 50))}
                className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#111315] focus:border-[#0D6E5B] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="bc-missed" className="block text-xs font-semibold text-[#111315]">
                Unanswered / After-Hours (%)
              </label>
              <input
                id="bc-missed"
                type="number"
                min={1}
                max={100}
                value={missedRate}
                onChange={(e) => setMissedRate(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
                className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#111315] focus:border-[#0D6E5B] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 rounded-md border border-neutral-200 bg-[#F7F7F4] p-4">
            <div>
              <div className="text-xs text-[#575B62]">Missed Calls / Mo</div>
              <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#111315]">
                {missedCalls.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#575B62]">Lost Callers (85%)</div>
              <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#111315]">
                {lostCallers.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#575B62]">Est. Infra / Mo</div>
              <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#0D6E5B]">
                ${estimatedVoiceCost.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-200">
          {downloaded ? (
            <span className="text-xs font-medium text-[#0D6E5B]">
              Template downloaded. Ready for internal leadership review.
            </span>
          ) : (
            <span className="text-xs text-[#575B62]">Downloads as a clean plain-text template (.txt)</span>
          )}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-[#111315] hover:bg-neutral-100"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-md bg-[#0D6E5B] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#0A5748]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Template</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
