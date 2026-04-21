// ─────────────────────────────────────────────────────────────────────────────
// Legislație aplicabilă: Codul Fiscal România, OG 16/2022 și actualizări 2026
// Salariu minim: HG nr. 1/2026 (S1: 4.050 RON), HG nr. xx/2026 (S2: 4.325 RON)
// Tichete de masă: Legea 165/2018, valoare max 45 RON/zi (nov 2025 – ?)
// ─────────────────────────────────────────────────────────────────────────────

export const RATES = {
  CAS: 0.25,        // Contribuția de asigurări sociale (pensie) – salariat
  CASS: 0.10,       // Contribuția de asigurări sociale de sănătate – salariat
  INCOME_TAX: 0.10, // Impozit pe venit
  CAM: 0.0225,      // Contribuția asiguratorie pentru muncă – angajator
} as const;

export const PERIODS = {
  S1: {
    label: 'S1 2026 (Ian – Iun)',
    minWage: 4050,
    facility: 300, // RON scutiți de CAS/CASS/impozit pentru salariul minim
  },
  S2: {
    label: 'S2 2026 (Iul – Dec)',
    minWage: 4325,
    facility: 200,
  },
} as const;

export const MAX_TICKET_VALUE = 45; // RON / zi lucrată

export type Period = keyof typeof PERIODS;
export type CalculationMode = 'brut-net' | 'net-brut';

export interface MealVoucherInput {
  enabled: boolean;
  workDays: number;
  ticketValue: number;
}

export interface SalaryInput {
  salary: number;
  mode: CalculationMode;
  period: Period;
  dependents: number;       // 0–4+ persoane în întreținere (deducere personală)
  childrenInSchool: number; // 0–4+ copii sub 18 ani în școală (+100 RON/copil)
  isPrimaryJob: boolean;    // loc principal de muncă (deducere personală se aplică doar aici)
  minWageFacility: boolean; // facilitate fiscală salariu minim
  mealVouchers: MealVoucherInput;
}

export interface MealVoucherResult {
  grossTotal: number;
  cass: number;
  incomeTax: number;
  net: number;
  deductions: number;
}

export interface SalaryResult {
  gross: number;
  effectiveGross: number;
  facilityAmount: number;
  cas: number;
  cass: number;
  personalDeduction: number;
  childrenDeduction: number;
  taxableIncome: number;
  incomeTax: number;
  net: number;
  employerCam: number;
  employerCost: number;
  mealVouchers: MealVoucherResult | null;
  totalNet: number;
  annual: AnnualResult;
}

