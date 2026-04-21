'use client';

import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { useState } from 'react';
import { SalaryInput, PERIODS, MAX_TICKET_VALUE, Period } from '@/lib/salary';

interface Props {
  input: SalaryInput;
  onUpdate: (updates: Partial<SalaryInput>) => void;
  label?: string; // optional override for the title (used in comparator)
}

export default function SalaryForm({ input, onUpdate, label }: Props) {
  const [mealOpen, setMealOpen] = useState(input.mealVouchers.enabled);

  function updateMV(updates: Partial<SalaryInput['mealVouchers']>) {
    onUpdate({ mealVouchers: { ...input.mealVouchers, ...updates } });
  }

  function toggleMeal() {
    const next = !input.mealVouchers.enabled;
    setMealOpen(next);
    updateMV({ enabled: next });
  }

  const cfg = PERIODS[input.period];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-5 print:hidden">
      {label && (
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{label}</p>
      )}

      {/* ── Perioadă ── */}
      <div>
        <label className="field-label">Perioadă 2026</label>
        <div className="grid grid-cols-2 gap-2 mt-1">
          {(Object.keys(PERIODS) as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => onUpdate({ period: p })}
              className={`period-btn ${input.period === p ? 'period-btn-active' : 'period-btn-inactive'}`}
            >
              <span className="font-bold text-base">{p}</span>
              <span className="text-xs opacity-70 leading-tight">
                {p === 'S1' ? 'Ian – Iun 2026' : 'Iul – Dec 2026'}
              </span>
              <span className="text-xs font-semibold">
                {PERIODS[p].minWage.toLocaleString('ro-RO')} RON
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Salariu ── */}
      <div>
        <label className="field-label">
          {input.mode === 'brut-net' ? 'Salariu Brut lunar' : 'Salariu Net lunar'}
        </label>
        <div className="relative mt-1">
          <input
            type="number"
            min={0}
            step={50}
            value={input.salary || ''}
            onChange={(e) => onUpdate({ salary: parseFloat(e.target.value) || 0 })}
            className="salary-input"
            placeholder="ex: 5000"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400 pointer-events-none">
            RON
          </span>
        </div>
      </div>

      {/* ── Opțiuni în grid ── */}
      <div className="grid grid-cols-2 gap-3 items-end">
        <div>
          <label className="field-label">Persoane în întreținere</label>
          <select
            value={input.dependents}
            onChange={(e) => onUpdate({ dependents: parseInt(e.target.value) })}
            className="select-field mt-1"
          >
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n === 4 ? '4+' : n} {n === 1 ? 'persoană' : 'persoane'}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label">
            Copii în școală
            <span className="ml-1 text-blue-500 font-normal normal-case tracking-normal">(+100 RON)</span>
          </label>
          <select
            value={input.childrenInSchool}
            onChange={(e) => onUpdate({ childrenInSchool: parseInt(e.target.value) })}
            className="select-field mt-1"
          >
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n === 4 ? '4+' : n} {n === 1 ? 'copil' : 'copii'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Toggle-uri ── */}
      <div className="space-y-2">
        <label className="toggle-row">
          <input
            type="checkbox"
            checked={input.isPrimaryJob}
            onChange={(e) => onUpdate({ isPrimaryJob: e.target.checked })}
            className="toggle-checkbox"
          />
          <span className="toggle-text">Loc principal de muncă</span>
          <span className="ml-auto text-xs text-gray-400 font-normal hidden sm:inline">Deducere personală</span>
        </label>

        <label className="toggle-row">
          <input
            type="checkbox"
            checked={input.minWageFacility}
            onChange={(e) => onUpdate({ minWageFacility: e.target.checked })}
            className="toggle-checkbox"
          />
          <span className="toggle-text">Facilitate salariu minim</span>
          <span className="ml-auto text-xs font-semibold text-emerald-600">
            -{cfg.facility} RON scutiți
          </span>
        </label>
      </div>

      {/* ── Bonuri de masă ── */}
      <div className="border border-gray-100 rounded-xl overflow-hidden">
        <button
          onClick={toggleMeal}
          className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
        >
          <input
            type="checkbox"
            checked={input.mealVouchers.enabled}
            onChange={toggleMeal}
            onClick={(e) => e.stopPropagation()}
            className="toggle-checkbox"
          />
          <span className="font-medium text-sm text-gray-700">Bonuri de masă (tichete)</span>
          <span className="ml-auto text-gray-400">
            {mealOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </button>

        {mealOpen && (
          <div className="p-4 space-y-3 border-t border-gray-100">
            <div className="grid grid-cols-2 gap-3 items-end">
              <div>
                <label className="field-label">Zile lucrate / lună</label>
                <input
                  type="number"
                  min={1}
                  max={23}
                  value={input.mealVouchers.workDays}
                  onChange={(e) => updateMV({ workDays: Math.min(Math.max(parseInt(e.target.value) || 1, 1), 23) })}
                  className="salary-input mt-1"
                />
              </div>
              <div>
                <label className="field-label">
                  Valoare / tichet
                  <span className="ml-1 text-orange-500">(max {MAX_TICKET_VALUE} RON)</span>
                </label>
                <div className="relative mt-1">
                  <input
                    type="number"
                    min={1}
                    max={MAX_TICKET_VALUE}
                    value={input.mealVouchers.ticketValue}
                    onChange={(e) =>
                      updateMV({
                        ticketValue: Math.min(
                          parseFloat(e.target.value) || 1,
                          MAX_TICKET_VALUE,
                        ),
                      })
                    }
                    className="salary-input"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400 pointer-events-none">
                    RON
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-blue-700">
              <Info size={14} className="shrink-0 mt-0.5" />
              <div>
                <strong>Impozitare 2026:</strong> Scutite de CAS (25%), dar supuse CASS (10%)
                și impozit pe venit (10% din valoarea netă de CASS).
                Valoare max legală: <strong>{MAX_TICKET_VALUE} RON/zi lucrată</strong>.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
