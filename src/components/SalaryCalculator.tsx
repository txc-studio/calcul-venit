'use client';

import { useMemo, useState } from 'react';
import { SalaryInput, SalaryResult, calculate, CalculationMode } from '@/lib/salary';
import SalaryForm from './SalaryForm';
import ResultsSummary from './ResultsSummary';
import BreakdownTable from './BreakdownTable';
import AnnualSummary from './AnnualSummary';

const DEFAULT_INPUT: SalaryInput = {
  salary: 5000,
  mode: 'brut-net',
  period: 'S1',
  dependents: 0,
  childrenInSchool: 0,
  isPrimaryJob: true,
  minWageFacility: false,
  mealVouchers: { enabled: false, workDays: 20, ticketValue: 45 },
};

interface Props {
  formLabel?: string;
}

export default function SalaryCalculator({ formLabel }: Props) {
  const [input, setInput] = useState<SalaryInput>(DEFAULT_INPUT);

  const result: SalaryResult | null = useMemo(() => {
    if (!input.salary || input.salary <= 0) return null;
    return calculate(input);
  }, [input]);

  function update(updates: Partial<SalaryInput>) {
    setInput((prev) => ({ ...prev, ...updates }));
  }

  return (
    <div className="space-y-4">
      {/* ── Mode toggle ── */}
      <div className="flex bg-white rounded-xl shadow-sm border border-gray-100 p-1 gap-1 print:hidden">
        {(['brut-net', 'net-brut'] as CalculationMode[]).map((m) => (
          <button
            key={m}
            onClick={() => update({ mode: m })}
            className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${
              input.mode === m
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {m === 'brut-net' ? '⬇ Brut → Net' : '⬆ Net → Brut'}
          </button>
        ))}
      </div>

      {/* ── Layout ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Form */}
        <div className="xl:col-span-2">
          <SalaryForm input={input} onUpdate={update} label={formLabel} />
        </div>

        {/* Results */}
        <div className="xl:col-span-3 space-y-4">
          {result ? (
            <>
              <ResultsSummary result={result} />
              <BreakdownTable result={result} input={input} />
              <AnnualSummary result={result} />
            </>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center text-gray-400">
              <p className="text-4xl mb-3">🧮</p>
              <p className="font-medium">Introdu un salariu pentru a vedea calculul</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
