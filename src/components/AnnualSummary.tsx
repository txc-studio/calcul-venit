'use client';

import { SalaryResult, fmt } from '@/lib/salary';

interface Props {
  result: SalaryResult;
}

export default function AnnualSummary({ result }: Props) {
  const a = result.annual;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="font-semibold text-gray-800 text-sm">Totaluri anuale (× 12 luni)</h3>
        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">2026</span>
      </div>

      <div className="divide-y divide-gray-50">
        <AnnualRow label="Salariu brut total" value={a.gross} color="text-blue-600" />
        <AnnualRow label="CAS plătit (pensie)" value={a.cas} color="text-red-500" isDeduction />
        <AnnualRow label="CASS plătit (sănătate)" value={a.cass} color="text-orange-500" isDeduction />
        <AnnualRow label="Impozit pe venit total" value={a.incomeTax} color="text-purple-500" isDeduction />
        <AnnualRow label="Salariu net anual" value={a.net} color="text-emerald-600" isBold />
        {a.mealVouchersNet > 0 && (
          <AnnualRow label="Tichete de masă (net)" value={a.mealVouchersNet} color="text-emerald-500" />
        )}
        {a.mealVouchersNet > 0 && (
          <AnnualRow
            label="Total net anual (salariu + tichete)"
            value={a.totalNet}
            color="text-emerald-700"
            isBold
          />
        )}
      </div>

      <div className="px-5 py-4 bg-amber-50 border-t border-amber-100">
        <div className="flex justify-between items-center">
          <span className="text-sm text-amber-700">Cost total angajator / an</span>
          <span className="font-bold text-amber-700">{fmt(a.employerCost)} RON</span>
        </div>
      </div>
    </div>
  );
}

function AnnualRow({
  label,
  value,
  color,
  isDeduction,
  isBold,
}: {
  label: string;
  value: number;
  color: string;
  isDeduction?: boolean;
  isBold?: boolean;
}) {
  return (
    <div className={`px-5 py-2.5 flex justify-between items-center ${isBold ? 'bg-gray-50' : ''}`}>
      <span className={`text-sm ${isBold ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
        {label}
      </span>
      <span className={`tabular-nums font-${isBold ? 'bold' : 'medium'} ${color}`}>
        {isDeduction ? '-' : ''}{fmt(value)} RON
      </span>
    </div>
  );
}
