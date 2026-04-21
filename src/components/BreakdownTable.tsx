'use client';

import { SalaryInput, SalaryResult, RATES, fmt, fmtPct } from '@/lib/salary';

interface Props {
  result: SalaryResult;
  input: SalaryInput;
}

interface Row {
  label: string;
  sublabel?: string;
  pct?: string;
  amount: number;
  type: 'header' | 'deduction' | 'info' | 'total' | 'employer' | 'ticket-deduction' | 'ticket-total';
}

export default function BreakdownTable({ result, input }: Props) {
  const rows: Row[] = [];

  // ── Salariu brut ──
  rows.push({ label: 'Salariu brut', amount: result.gross, type: 'header' });

  // ── Facilitate salariu minim ──
  if (result.facilityAmount > 0) {
    rows.push({
      label: `Facilitate salariu minim`,
      sublabel: `Bază efectivă: ${fmt(result.effectiveGross)} RON`,
      amount: result.facilityAmount,
      type: 'info',
    });
  }

  // ── CAS ──
  rows.push({
    label: 'CAS — Asigurări sociale (pensie)',
    pct: fmtPct(RATES.CAS),
    amount: result.cas,
    type: 'deduction',
  });

  // ── CASS ──
  rows.push({
    label: 'CASS — Asigurări sănătate',
    pct: fmtPct(RATES.CASS),
    amount: result.cass,
    type: 'deduction',
  });

  // ── Deducere personală ──
  if (result.personalDeduction > 0) {
    rows.push({
      label: 'Deducere personală',
      sublabel: 'Scade baza impozabilă',
      amount: result.personalDeduction,
      type: 'info',
    });
  }

  // ── Deducere copii ──
  if (result.childrenDeduction > 0) {
    rows.push({
      label: `Deducere copii în școală (${Math.min(input.childrenInSchool, 4)} × 100 RON)`,
      sublabel: 'Scade baza impozabilă',
      amount: result.childrenDeduction,
      type: 'info',
    });
  }

  // ── Baza impozabilă ──
  rows.push({
    label: 'Bază impozabilă',
    sublabel: `brut − CAS − CASS${result.personalDeduction > 0 ? ' − deducere' : ''}`,
    amount: result.taxableIncome,
    type: 'info',
  });

  // ── Impozit pe venit ──
  rows.push({
    label: 'Impozit pe venit',
    pct: fmtPct(RATES.INCOME_TAX),
    sublabel: `din ${fmt(result.taxableIncome)} RON`,
    amount: result.incomeTax,
    type: 'deduction',
  });

  // ── Net ──
  rows.push({ label: 'Salariu Net', amount: result.net, type: 'total' });

  // ── Cost angajator ──
  rows.push({
    label: `Cost total angajator (incl. CAM ${fmtPct(RATES.CAM)})`,
    pct: `+${fmtPct(RATES.CAM)}`,
    amount: result.employerCost,
    type: 'employer',
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="font-semibold text-gray-800 text-sm">Detaliu calcul lunar</h3>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-left px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Componentă
            </th>
            <th className="text-center px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-400 w-20">
              Cotă
            </th>
            <th className="text-right px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-400 w-32">
              RON / lună
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <TableRow key={i} row={row} />
          ))}
        </tbody>
      </table>

      {/* ── Tichete de masă ── */}
      {result.mealVouchers && (
        <>
          <div className="px-5 py-3 bg-emerald-50 border-t border-emerald-100">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
              Bonuri de masă
            </p>
          </div>
          <table className="w-full text-sm">
            <tbody>
              <TableRow
                row={{
                  label: `Valoare brută (${input.mealVouchers.workDays} zile × ${input.mealVouchers.ticketValue} RON)`,
                  amount: result.mealVouchers.grossTotal,
                  type: 'header',
                }}
              />
              <TableRow
                row={{
                  label: 'CAS — pensie',
                  sublabel: 'Scutit prin lege',
                  amount: 0,
                  pct: '0%',
                  type: 'info',
                }}
              />
              <TableRow
                row={{
                  label: 'CASS — sănătate',
                  pct: fmtPct(RATES.CASS),
                  amount: result.mealVouchers.cass,
                  type: 'ticket-deduction',
                }}
              />
              <TableRow
                row={{
                  label: 'Impozit pe venit',
                  pct: fmtPct(RATES.INCOME_TAX),
                  sublabel: `din ${fmt(result.mealVouchers.grossTotal - result.mealVouchers.cass)} RON`,
                  amount: result.mealVouchers.incomeTax,
                  type: 'ticket-deduction',
                }}
              />
              <TableRow
                row={{
                  label: 'Valoare netă tichete',
                  amount: result.mealVouchers.net,
                  type: 'ticket-total',
                }}
              />
            </tbody>
          </table>
        </>
      )}

      <div className="px-5 py-3 bg-blue-50 border-t border-blue-100 text-xs text-blue-700">
        <strong>Legislație 2026:</strong> CAS 25% · CASS 10% · Impozit 10% · CAM angajator 2,25% ·
        Tichete max 45 RON/zi · Salariu minim S1: 4.050 RON · S2: 4.325 RON
      </div>
    </div>
  );
}

