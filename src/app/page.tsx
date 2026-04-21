'use client';

import { useState } from 'react';
import { Printer, Calculator, GitCompare, Info, ChevronDown, ChevronUp } from 'lucide-react';
import Link from 'next/link';
import SalaryCalculator from '@/components/SalaryCalculator';
import ComparisonView from '@/components/ComparisonView';
import AdBanner from '@/components/AdBanner';
import TxcBanner from '@/components/TxcBanner';
import { AD_SLOTS } from '@/lib/config';

type Tab = 'calculator' | 'comparator' | 'info';

export default function HomePage() {
  const [tab, setTab] = useState<Tab>('calculator');

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Header ── */}
      <header className="bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600 text-white py-5 sm:py-8 px-4 print:py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-lg sm:text-3xl font-bold tracking-tight flex items-center gap-2 leading-tight">
                🇷🇴 <span>Calcul Venit</span>
              </h1>
              <p className="mt-1 text-blue-200 text-xs sm:text-sm hidden sm:block">
                Brut ↔ Net · CAS · CASS · Impozit pe venit · Bonuri de masă · Legislație 2026
              </p>
              <p className="mt-0.5 text-blue-200 text-xs sm:hidden">
                Brut ↔ Net · CAS · CASS · Impozit 2026
              </p>
            </div>
            <div className="hidden sm:flex shrink-0 flex-col items-center gap-2 print:hidden">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20
                           border border-white/20 rounded-xl text-sm font-medium transition-colors"
              >
                <Printer size={16} />
                Export / Print
              </button>
              <a
                href="https://txc-studio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-300 hover:text-white transition-colors"
              >
                Realizat de <span className="font-semibold text-white/80 hover:text-white">TXC Studio</span>
              </a>
            </div>
          </div>

          {/* ── Tab bar ── */}
          <div className="flex gap-1 mt-4 sm:mt-6 bg-white/10 rounded-xl p-1 w-full sm:w-fit print:hidden">
            <TabBtn
              active={tab === 'calculator'}
              onClick={() => setTab('calculator')}
              icon={<Calculator size={15} />}
              label="Calculator"
            />
            <TabBtn
              active={tab === 'comparator'}
              onClick={() => setTab('comparator')}
              icon={<GitCompare size={15} />}
              label="Comparator"
            />
            <TabBtn
              active={tab === 'info'}
              onClick={() => setTab('info')}
              icon={<Info size={15} />}
              label="Legislație"
            />
          </div>
        </div>
      </header>

      {/* ── Ad — sub header ── */}
      <div className="max-w-6xl mx-auto w-full px-4 pt-4 print:hidden">
        <AdBanner slot={AD_SLOTS.topLeaderboard} format="horizontal" />
      </div>

      {/* ── Main ── */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-4" id="calculator">
        {tab === 'calculator' && (
          <>
            <SalaryCalculator />
            <div className="mt-6 print:hidden">
              <AdBanner slot={AD_SLOTS.midRectangle} format="rectangle" />
            </div>
            <FaqSection />
            <TxcBanner />
          </>
        )}
        {tab === 'comparator' && <ComparisonView />}
        {tab === 'info' && (
          <>
            <LegislationInfo />
            <div className="mt-4 print:hidden">
              <AdBanner slot={AD_SLOTS.inArticle} format="fluid" />
            </div>
          </>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 py-6 px-4 print:hidden">
        <div className="max-w-6xl mx-auto">
          <AdBanner slot={AD_SLOTS.bottomBanner} format="horizontal" className="mb-4" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
            <div className="text-center sm:text-left space-y-1">
              <p>Calculator informativ · Verificați cu un specialist contabil pentru situații specifice</p>
              <p>Legislație: Codul Fiscal, OG 16/2022, HG salariu minim 2026, Legea 165/2018</p>
            </div>
            <div className="flex gap-4 shrink-0">
              <Link href="/politica-confidentialitate" className="hover:text-gray-600 transition-colors underline underline-offset-2">
                Politică confidențialitate
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── FAQ Section ─────────────────────────────────────────────────────────────
const FAQ_ITEMS = [
  {
    q: 'Cum se calculează salariul net din brut în 2026?',
    a: 'Din salariul brut se scad: CAS 25% (pensie), CASS 10% (sănătate) și impozitul pe venit 10% aplicat pe baza impozabilă (brut − CAS − CASS − deducere personală). Fără deducere, net ≈ brut × 58,5%. Exemplu: 5.000 RON brut → 2.922,50 RON net.',
  },
  {
    q: 'Care sunt cotele CAS și CASS în 2026?',
    a: 'CAS (contribuție pensie) = 25% din brut. CASS (contribuție sănătate) = 10% din brut. Angajatorul plătește suplimentar CAM = 2,25% din brut.',
  },
  {
    q: 'Care este salariul minim în 2026?',
    a: '4.050 RON brut în semestrul I (ian–iun) și 4.325 RON brut în semestrul II (iul–dec 2026).',
  },
  {
    q: 'Cum se calculează brut din net?',
    a: 'Fără deducere personală: brut = net / 0,585. Cu deducere personală, calculul este iterativ. Calculatorul nostru rezolvă automat prin căutare binară.',
  },
  {
    q: 'Cum se impozitează bonurile de masă în 2026?',
    a: 'Scutite de CAS, dar supuse CASS 10% și impozit pe venit 10% (din valoarea netă de CASS). Valoarea maximă: 45 RON/zi lucrată. Exemplu: 20 zile × 45 RON = 900 RON brut → 729 RON net.',
  },
  {
    q: 'Ce este deducerea personală?',
    a: 'Sumă scutită de impozit, acordată la locul principal de muncă pentru salarii ≤ salariu minim + 2.000 RON. Maximul (0 persoane în întreținere) = 20% × salariu minim = 810 RON în S1 2026.',
  },
  {
    q: 'Cât costă un angajat angajatorul?',
    a: 'Costul angajatorului = salariu brut + CAM 2,25%. Exemplu: 5.000 RON brut → 5.112,50 RON cost total angajator.',
  },
  {
    q: 'S-au eliminat facilitățile fiscale IT și construcții?',
    a: 'Da. Scutirile de impozit pe venit pentru IT, construcții și agricultură au fost eliminate până în prima jumătate a anului 2025. Din 2026, toți salariații plătesc impozit 10%.',
  },
];

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="mt-8 print:hidden" aria-label="Întrebări frecvente">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Întrebări frecvente despre calculul salariului în România 2026
      </h2>
      <div className="space-y-2">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-gray-50 transition-colors"
              aria-expanded={open === i}
            >
              <span className="font-medium text-gray-800 text-sm">{item.q}</span>
              <span className="shrink-0 text-gray-400">
                {open === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>
            {open === i && (
              <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function TabBtn({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
        active ? 'bg-white text-blue-700 shadow' : 'text-white/80 hover:text-white hover:bg-white/10'
      }`}
    >
      {icon}
      <span className="sm:inline">{label}</span>
    </button>
  );
}

function LegislationInfo() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <InfoCard title="Contribuții angajat 2026" color="blue">
        <InfoRow label="CAS — Contribuția de asigurări sociale (pensie)" value="25%" />
        <InfoRow label="CASS — Contribuția de asigurări sociale de sănătate" value="10%" />
        <InfoRow label="Impozit pe venit" value="10%" note="din baza impozabilă (brut − CAS − CASS − deduceri)" />
      </InfoCard>

      <InfoCard title="Contribuții angajator 2026" color="amber">
        <InfoRow
          label="CAM — Contribuția asiguratorie pentru muncă"
          value="2,25%"
          note="din salariul brut, suportată de angajator"
        />
      </InfoCard>

      <InfoCard title="Salariu minim brut garantat 2026" color="emerald">
        <InfoRow label="Semestrul I (Ian – Iun 2026)" value="4.050 RON" />
        <InfoRow label="Semestrul II (Iul – Dec 2026)" value="4.325 RON" />
        <div className="mt-2 p-3 bg-emerald-50 rounded-lg text-sm text-emerald-800">
          <strong>Facilitate salariu minim:</strong> Angajații cu salariu minim la locul principal de
          muncă beneficiază de o sumă scutită de CAS, CASS și impozit pe venit:{' '}
          <strong>300 RON în S1</strong> și <strong>200 RON în S2</strong>.
        </div>
      </InfoCard>

      <InfoCard title="Deducere personală" color="purple">
        <p className="text-sm text-gray-600 mb-3">
          Aplicabilă doar la locul principal de muncă. Valoarea maximă se aplică pentru salarii ≤
          salariu minim și scade liniar la 0 pentru salarii ≥ salariu minim + 2.000 RON.
        </p>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-gray-200">
              <th className="pb-2 text-gray-500 font-medium">Persoane în întreținere</th>
              <th className="pb-2 text-gray-500 font-medium text-right">% din salariu minim</th>
              <th className="pb-2 text-gray-500 font-medium text-right">Max S1 (RON)</th>
              <th className="pb-2 text-gray-500 font-medium text-right">Max S2 (RON)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {[
              { dep: '0', pct: '20%', s1: '810', s2: '865' },
              { dep: '1', pct: '25%', s1: '1.012,50', s2: '1.081,25' },
              { dep: '2', pct: '30%', s1: '1.215', s2: '1.297,50' },
              { dep: '3', pct: '35%', s1: '1.417,50', s2: '1.513,75' },
              { dep: '4+', pct: '40%', s1: '1.620', s2: '1.730' },
            ].map((r) => (
              <tr key={r.dep}>
                <td className="py-2 text-gray-700">{r.dep} {r.dep === '1' ? 'persoană' : 'persoane'}</td>
                <td className="py-2 text-gray-700 text-right">{r.pct}</td>
                <td className="py-2 text-gray-700 text-right">{r.s1}</td>
                <td className="py-2 text-gray-700 text-right">{r.s2}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-gray-500">
          + 100 RON/lună per copil sub 18 ani înscris într-o formă de învățământ (deducere
          suplimentară, indiferent de nivelul salariului).
        </p>
      </InfoCard>

      <InfoCard title="Tichete de masă (bonuri) 2026" color="emerald">
        <InfoRow label="Valoare maximă / zi lucrată" value="45 RON" note="valabilă din nov 2025" />
        <InfoRow label="CAS (pensie)" value="Scutite" note="exempt complet" />
        <InfoRow label="CASS (sănătate)" value="10%" note="din valoarea brută a tichetelor" />
        <InfoRow
          label="Impozit pe venit"
          value="10%"
          note="aplicat pe valoarea netă de CASS"
        />
        <div className="mt-2 p-3 bg-emerald-50 rounded-lg text-sm text-emerald-800">
          Tichetele de masă <strong>nu intră</strong> în plafonul de 33% pentru beneficii
          extrasalariale neimpozabile. Trebuie menționate în contractul de muncă sau regulamentul
          intern și raportate în Revisal/Reges-Online.
        </div>
      </InfoCard>

      <div className="text-xs text-gray-400 text-center py-4">
        Surse: Codul Fiscal actualizat, OG 16/2022, HG nr. 1/2026, Legea 165/2018 · Ultima
        actualizare: Aprilie 2026
      </div>
    </div>
  );
}

function InfoCard({
  title,
  color,
  children,
}: {
  title: string;
  color: 'blue' | 'amber' | 'emerald' | 'purple';
  children: React.ReactNode;
}) {
  const colors = {
    blue: 'border-blue-200 bg-blue-50/50',
    amber: 'border-amber-200 bg-amber-50/50',
    emerald: 'border-emerald-200 bg-emerald-50/50',
    purple: 'border-purple-200 bg-purple-50/50',
  };
  const headerColors = {
    blue: 'text-blue-700',
    amber: 'text-amber-700',
    emerald: 'text-emerald-700',
    purple: 'text-purple-700',
  };
  return (
    <div className={`rounded-2xl border-2 ${colors[color]} p-5`}>
      <h2 className={`font-bold text-base mb-4 ${headerColors[color]}`}>{title}</h2>
      {children}
    </div>
  );
}

function InfoRow({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="flex justify-between items-start py-2 border-b border-gray-100 last:border-0">
      <div>
        <span className="text-sm text-gray-700">{label}</span>
        {note && <p className="text-xs text-gray-400 mt-0.5">{note}</p>}
      </div>
      <span className="font-bold text-gray-800 text-sm ml-4 shrink-0">{value}</span>
    </div>
  );
}
