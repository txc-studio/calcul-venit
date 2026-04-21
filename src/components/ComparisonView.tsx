'use client';

import { useMemo, useState } from 'react';
import { SalaryInput, SalaryResult, calculate, CalculationMode, fmt } from '@/lib/salary';
import SalaryForm from './SalaryForm';
import ResultsSummary from './ResultsSummary';
import BreakdownTable from './BreakdownTable';
import AnnualSummary from './AnnualSummary';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const DEFAULT_A: SalaryInput = {
  salary: 5000,
  mode: 'brut-net',
  period: 'S1',
  dependents: 0,
  childrenInSchool: 0,
  isPrimaryJob: true,
  minWageFacility: false,
  mealVouchers: { enabled: false, workDays: 20, ticketValue: 45 },
};

const DEFAULT_B: SalaryInput = {
  ...DEFAULT_A,
  salary: 7000,
};

export default function ComparisonView() {
  const [inputA, setInputA] = useState<SalaryInput>(DEFAULT_A);
  const [inputB, setInputB] = useState<SalaryInput>(DEFAULT_B);
  const [expandA, setExpandA] = useState(false);
  const [expandB, setExpandB] = useState(false);

  const resultA = useMemo(
    () => (inputA.salary > 0 ? calculate(inputA) : null),
    [inputA],
  );
  const resultB = useMemo(
    () => (inputB.salary > 0 ? calculate(inputB) : null),
    [inputB],
  );

  function updateA(u: Partial<SalaryInput>) {
    setInputA((p) => ({ ...p, ...u }));
  }
  function updateB(u: Partial<SalaryInput>) {
    setInputB((p) => ({ ...p, ...u }));
  }

  return (
    <div className="space-y-6">
      {/* ── Două coloane cu forms ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Salariu A */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold shrink-0">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Salariu A
            </span>
            <ModeToggle mode={inputA.mode} onChange={(m) => updateA({ mode: m })} />
          </div>
          <SalaryForm input={inputA} onUpdate={updateA} />
          {resultA && (
            <div>
              <button
                onClick={() => setExpandA((v) => !v)}
                className="text-xs text-blue-600 hover:underline mb-2"
              >
                {expandA ? 'Ascunde detalii' : 'Vezi detalii complete'}
              </button>
              {expandA && (
                <div className="space-y-3">
                  <BreakdownTable result={resultA} input={inputA} />
                  <AnnualSummary result={resultA} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Salariu B */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Salariu B
            </span>
            <ModeToggle mode={inputB.mode} onChange={(m) => updateB({ mode: m })} />
          </div>
          <SalaryForm input={inputB} onUpdate={updateB} />
          {resultB && (
            <div>
              <button
                onClick={() => setExpandB((v) => !v)}
                className="text-xs text-emerald-600 hover:underline mb-2"
              >
                {expandB ? 'Ascunde detalii' : 'Vezi detalii complete'}
              </button>
              {expandB && (
                <div className="space-y-3">
                  <BreakdownTable result={resultB} input={inputB} />
                  <AnnualSummary result={resultB} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Rezumat comparativ ── */}
      {resultA && resultB && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
            <h3 className="font-semibold text-gray-800">Diferențe A → B</h3>
            <p className="text-xs text-gray-400 mt-0.5">Pozitiv = B este mai mare</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-0 divide-x divide-y divide-gray-100">
            <CompareCell
              label="Net lunar"
              a={resultA.net}
              b={resultB.net}
              colorA="text-blue-600"
              colorB="text-emerald-600"
            />
            <CompareCell
              label="Brut lunar"
              a={resultA.gross}
              b={resultB.gross}
              colorA="text-blue-600"
              colorB="text-emerald-600"
            />
            <CompareCell
              label="Cost angajator / lună"
              a={resultA.employerCost}
              b={resultB.employerCost}
              colorA="text-blue-600"
              colorB="text-emerald-600"
            />
            <CompareCell
              label="CAS lunar"
              a={resultA.cas}
              b={resultB.cas}
              colorA="text-blue-600"
              colorB="text-emerald-600"
            />
            <CompareCell
              label="CASS lunar"
              a={resultA.cass}
              b={resultB.cass}
              colorA="text-blue-600"
              colorB="text-emerald-600"
            />
            <CompareCell
              label="Impozit lunar"
              a={resultA.incomeTax}
              b={resultB.incomeTax}
              colorA="text-blue-600"
              colorB="text-emerald-600"
            />
            <CompareCell
              label="Net anual"
              a={resultA.annual.net}
              b={resultB.annual.net}
              colorA="text-blue-600"
              colorB="text-emerald-600"
              isBold
            />
            <CompareCell
              label="Total net anual (cu tichete)"
              a={resultA.annual.totalNet}
              b={resultB.annual.totalNet}
              colorA="text-blue-600"
              colorB="text-emerald-600"
              isBold
            />
            <CompareCell
              label="Cost angajator / an"
              a={resultA.annual.employerCost}
              b={resultB.annual.employerCost}
              colorA="text-blue-600"
              colorB="text-emerald-600"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function ModeToggle({
  mode,
  onChange,
}: {
  mode: CalculationMode;
  onChange: (m: CalculationMode) => void;
}) {
  return (
    <div className="flex bg-gray-100 rounded-lg p-0.5 gap-0.5 text-xs">
      {(['brut-net', 'net-brut'] as CalculationMode[]).map((m) => (
        <button
          key={m}
          onClick={() => onChange(m)}
          className={`px-2.5 py-1 rounded-md font-medium transition-all ${
            mode === m ? 'bg-white shadow text-gray-800' : 'text-gray-500'
          }`}
        >
          {m === 'brut-net' ? 'B→N' : 'N→B'}
        </button>
      ))}
    </div>
  );
}

function CompareCell({
  label,
  a,
  b,
  colorA,
  colorB,
  isBold,
}: {
  label: string;
  a: number;
  b: number;
  colorA: string;
  colorB: string;
  isBold?: boolean;
}) {
  const diff = b - a;
  const pct = a !== 0 ? ((diff / Math.abs(a)) * 100) : 0;

  return (
    <div className={`p-4 ${isBold ? 'bg-gray-50' : ''}`}>
      <p className="text-xs text-gray-400 mb-2">{label}</p>
      <div className="flex gap-3 items-end mb-2">
        <div>
          <p className="text-xs text-gray-400">A</p>
          <p className={`font-semibold tabular-nums ${colorA} ${isBold ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'}`}>
            {fmt(a)}
          </p>
        </div>
        <span className="text-gray-300 text-lg mb-0.5">→</span>
        <div>
          <p className="text-xs text-gray-400">B</p>
          <p className={`font-semibold tabular-nums ${colorB} ${isBold ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'}`}>
            {fmt(b)}
          </p>
        </div>
      </div>
      <DiffBadge diff={diff} pct={pct} />
    </div>
  );
}

function DiffBadge({ diff, pct }: { diff: number; pct: number }) {
  if (Math.abs(diff) < 0.01) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-gray-400">
        <Minus size={12} /> egal
      </span>
    );
  }
  const positive = diff > 0;
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
        positive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'
      }`}
    >
      {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
      {positive ? '+' : ''}{fmt(diff)} RON ({pct > 0 ? '+' : ''}{pct.toFixed(1)}%)
    </span>
  );
}
