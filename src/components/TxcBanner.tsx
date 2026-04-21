import { ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    num: '01',
    cat: 'Website',
    title: 'Site de prezentare',
    sub: 'landing page',
    desc: 'Un site de prezentare este pagina ta online unde clienții te găsesc, înțeleg ce faci și te contactează. Practic, vitrina ta pe internet.',
    desc2: 'Design, dezvoltare și lansare. Optimizat pentru conversii, rapid pe mobil, gata să aducă clienți din prima zi.',
  },
  {
    num: '02',
    cat: 'SEO',
    title: 'Vizibilitate locală',
    desc: 'Audit, strategie și implementare. Clienții care caută ce oferi tu să te găsească primul, nu concurentul.',
    highlight: true,
  },
  {
    num: '03',
    cat: 'GEO',
    title: 'Prezență în AI Search',
    desc: 'Optimizare pentru ChatGPT, Perplexity și Google AI Overview. Fii acolo înaintea altora când AI-ul recomandă.',
  },
  {
    num: '04',
    cat: 'AI Avatar',
    title: 'Reprezentant virtual',
    desc: 'Un avatar video AI care vorbește pentru brandul tău 24/7. Ideal pentru social media și onboarding clienți.',
  },
  {
    num: '05',
    cat: 'Audit',
    title: 'Diagnosticare digitală',
    desc: 'Analiză completă a prezenței tale online: website, SEO, concurență și oportunități neatinse.',
  },
];

export default function TxcBanner() {
  return (
    <section className="mt-10 print:hidden" aria-label="TXC Studio — servicii digitale">
      {/* Intro */}
      <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#c47a3a] mb-1">
            Partener recomandat
          </p>
          <h2 className="text-xl font-bold text-gray-800">
            Ai nevoie de prezență digitală?
          </h2>
        </div>
        <p className="text-sm text-gray-500 sm:text-right max-w-xs">
          Calculatorul acesta a fost construit de{' '}
          <a
            href="https://txc-studio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gray-700 hover:text-[#c47a3a] transition-colors"
          >
            TXC Studio
          </a>
          .
        </p>
      </div>

      {/* Grid */}
      <a
        href="https://txc-studio.com"
        target="_blank"
        rel="noopener noreferrer"
        className="block group"
        aria-label="Vizitează TXC Studio"
      >
        <div
          className="
            rounded-2xl overflow-hidden border border-[#e8e0d8]
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            divide-y divide-[#e8e0d8] sm:divide-x sm:divide-y-0 lg:divide-x lg:divide-y-0
            bg-[#f5f0eb]
            group-hover:border-[#c47a3a] transition-colors duration-300
          "
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          {SERVICES.map((s) => (
            <ServiceCell key={s.num} {...s} />
          ))}

          {/* CTA card */}
          <div
            className="
              bg-[#2a2118] text-white p-6 sm:p-8 flex flex-col justify-between
              min-h-[200px] lg:min-h-0
            "
          >
            <p
              className="text-xs font-sans font-semibold uppercase tracking-widest text-[#c47a3a] mb-4"
            >
              Nu știi de unde să începi?
            </p>
            <div className="flex-1">
              <h3
                className="text-2xl font-bold leading-snug mb-3"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                Hai să vorbim<br />30 de minute
              </h3>
              <p className="text-sm text-[#b0a090] leading-relaxed">
                O discuție gratuită în care analizăm împreună situația ta și îți spunem clar ce
                are sens.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm font-sans font-semibold text-white group-hover:text-[#c47a3a] transition-colors">
              Rezervă acum
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </a>
    </section>
  );
}

function ServiceCell({
  num,
  cat,
  title,
  sub,
  desc,
  desc2,
  highlight,
}: {
  num: string;
  cat: string;
  title: string;
  sub?: string;
  desc: string;
  desc2?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-6 sm:p-8 flex flex-col gap-3 ${
        highlight ? 'bg-[#edeae5]' : 'bg-[#f5f0eb]'
      }`}
    >
      <p className="text-xs font-sans font-semibold uppercase tracking-widest text-[#c47a3a]">
        {num} · {cat}
      </p>
      <h3 className="text-xl font-bold text-[#1a1612] leading-tight">
        {title}
        {sub && (
          <span className="font-normal text-[#7a6f65]"> · {sub}</span>
        )}
      </h3>
      <p className="text-sm text-[#5a5048] leading-relaxed font-sans">{desc}</p>
      {desc2 && (
        <p className="text-sm text-[#7a6f65] leading-relaxed font-sans">{desc2}</p>
      )}
    </div>
  );
}
