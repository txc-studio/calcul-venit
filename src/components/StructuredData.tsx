// Server component — fără 'use client', randare pe server pentru SEO/GEO
import { SITE_URL, SITE_NAME } from '@/lib/config';

const faqItems = [
  {
    q: 'Cum se calculează salariul net din brut în România în 2026?',
    a: 'Salariul net se obține scăzând din salariul brut: CAS 25% (contribuție pensie), CASS 10% (contribuție sănătate) și impozitul pe venit 10% aplicat pe baza impozabilă (brut − CAS − CASS − deducere personală). Fără deducere personală, net ≈ brut × 58,5%. Exemplu: 5.000 RON brut → 1.250 RON CAS + 500 RON CASS + 327,50 RON impozit = 2.922,50 RON net.',
  },
  {
    q: 'Care sunt cotele CAS și CASS în 2026?',
    a: 'În 2026, contribuțiile obligatorii ale salariatului sunt: CAS (Contribuția de Asigurări Sociale — pensie) = 25% din salariul brut; CASS (Contribuția de Asigurări Sociale de Sănătate) = 10% din salariul brut. Angajatorul plătește suplimentar CAM (Contribuția Asiguratorie pentru Muncă) = 2,25% din salariul brut.',
  },
  {
    q: 'Care este salariul minim în România în 2026?',
    a: 'Salariul minim brut garantat în plată în 2026 este de 4.050 RON în semestrul I (ianuarie–iunie 2026) și de 4.325 RON în semestrul II (iulie–decembrie 2026), conform hotărârilor de guvern în vigoare.',
  },
  {
    q: 'Ce este deducerea personală și cine beneficiază de ea?',
    a: 'Deducerea personală este o sumă scutită de impozit pe venit, acordată salariaților la locul principal de muncă al căror salariu brut nu depășește salariul minim + 2.000 RON (adică 6.050 RON în S1 2026). Valoarea maximă (pentru 0 persoane în întreținere) este 20% din salariul minim = 810 RON (S1 2026). Scade liniar la 0 pe intervalul [salariu minim, salariu minim + 2.000 RON]. Cu persoane în întreținere, procentul crește cu 5% per persoană (max 40% pentru 4+ persoane).',
  },
  {
    q: 'Cum se impozitează bonurile de masă (tichetele) în 2026?',
    a: 'Bonurile de masă sunt scutite de CAS (25%), dar sunt supuse CASS (10%) și impozitului pe venit (10% aplicat pe valoarea netă de CASS). Valoarea maximă legală este 45 RON per zi lucrată (începând cu noiembrie 2025). Exemplu: 20 zile × 45 RON = 900 RON brut → CASS 90 RON + impozit 81 RON = net 729 RON.',
  },
  {
    q: 'Cât costă un angajat angajatorul în 2026?',
    a: 'Costul total al angajatorului este salariul brut + CAM 2,25%. Exemplu: salariu brut 5.000 RON → cost angajator = 5.112,50 RON/lună. CAM (Contribuția Asiguratorie pentru Muncă) se calculează și se virează de angajator, fără a apărea pe fluturaș.',
  },
  {
    q: 'Cum se calculează brutul din net în 2026?',
    a: 'Formula directă (fără deducere personală): Brut = Net / 0,585. Cu deducere personală: Brut = (Net − 0,10 × Deducere) / 0,585. Pentru calcule precise cu deducere personală variabilă, este necesară o rezolvare iterativă (căutare binară), cum face și calculatorul nostru.',
  },
  {
    q: 'Ce este facilitatea fiscală pentru salariul minim?',
    a: 'Angajații care câștigă salariul minim la locul principal de muncă beneficiază de o facilitate fiscală: 300 RON sunt scutiți de CAS, CASS și impozit pe venit în semestrul I 2026 (4.050 RON salariu minim), respectiv 200 RON în semestrul II 2026 (4.325 RON salariu minim). Această facilitate crește salariul net net cu aproximativ 124 RON/lună.',
  },
  {
    q: 'Ce contribuții sociale plătesc salariații în 2026?',
    a: 'Salariații din România plătesc în 2026 trei contribuții: (1) CAS 25% din brut — contribuție la sistemul de pensii; (2) CASS 10% din brut — contribuție la asigurările de sănătate; (3) Impozit pe venit 10% din baza impozabilă. Total rețineri ≈ 41,5% din brut (fără deducere personală).',
  },
  {
    q: 'Sunt eliminăte facilitățile fiscale pentru IT și construcții în 2026?',
    a: 'Da. Facilitățile fiscale (scutirea de impozit pe venit) pentru sectoarele IT, construcții și agricultură au fost eliminate până în prima jumătate a anului 2025. Începând cu 2026, toți salariații din aceste sectoare plătesc impozit pe venit 10% ca orice alt angajat.',
  },
];

