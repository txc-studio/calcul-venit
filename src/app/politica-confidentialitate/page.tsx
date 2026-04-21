import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, SITE_NAME } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Politică de Confidențialitate',
  description: `Politica de confidențialitate ${SITE_NAME} — modul în care colectăm, utilizăm și protejăm datele vizitatorilor.`,
  robots: { index: true, follow: true },
  alternates: { canonical: `${SITE_URL}/politica-confidentialitate` },
};

export default function PoliticaConfidentialitate() {
  const lastUpdate = '11 Aprilie 2026';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-br from-blue-800 to-blue-600 text-white py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <Link href="/" className="text-blue-200 text-sm hover:text-white transition-colors">
            ← Înapoi la calculator
          </Link>
          <h1 className="text-2xl font-bold mt-3">Politică de Confidențialitate</h1>
          <p className="text-blue-200 text-sm mt-1">Ultima actualizare: {lastUpdate}</p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <Section title="1. Cine suntem">
          <p>
            <strong>{SITE_NAME}</strong> (<a href={SITE_URL} className="text-blue-600 hover:underline">{SITE_URL}</a>)
            este un calculator online gratuit pentru estimarea salariului net și brut în România,
            conform legislației fiscale în vigoare.
          </p>
          <p>
            Aplicația nu colectează date cu caracter personal identificabil. Toate calculele se
            efectuează local în browser-ul tău, fără a fi transmise pe server.
          </p>
        </Section>

        <Section title="2. Date colectate">
          <p>Nu colectăm, nu stocăm și nu procesăm pe serverele noastre:</p>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>Datele salariale introduse în calculator</li>
            <li>Informații personale de identificare</li>
            <li>Date financiare sau bancare</li>
          </ul>
          <p className="mt-3">
            <strong>Date colectate automat</strong> prin servicii terțe (Google AdSense, Google
            Analytics — dacă sunt activate):
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>Adresa IP (anonimizată)</li>
            <li>Tipul browser-ului și sistemul de operare</li>
            <li>Paginile vizitate și durata sesiunii</li>
            <li>Sursa accesului (motor de căutare, link direct etc.)</li>
          </ul>
        </Section>

        <Section title="3. Cookie-uri">
          <p>Utilizăm cookie-uri în trei categorii:</p>
          <div className="overflow-x-auto mt-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold">Categorie</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Scop</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Terț</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200">Necesare</td>
                  <td className="p-3 border border-gray-200">Preferințe consimțământ cookie</td>
                  <td className="p-3 border border-gray-200">Nu</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200">Analitice</td>
                  <td className="p-3 border border-gray-200">Statistici anonime de utilizare</td>
                  <td className="p-3 border border-gray-200">Google Analytics</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">Marketing / Publicitate</td>
                  <td className="p-3 border border-gray-200">Reclame relevante</td>
                  <td className="p-3 border border-gray-200">Google AdSense</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-gray-500">
            Poți gestiona preferințele oricând din banner-ul cookie afișat la prima vizită sau din
            setările browser-ului tău.
          </p>
        </Section>

        <Section title="4. Google AdSense">
          <p>
            Această aplicație poate afișa reclame prin <strong>Google AdSense</strong>. Google
            utilizează cookie-uri (inclusiv cookie-ul DoubleClick) pentru a afișa reclame
            personalizate bazate pe vizitele anterioare ale utilizatorilor pe acest site și pe alte
            site-uri.
          </p>
          <p>
            Poți dezactiva utilizarea cookie-ului DoubleClick vizitând{' '}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Setările Google pentru reclame
            </a>
            . Alternativ, poți dezactiva utilizarea cookie-urilor de către furnizori terți vizitând{' '}
            <a
              href="https://www.networkadvertising.org/managing/opt_out.asp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Network Advertising Initiative
            </a>
            .
          </p>
        </Section>

        <Section title="5. Temeiul legal (GDPR)">
          <p>
            Prelucrarea datelor anonime de utilizare se face în baza{' '}
            <strong>interesului legitim</strong> (Art. 6(1)(f) GDPR) pentru îmbunătățirea
            serviciului. Cookie-urile de marketing sunt procesate exclusiv pe baza{' '}
            <strong>consimțământului explicit</strong> (Art. 6(1)(a) GDPR), exprimat prin
            banner-ul cookie.
          </p>
        </Section>

        <Section title="6. Drepturile tale">
          <p>Conform GDPR, beneficiezi de:</p>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>Dreptul de acces la datele tale</li>
            <li>Dreptul la rectificare</li>
            <li>Dreptul la ștergere („dreptul de a fi uitat")</li>
            <li>Dreptul la restricționarea prelucrării</li>
            <li>Dreptul la portabilitatea datelor</li>
            <li>Dreptul de opoziție</li>
          </ul>
          <p className="mt-2 text-sm text-gray-500">
            Întrucât nu colectăm date personale identificabile direct, exercitarea acestor drepturi
            față de serviciile terțe (Google) se face prin platformele lor.
          </p>
        </Section>

        <Section title="7. Linkuri externe">
          <p>
            Această politică se aplică exclusiv site-ului{' '}
            <a href={SITE_URL} className="text-blue-600 hover:underline">
              {SITE_URL}
            </a>
            . Nu suntem responsabili pentru practicile de confidențialitate ale site-urilor externe.
          </p>
        </Section>

        <Section title="8. Modificări">
          <p>
            Ne rezervăm dreptul de a actualiza această politică. Versiunea actualizată va fi
            publicată pe această pagină cu data ultimei modificări.
          </p>
        </Section>

        <div className="pt-4 border-t border-gray-200 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            ← Înapoi la Calculator Salarii
          </Link>
        </div>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-3">
      <h2 className="font-bold text-gray-800 text-lg">{title}</h2>
      <div className="text-gray-600 text-sm leading-relaxed space-y-2">{children}</div>
    </section>
  );
}