function TableRow({ row }: { row: Row }) {
  if (row.type === 'header') {
    return (
      <tr className="bg-gray-50">
        <td className="px-5 py-2.5 font-semibold text-gray-800" colSpan={2}>
          {row.label}
        </td>
        <td className="px-5 py-2.5 text-right font-semibold text-gray-800 tabular-nums">
          {fmt(row.amount)}
        </td>
      </tr>
    );
  }

  if (row.type === 'total') {
    return (
      <tr className="border-t-2 border-gray-200">
        <td className="px-5 py-3 font-bold text-gray-800 text-base" colSpan={2}>
          {row.label}
        </td>
        <td className="px-5 py-3 text-right font-bold text-emerald-600 text-base tabular-nums">
          {fmt(row.amount)}
        </td>
      </tr>
    );
  }

  if (row.type === 'ticket-total') {
    return (
      <tr className="border-t-2 border-emerald-200">
        <td className="px-5 py-3 font-bold text-gray-800" colSpan={2}>
          {row.label}
        </td>
        <td className="px-5 py-3 text-right font-bold text-emerald-600 tabular-nums">
          {fmt(row.amount)}
        </td>
      </tr>
    );
  }

  if (row.type === 'employer') {
    return (
      <tr className="border-t border-dashed border-gray-200">
        <td className="px-5 py-2.5 text-amber-700">
          {row.label}
        </td>
        <td className="px-3 py-2.5 text-center text-gray-400 text-xs">{row.pct ?? '—'}</td>
        <td className="px-5 py-2.5 text-right font-semibold text-amber-600 tabular-nums">
          {fmt(row.amount)}
        </td>
      </tr>
    );
  }

  if (row.type === 'deduction' || row.type === 'ticket-deduction') {
    return (
      <tr className="border-t border-gray-50 hover:bg-gray-50/50">
        <td className="px-5 py-2.5 text-gray-600">
          {row.label}
          {row.sublabel && (
            <span className="ml-2 text-xs text-gray-400">{row.sublabel}</span>
          )}
        </td>
        <td className="px-3 py-2.5 text-center text-xs text-gray-400">{row.pct ?? '—'}</td>
        <td className="px-5 py-2.5 text-right font-medium text-red-500 tabular-nums">
          -{fmt(row.amount)}
        </td>
      </tr>
    );
  }

  // info (deducere personală, facilitate, baza impozabilă)
  return (
    <tr className="border-t border-gray-50 bg-gray-50/30">
      <td className="px-5 py-2 text-gray-500 text-xs italic" colSpan={2}>
        {row.label}
        {row.sublabel && (
          <span className="ml-2 text-gray-400">· {row.sublabel}</span>
        )}
      </td>
      <td className="px-5 py-2 text-right text-xs font-medium text-emerald-600 tabular-nums">
        {row.amount > 0 ? fmt(row.amount) : <span className="badge-green">Scutit</span>}
      </td>
    </tr>
  );
}
