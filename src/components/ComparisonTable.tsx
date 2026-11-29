import { Check, X } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/kairoData';

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full min-w-[600px] border-collapse text-left">
        <thead>
          <tr className="border-b border-neutral-200 bg-[#F7F7F4]">
            <th
              scope="col"
              className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#575B62]"
            >
              Capability
            </th>
            <th
              scope="col"
              className="w-40 py-4 px-6 text-center text-sm font-display font-bold text-[#0D6E5B]"
            >
              KAIRO
            </th>
            <th
              scope="col"
              className="w-44 py-4 px-6 text-center text-sm font-semibold text-[#575B62]"
            >
              Typical Providers*
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200/80 text-sm">
          {COMPARISON_ROWS.map((row) => (
            <tr
              key={row.capability}
              className="transition-colors duration-150 hover:bg-[#FAF9F6]"
            >
              <td className="py-3.5 px-6 font-medium text-[#111315]">{row.capability}</td>
              <td className="py-3.5 px-6 text-center bg-[#0D6E5B]/[0.03]">
                <span className="inline-flex items-center justify-center text-[#0D6E5B]" aria-label="Included">
                  <Check className="h-5 w-5 stroke-[2.25]" aria-hidden="true" />
                </span>
              </td>
              <td className="py-3.5 px-6 text-center">
                {row.typical === 'check' && (
                  <span className="inline-flex items-center justify-center text-[#4A4E54]" aria-label="Included">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}
                {row.typical === 'cross' && (
                  <span className="inline-flex items-center justify-center text-[#98A2B3]" aria-label="Not included">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
                {row.typical === 'limited' && (
                  <span className="text-xs font-medium text-[#667085]">Limited</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