const schemas = [
  // ── WebApplication ──────────────────────────────────────────────────────────
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Calcul Venit 2026',
    alternateName: ['Calculator Salariu Net', 'Calculator Salarii România 2026', 'Calculator Brut Net România'],
    description:
      'Calculator gratuit pentru calculul salariului net din brut și brut din net în România 2026. Include CAS, CASS, impozit pe venit, deducere personală, bonuri de masă și comparator de salarii.',
    url: SITE_URL,
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'SalaryCalculator',
    operatingSystem: 'Web',
    inLanguage: 'ro-RO',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
    featureList: [
      'Calcul salariu net din brut',
      'Calcul salariu brut din net',
      'CAS 25% — contribuție pensie',
      'CASS 10% — contribuție sănătate',
      'Impozit pe venit 10%',
      'Deducere personală automată',
      'Calcul bonuri de masă',
      'Comparator două salarii',
      'Totaluri anuale',
      'Legislație 2026 actualizată',
    ],
    screenshot: `${SITE_URL}/og-image.png`,
    datePublished: '2026-01-01',
    dateModified: new Date().toISOString().split('T')[0],
    keywords:
      'calculator salariu net, calculator salariu brut, CAS CASS 2026, impozit pe venit, salariu minim 2026',
  },

  // ── Organization ────────────────────────────────────────────────────────────
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'Platformă online gratuită pentru calculul salariilor nete și brute în România, actualizată cu legislația fiscală 2026.',
    inLanguage: 'ro-RO',
  },

  // ── WebSite + SearchAction ───────────────────────────────────────────────────
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'ro-RO',
    description: 'Calculator salarii România 2026 — brut la net, net la brut, bonuri de masă, comparator.',
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  },

  // ── FAQPage ─────────────────────────────────────────────────────────────────
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },

  // ── HowTo — cum se folosește calculatorul ───────────────────────────────────
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Cum calculezi venitul net din brut în România 2026',
    description:
      'Ghid pas cu pas pentru calculul salariului net din brut folosind calculatorul online.',
    inLanguage: 'ro-RO',
    totalTime: 'PT1M',
    tool: [{ '@type': 'HowToTool', name: 'Calculator Salarii România 2026', url: SITE_URL }],
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Selectează perioada',
        text: 'Alege semestrul (S1 sau S2 2026) pentru salariul minim corect: 4.050 RON (ian–iun) sau 4.325 RON (iul–dec).',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Introdu salariul brut',
        text: 'Tastează salariul brut lunar în câmpul „Salariu Brut lunar" sau comută pe „Net → Brut" dacă știi salariul net.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Completează opțiunile',
        text: 'Alege numărul de persoane în întreținere și copii în școală pentru deducerea personală. Bifează „Loc principal de muncă" dacă acesta este locul tău principal.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Adaugă bonuri de masă (opțional)',
        text: 'Bifează „Bonuri de masă" și introdu numărul de zile lucrate și valoarea per tichet (max 45 RON/zi în 2026).',
      },
      {
        '@type': 'HowToStep',
        position: 5,
        name: 'Citește rezultatul',
        text: 'Calculatorul afișează instant salariul net, salariul brut, costul angajatorului și detaliul complet al reținerilor.',
      },
    ],
  },

  // ── BreadcrumbList ──────────────────────────────────────────────────────────
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Acasă', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Calculator Salarii 2026',
        item: `${SITE_URL}/#calculator`,
      },
    ],
  },

  // ── SpecialAnnouncement / Dataset cu valorile cheie ─────────────────────────
  {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Cote fiscale salarii România 2026',
    description: 'Cotele contribuțiilor sociale și fiscale aplicabile salariilor din România în 2026.',
    inLanguage: 'ro-RO',
    url: `${SITE_URL}/#legislatie`,
    creator: { '@type': 'Organization', name: SITE_NAME },
    dateModified: '2026-01-01',
    variableMeasured: [
      { '@type': 'PropertyValue', name: 'CAS (pensie) — salariat', value: '25%' },
      { '@type': 'PropertyValue', name: 'CASS (sănătate) — salariat', value: '10%' },
      { '@type': 'PropertyValue', name: 'Impozit pe venit', value: '10%' },
      { '@type': 'PropertyValue', name: 'CAM — angajator', value: '2,25%' },
      { '@type': 'PropertyValue', name: 'Salariu minim S1 2026', value: '4.050 RON' },
      { '@type': 'PropertyValue', name: 'Salariu minim S2 2026', value: '4.325 RON' },
      { '@type': 'PropertyValue', name: 'Valoare maximă tichet de masă 2026', value: '45 RON/zi' },
    ],
  },
];

export default function StructuredData() {
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
