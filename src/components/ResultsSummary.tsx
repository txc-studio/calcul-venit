'use client';

import { SalaryResult, fmt } from '@/lib/salary';

interface Props {
  result: SalaryResult;
}

export default function ResultsSummary({ result }: Props) {
  const netPct = result.gross > 0 ? (result.net / result.gross) * 100 : 0;
  const deductionsPct = 100 - netPct;

  return (
    <div className="space-y-3">
      {/* ── Carduri principale ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="result-card bg-emerald-50 border-emerald-200">
          <p className="result-label text-emerald-600">Salariu Net</p>
          <p className="result-amount text-emerald-700">{fmt(result.net)}</p>
          <p className="result-sub">RON / lună</p>
        </div>

        <div className="result-card bg-blue-50 border-blue-200">
          <p className="result-label text-blue-600">Salariu Brut</p>
          <p className="result-amount text-blue-700">{fmt(result.gross)}</p>
          <p className="result-sub">RON / lună</p>
        </div>

        <div className="result-card bg-amber-50 border-amber-200 col-span-2 sm:col-span-1">
          <p className="result-label text-amber-600">Cost Angajator</p>
          <p className="result-amount text-amber-700">{fmt(result.employerCost)}</p>
          <p className="result-sub">incl. CAM 2,25%</p>
        </div>
      </div>

      {/* ── Card tichete (opțional) ── */}
      {result.mealVouchers && (
        <div className="grid grid-cols-3 gap-3 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
          <div className="text-center">
            <p className="text-xs font-medium text-gray-500 mb-0.5">Tichete brut</p>
            <p className="font-bold text-gray-700">{fmt(result.mealVouchers.grossTotal)}</p>
          </div>
          <div className="text-center border-x border-emerald-200">
            <p className="text-xs font-medium text-gray-500 mb-0.5">Rețineri tichete</p>
            <p className="font-bold text-red-500">-{fmt(result.mealVouchers.deductions)}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-medium text-emerald-600 mb-0.5">Net tichete</p>
            <p className="font-bold text-emerald-700">{fmt(result.mealVouchers.net)}</p>
          </div>
          <div className="col-span-3 border-t border-emerald-200 pt-2 mt-1 flex justify-between items-center">
            <span className="text-xs text-gray-500">Total net lunar (salariu + tichete)</span>
            <span className="font-bold text-emerald-700 text-base">{fmt(result.totalNet)} RON</span>
          </div>
        </div>
      )}

      {/* ── Bară vizuală distribuție ── */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>Distribuție din salariu brut</span>
          <span>{fmt(result.gross)} RON = 100%</span>
        </div>
        <div className="flex rounded-full overflow-hidden h-6 gap-0.5">
          {/* Net */}
          <div
            style={{ width: `${netPct}%` }}
            className="bg-emerald-400 flex items-center justify-center text-white text-xs font-bold transition-all duration-500"
            title={`Net: ${netPct.toFixed(1)}%`}
          >
            {netPct > 20 && `${netPct.toFixed(0)}%`}
          </div>
          {/* CAS */}
          <div
            style={{ width: `${(result.cas / result.gross) * 100}%` }}
            className="bg-red-300 flex items-center justify-center text-white text-xs font-semibold transition-all duration-500"
            title={`CAS: ${((result.cas / result.gross) * 100).toFixed(1)}%`}
          />
          {/* CASS */}
          <div
            style={{ width: `${(result.cass / result.gross) * 100}%` }}
            className="bg-orange-300 flex items-center justify-center text-white text-xs transition-all duration-500"
            title={`CASS: ${((result.cass / result.gross) * 100).toFixed(1)}%`}
          />
          {/* Impozit */}
          <div
            style={{ width: `${(result.incomeTax / result.gross) * 100}%` }}
            className="bg-purple-300 flex items-center justify-center text-white text-xs transition-all duration-500"
            title={`Impozit: ${((result.incomeTax / result.gross) * 100).toFixed(1)}%`}
          />
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
            Net {netPct.toFixed(1)}%
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-red-300 inline-block" />
            CAS {((result.cas / result.gross) * 100).toFixed(1)}%
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-orange-300 inline-block" />
            CASS {((result.cass / result.gross) * 100).toFixed(1)}%
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-purple-300 inline-block" />
            Impozit {((result.incomeTax / result.gross) * 100).toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}
