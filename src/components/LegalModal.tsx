import { X } from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms' | 'sources' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

const DOC_CONTENT: Record<Exclude<LegalDocType, null>, { title: string; body: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'KAIRO respects the privacy of New Zealand businesses and callers. All consultation enquiries submitted through this site are used solely to respond to your request and prepare a tailored technical or commercial walkthrough.',
      'Unlike multi-tenant SaaS voice providers, KAIRO deployments store call recordings, transcripts, and customer CRM records directly inside infrastructure owned and governed by your organisation under the New Zealand Privacy Act 2020.',
      'For privacy requests or data governance enquiries, contact connect@kairoai.nz or call 0800 KAIRO AI.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'All custom AI Voice Agent architectures built by KAIRO are scoped through a Discovery Meeting and Solution Design Workshop prior to build commencement.',
      'Upon final handover, clients retain ownership of custom workflow configurations, prompt libraries, and deployed dashboard assets within their nominated cloud accounts, subject to third-party AI model provider terms.',
      'Indicative pricing, deployment timelines (from 2 weeks), and ROI projections depend on call volume and integration scope.',
    ],
  },
  sources: {
    title: 'Sources & Industry Benchmarks*',
    body: [
      '85% unanswered caller drop-off and 34x speed-to-lead conversion metrics reflect published B2B and service-industry inbound response benchmarks (Harvard Business Review / Lead Response Management studies).',
      '47% hospitality after-hours booking uplift, 156k monthly financial-services call resolution (94% FCR, $7.7M annual savings), and 37% trades conversion uplift reflect documented commercial voice-automation deployments across comparable service sectors.',
      'Operating cost benchmarks (from $0.30 per interaction and 70% cost reduction) are calculated using direct pass-through telephony and LLM inference rates without SaaS platform markups.',
    ],
  },
};

export function LegalModal({ docType, onClose }: LegalModalProps) {
  if (!docType) return null;
  const doc = DOC_CONTENT[docType];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-neutral-200 bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200">
          <h3 id="legal-modal-title" className="font-display text-2xl font-bold text-[#111315]">
            {doc.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 text-[#4A4E54] hover:bg-neutral-100 hover:text-[#111315]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4A4E54]">
          {doc.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end pt-4 border-t border-neutral-200">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#111315] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#272B30]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