export interface AnnualResult {
  gross: number;
  net: number;
  cas: number;
  cass: number;
  incomeTax: number;
  employerCost: number;
  totalNet: number;
  mealVouchersNet: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Deducere personală (Art. 77, Codul Fiscal)
// Aplicabilă doar la locul principal de muncă.
// Valoarea maximă: (20% + dependenți×5%) × salariu minim
// Scade liniar la 0 pe intervalul [salariu minim, salariu minim + 2000 RON]
// ─────────────────────────────────────────────────────────────────────────────
function calcPersonalDeduction(
  gross: number,
  dependents: number,
  isPrimaryJob: boolean,
  period: Period,
): number {
  if (!isPrimaryJob) return 0;

  const { minWage } = PERIODS[period];
  const threshold = minWage + 2000;
  const clampedDeps = Math.min(dependents, 4);
  const pct = 0.20 + clampedDeps * 0.05;
  const maxDP = pct * minWage;

  if (gross <= minWage) return maxDP;
  if (gross >= threshold) return 0;
  return maxDP * (threshold - gross) / 2000;
}

// ─────────────────────────────────────────────────────────────────────────────
// Calcul Brut → Net
// ─────────────────────────────────────────────────────────────────────────────
function calcFromGross(input: Omit<SalaryInput, 'mode'> & { salary: number }): SalaryResult {
  const {
    salary: gross,
    period,
    dependents,
    childrenInSchool,
    isPrimaryJob,
    minWageFacility,
    mealVouchers,
  } = input;

  // Facilitate fiscală salariu minim:
  // suma facilityAmount este exclusă din baza de calcul CAS/CASS/impozit
  let facilityAmount = 0;
  let effectiveGross = gross;
  if (minWageFacility && isPrimaryJob) {
    facilityAmount = PERIODS[period].facility;
    effectiveGross = Math.max(0, gross - facilityAmount);
  }

  // Contribuții angajat (pe baza efectivă)
  const cas = RATES.CAS * effectiveGross;
  const cass = RATES.CASS * effectiveGross;

  // Deducere personală – pragul se calculează pe brut original
  const personalDeduction = calcPersonalDeduction(gross, dependents, isPrimaryJob, period);

  // Deducere suplimentară copii sub 18 ani în formă de învățământ
  const childrenDeduction = isPrimaryJob ? Math.min(childrenInSchool, 4) * 100 : 0;

  // Baza impozabilă
  const taxableIncome = Math.max(
    0,
    effectiveGross - cas - cass - personalDeduction - childrenDeduction,
  );

  // Impozit pe venit 10%
  const incomeTax = RATES.INCOME_TAX * taxableIncome;

  // Salariu net din contract
  const net = gross - cas - cass - incomeTax;

  // Cost angajator
  const employerCam = RATES.CAM * gross;
  const employerCost = gross + employerCam;

  // ─── Tichete de masă ───────────────────────────────────────────────────────
  // Scutite de CAS (25%)
  // Supuse CASS (10%) și impozit pe venit (10% aplicat pe valoarea netă de CASS)
  let mvResult: MealVoucherResult | null = null;
  if (mealVouchers.enabled && mealVouchers.workDays > 0) {
    const ticketVal = Math.min(mealVouchers.ticketValue, MAX_TICKET_VALUE);
    const mvGross = mealVouchers.workDays * ticketVal;
    const mvCass = RATES.CASS * mvGross;
    const mvTax = RATES.INCOME_TAX * (mvGross - mvCass);
    const mvNet = mvGross - mvCass - mvTax;
    mvResult = {
      grossTotal: mvGross,
      cass: mvCass,
      incomeTax: mvTax,
      net: mvNet,
      deductions: mvCass + mvTax,
    };
  }

  const totalNet = net + (mvResult?.net ?? 0);

  // Totaluri anuale (× 12 luni)
  const annual: AnnualResult = {
    gross: gross * 12,
    net: net * 12,
    cas: cas * 12,
    cass: cass * 12,
    incomeTax: incomeTax * 12,
    employerCost: employerCost * 12,
    totalNet: totalNet * 12,
    mealVouchersNet: (mvResult?.net ?? 0) * 12,
  };

  return {
    gross,
    effectiveGross,
    facilityAmount,
    cas,
    cass,
    personalDeduction,
    childrenDeduction,
    taxableIncome,
    incomeTax,
    net,
    employerCam,
    employerCost,
    mealVouchers: mvResult,
    totalNet,
    annual,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Calcul Net → Brut (căutare binară)
// ─────────────────────────────────────────────────────────────────────────────
function calcFromNet(input: Omit<SalaryInput, 'mode'> & { salary: number }): SalaryResult {
  const targetNet = input.salary;
  let lo = targetNet;
  let hi = targetNet / 0.50 + 2000; // limita superioară generoasă

  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    const res = calcFromGross({ ...input, salary: mid });
    if (res.net < targetNet) {
      lo = mid;
    } else {
      hi = mid;
    }
    if (Math.abs(res.net - targetNet) < 0.0001) break;
  }

  return calcFromGross({ ...input, salary: (lo + hi) / 2 });
}

// ─────────────────────────────────────────────────────────────────────────────
// Export principal
// ─────────────────────────────────────────────────────────────────────────────
export function calculate(input: SalaryInput): SalaryResult {
  if (input.mode === 'brut-net') {
    return calcFromGross(input);
  }
  return calcFromNet(input);
}

// ─────────────────────────────────────────────────────────────────────────────
// Utilitare formatare
// ─────────────────────────────────────────────────────────────────────────────
export function fmt(n: number, decimals = 2): string {
  return n.toLocaleString('ro-RO', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtPct(rate: number): string {
  return (rate * 100).toFixed(2).replace('.00', '') + '%';
}
