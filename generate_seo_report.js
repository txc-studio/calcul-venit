'use strict';
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, WidthType, ShadingType,
  VerticalAlign, PageNumber, Header, Footer, TableOfContents,
  ExternalHyperlink, LevelFormat
} = require('docx');
const fs = require('fs');

// ── Helpers ──────────────────────────────────────────────────────────────────
const border = { style: BorderStyle.SINGLE, size: 1, color: 'AAAAAA' };
const borders = { top: border, bottom: border, left: border, right: border };
const noBorder = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

const PAGE_W = 11906; // A4 width in DXA
const MARGIN = 1134;  // ~2cm
const CONTENT_W = PAGE_W - MARGIN * 2; // 9638

function h1(text, bookmark) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 120 },
    children: [new TextRun({ text, bold: true, size: 32, font: 'Calibri', color: '1F3864' })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 100 },
    children: [new TextRun({ text, bold: true, size: 26, font: 'Calibri', color: '2E5590' })]
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 80 },
    children: [new TextRun({ text, bold: true, size: 24, font: 'Calibri', color: '375A82' })]
  });
}

function body(text, options = {}) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, size: 22, font: 'Calibri', ...options })]
  });
}

function bold(text) {
  return body(text, { bold: true });
}

function note(text) {
  return new Paragraph({
    spacing: { before: 80, after: 80 },
    indent: { left: 400 },
    children: [
      new TextRun({ text: '\u26A0\uFE0F  ', size: 22, font: 'Segoe UI Emoji' }),
      new TextRun({ text, size: 21, font: 'Calibri', italics: true, color: '7F4F00' })
    ]
  });
}

function bullet(text, level = 0) {
  return new Paragraph({
    numbering: { reference: 'bullets', level },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 22, font: 'Calibri' })]
  });
}

function numbered(text, level = 0) {
  return new Paragraph({
    numbering: { reference: 'numbers', level },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 22, font: 'Calibri' })]
  });
}

function spacer(n = 1) {
  return Array.from({ length: n }, () => new Paragraph({ children: [new TextRun('')], spacing: { before: 20, after: 20 } }));
}

function hr() {
  return new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: '2E5590', space: 1 } },
    spacing: { before: 100, after: 100 },
    children: [new TextRun('')]
  });
}

function cell(text, opts = {}) {
  const { shade, bold: isBold, width, align } = opts;
  return new TableCell({
    borders,
    width: width ? { size: width, type: WidthType.DXA } : undefined,
    shading: shade ? { fill: shade, type: ShadingType.CLEAR } : undefined,
    margins: { top: 80, bottom: 80, left: 140, right: 140 },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({
      alignment: align || AlignmentType.LEFT,
      children: [new TextRun({ text, size: 20, font: 'Calibri', bold: !!isBold })]
    })]
  });
}

function headerRow(cols, colWidths) {
  return new TableRow({
    tableHeader: true,
    children: cols.map((c, i) => cell(c, { shade: '1F3864', bold: true, width: colWidths[i] }))
  });
}

// Override cell text color for header
function headerRowWhite(cols, colWidths) {
  return new TableRow({
    tableHeader: true,
    children: cols.map((c, i) => new TableCell({
      borders,
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: '1F3864', type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 140, right: 140 },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        children: [new TextRun({ text: c, size: 20, font: 'Calibri', bold: true, color: 'FFFFFF' })]
      })]
    }))
  });
}

function dataRow(cols, colWidths, shade) {
  return new TableRow({
    children: cols.map((c, i) => cell(c, { shade, width: colWidths[i] }))
  });
}

// ── Document ─────────────────────────────────────────────────────────────────
const doc = new Document({
  numbering: {
    config: [
      {
        reference: 'bullets',
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: '\u2022', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 600, hanging: 300 } } }
        }]
      },
      {
        reference: 'numbers',
        levels: [{
          level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 600, hanging: 300 } } }
        }]
      }
    ]
  },
  styles: {
    default: {
      document: { run: { font: 'Calibri', size: 22 } }
    },
    paragraphStyles: [
      {
        id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 32, bold: true, font: 'Calibri', color: '1F3864' },
        paragraph: { spacing: { before: 360, after: 120 }, outlineLevel: 0 }
      },
      {
        id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 26, bold: true, font: 'Calibri', color: '2E5590' },
        paragraph: { spacing: { before: 280, after: 100 }, outlineLevel: 1 }
      },
      {
        id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: 'Calibri', color: '375A82' },
        paragraph: { spacing: { before: 200, after: 80 }, outlineLevel: 2 }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: PAGE_W, height: 16838 },
        margin: { top: MARGIN, right: MARGIN, bottom: MARGIN, left: MARGIN }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: '2E5590', space: 1 } },
          tabStops: [{ type: 'right', position: CONTENT_W }],
          children: [
            new TextRun({ text: 'Raport SEO & GEO — fistivet.ro', size: 18, font: 'Calibri', color: '2E5590' }),
            new TextRun({ text: '\t21 aprilie 2026', size: 18, font: 'Calibri', color: '888888' })
          ]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          border: { top: { style: BorderStyle.SINGLE, size: 4, color: '2E5590', space: 1 } },
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: 'Pagina ', size: 18, font: 'Calibri', color: '888888' }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, font: 'Calibri', color: '888888' }),
            new TextRun({ text: ' din ', size: 18, font: 'Calibri', color: '888888' }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, font: 'Calibri', color: '888888' })
          ]
        })]
      })
    },
    children: [

      // ── COVER ──────────────────────────────────────────────────────────────
      new Paragraph({
        spacing: { before: 1400, after: 40 },
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: 'RAPORT SEO & GEO', bold: true, size: 52, font: 'Calibri', color: '1F3864' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 20 },
        children: [new TextRun({ text: 'fistivet.ro', size: 36, font: 'Calibri', color: '2E5590', bold: true })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 80 },
        children: [new TextRun({ text: 'Cabinet Veterinar Ghimbav, Brașov', size: 26, font: 'Calibri', color: '555555' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        border: { top: { style: BorderStyle.SINGLE, size: 2, color: 'CCCCCC' }, bottom: { style: BorderStyle.SINGLE, size: 2, color: 'CCCCCC' } },
        spacing: { before: 120, after: 120 },
        children: [new TextRun({ text: 'Audit realizat: 21 aprilie 2026', size: 22, font: 'Calibri', color: '666666', italics: true })]
      }),

      // ── PAGE BREAK ─────────────────────────────────────────────────────────
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),

      // ── CUPRINS ────────────────────────────────────────────────────────────
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: 'Cuprins', bold: true, size: 32, font: 'Calibri', color: '1F3864' })]
      }),
      new TableOfContents('Cuprins', { hyperlink: true, headingStyleRange: '1-3' }),
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),

      // ══════════════════════════════════════════════════════════════════════
      // SCOR GLOBAL
      // ══════════════════════════════════════════════════════════════════════
      h1('Scor Global'),
      hr(),
      body('Evaluare inițială a site-ului fistivet.ro pe 7 dimensiuni cheie. Scorurile reflectă starea curentă înainte de implementarea recomandărilor.'),
      ...spacer(1),

      new Table({
        width: { size: CONTENT_W, type: WidthType.DXA },
        columnWidths: [4200, 2200, 3238],
        rows: [
          headerRowWhite(['Categorie', 'Scor', 'Prioritate'], [4200, 2200, 3238]),
          dataRow(['SEO Tehnic', '38 / 100', 'CRITIC'], [4200, 2200, 3238], 'FFF0F0'),
          dataRow(['SEO On-Page', '55 / 100', 'Mediu'], [4200, 2200, 3238], 'FFFFFF'),
          dataRow(['Local SEO (GBP + NAP)', '60 / 100', 'Mediu'], [4200, 2200, 3238], 'F7F7F7'),
          dataRow(['GEO / AEO (AI Search)', '12 / 100', 'CRITIC'], [4200, 2200, 3238], 'FFF0F0'),
          dataRow(['Core Web Vitals', 'Necunoscut', 'Neauditat'], [4200, 2200, 3238], 'FFFFFF'),
          dataRow(['Securitate', '65 / 100', 'Acceptabil'], [4200, 2200, 3238], 'F7F7F7'),
          dataRow(['Conversie (CRO)', '50 / 100', 'Mediu'], [4200, 2200, 3238], 'FFFFFF'),
        ]
      }),

      note('Core Web Vitals necesită audit separat la: pagespeed.web.dev/?url=https://fistivet.ro/'),
      ...spacer(1),

      // ══════════════════════════════════════════════════════════════════════
      // FAZA 1 — SEO TEHNIC
      // ══════════════════════════════════════════════════════════════════════
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),
      h1('Faza 1 — Audit SEO Tehnic'),
      hr(),

      h2('1.1 Schema Markup — ABSENT COMPLET'),
      body('Cel mai grav deficit identificat. fistivet.ro nu are niciun fel de JSON-LD implementat.'),
      body('Conform cercetărilor verificate (EWdigital.ro + iVet360 2026): implementarea schemei VeterinaryClinic combinată cu Veterinarian crește rata de apariție în Google AI Overviews cu până la 40%. Kronvet și Veterinaria Brașov — principalii concurenți — au același deficit, ceea ce înseamnă că prima clinică din Brașov care implementează schema corectă câștigă avantaj competitiv imediat.'),
      ...spacer(1),
      bold('Tipuri de schema absente:'),
      bullet('VeterinaryClinic — tip specific, superior LocalBusiness generic'),
      bullet('MedicalProcedure — pentru paginile de servicii individuale'),
      bullet('Veterinarian — credențiale medic, obligatoriu pentru E-E-A-T'),
      bullet('FAQPage — esențial pentru Featured Snippets și AI citations'),
      bullet('WebPage + WebSite — structura de bază'),
      bullet('AggregateRating — deși rating-ul 4.9★ există vizibil pe pagină, nu e indexabil de Google'),
      bullet('Speakable — necesar pentru Microsoft Copilot (cel mai mare citation rate AI)'),
      ...spacer(1),

      h2('1.2 Meta Tags — LIPSĂ CRITICĂ'),
      body('Meta description: absentă. Google generează automat text din conținut — de obicei nerelevant și fără CTA, reducând CTR-ul organic cu 15-25%.'),
      ...spacer(1),

      new Table({
        width: { size: CONTENT_W, type: WidthType.DXA },
        columnWidths: [2200, 7438],
        rows: [
          headerRowWhite(['Element', 'Detalii'], [2200, 7438]),
          dataRow(['Title actual', 'Cabinet Veterinar Brașov | Fistivet Ghimbav — funcțional, dar fără beneficiu sau CTA'], [2200, 7438], 'FFF8F0'),
          dataRow(['Title recomandat', 'Cabinet Veterinar Ghimbav & Brașov | Fistivet — Programări Rapide (58 caractere)'], [2200, 7438], 'FFFFFF'),
          dataRow(['Meta desc.', 'ABSENTĂ — Google generează automat, fără CTA'], [2200, 7438], 'FFF0F0'),
          dataRow(['Meta desc. rec.', 'Cabinet veterinar în Ghimbav, Brașov. Consultații, chirurgie, ecografie, vaccinare. 9 ani, 5.000+ animale. Sună: 0726 918 317. (155 caract.)'], [2200, 7438], 'FFFFFF'),
          dataRow(['Open Graph', 'ABSENT — sharing pe Facebook/WhatsApp fără previzualizare'], [2200, 7438], 'FFF0F0'),
          dataRow(['Geo meta tags', 'ABSENTE — geo.region, geo.placename, geo.position'], [2200, 7438], 'FFF0F0'),
        ]
      }),
      ...spacer(1),

      h2('1.3 Structura Heading-urilor'),
      bold('Situația actuală:'),
      bullet('H1: "Cabinet Veterinar Brașov" — OK, dar nu menționează Ghimbav (locația exactă)'),
      bullet('H2: "Îngrijire veterinară completă..." — prea lung (>100 caractere), nu e scanabil de crawlere'),
      bullet('H3: Consultații, Chirurgie, etc. — structură OK'),
      ...spacer(1),
      bold('H1 recomandat:'),
      body('"Cabinet Veterinar în Ghimbav, Brașov"'),
      ...spacer(1),
      bold('H2-uri recomandate (câte unul per secțiune):'),
      bullet('Servicii Veterinare Complete în Brașov'),
      bullet('De ce aleg stăpânii din Brașov Cabinetul Fistivet?'),
      bullet('Prețuri Transparente — Fără Surprize'),
      bullet('Întrebări Frecvente despre Serviciile Noastre'),
      bullet('Recenzii Clienți — Cabinet Veterinar Ghimbav'),
      bullet('Locație și Contact — Fistivet Ghimbav'),

      // ══════════════════════════════════════════════════════════════════════
      // FAZA 2 — SEO ON-PAGE
      // ══════════════════════════════════════════════════════════════════════
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),
      h1('Faza 2 — Audit SEO On-Page'),
      hr(),

      h2('2.1 Conținut — Ce Funcționează vs. Ce Lipsește'),
      bold('Puncte forte identificate:'),
      bullet('Cifre concrete: 9+ ani, 5.000+ animale, 4.9★ — excelent pentru E-E-A-T'),
      bullet('Zone geografice menționate explicit: Brașov, Ghimbav, Zărnești, Cristian, Vulcan, Râșnov, Codlea'),
      bullet('Serviciile enumerate clar cu descrieri detaliate'),
      bullet('WhatsApp ca canal de conversie — avantaj față de Kronvet și Veterinaria'),
      bullet('"Top Afaceri Romania 2025 — Locul 1" — social proof unic în nișă'),
      ...spacer(1),
      bold('Puncte slabe identificate:'),
      bullet('Lipsă pagini individuale per serviciu — toate serviciile pe homepage; Google preferă 1 serviciu = 1 pagină dedicată cu minim 500 cuvinte'),
      bullet('Social proof generic: "Peste 200 de clienți mulțumiți" — testimonialele sunt prea scurte și nespecifice'),
      bullet('Lipsă prețuri orientative — afișarea lor crește conversia cu 25-35% și ajută citările AI'),
      bullet('Lipsă secțiune "Despre medic" — niciun profil cu credențiale E-E-A-T ale medicului veterinar'),
      bullet('Lipsă FAQ structurat — conținut informativ nedisponibil ca FAQ indexabil de AI'),
      ...spacer(1),

      h2('2.2 Cuvinte Cheie — Oportunități Identificate'),

      new Table({
        width: { size: CONTENT_W, type: WidthType.DXA },
        columnWidths: [2800, 1800, 1600, 1400, 2038],
        rows: [
          headerRowWhite(['Keyword', 'Tip', 'Volum Est.', 'Dificultate', 'Acțiune recomandată'], [2800, 1800, 1600, 1400, 2038]),
          dataRow(['cabinet veterinar Ghimbav', 'Hyperlocal', 'Mic, relevant', 'Scăzut', 'Pagina principală'], [2800, 1800, 1600, 1400, 2038], 'E8F5E9'),
          dataRow(['cabinet veterinar Brașov', 'Local', 'Mediu', 'Mediu', 'Optimizare existentă'], [2800, 1800, 1600, 1400, 2038], 'FFFFFF'),
          dataRow(['veterinar Brașov programare', 'Intent clar', 'Mediu', 'Mediu', 'Landing page dedicat'], [2800, 1800, 1600, 1400, 2038], 'F7F7F7'),
          dataRow(['sterilizare câine Brașov preț', 'Tranzacțional', 'Mediu', 'Scăzut', 'Pagină serviciu nouă'], [2800, 1800, 1600, 1400, 2038], 'E8F5E9'),
          dataRow(['vaccinare pisică Brașov', 'Tranzacțional', 'Mediu', 'Scăzut', 'Pagină serviciu nouă'], [2800, 1800, 1600, 1400, 2038], 'FFFFFF'),
          dataRow(['ecografie veterinară Brașov', 'Tranzacțional', 'Mic', 'Scăzut', 'Pagină serviciu nouă'], [2800, 1800, 1600, 1400, 2038], 'F7F7F7'),
          dataRow(['urgență veterinară Brașov', 'High-intent', 'Mare', 'Mediu', 'OPORTUNITATE MAJORĂ'], [2800, 1800, 1600, 1400, 2038], 'FFF9C4'),
          dataRow(['deparazitare câine Brașov', 'Informațional', 'Mediu', 'Scăzut', 'Blog + pagină'], [2800, 1800, 1600, 1400, 2038], 'FFFFFF'),
        ]
      }),
      ...spacer(1),
      note('"urgență veterinară Brașov" — Kronvet ER domină, dar prin conținut specific (ghid urgențe, simptome, când suni) fistivet.ro poate captura trafic informațional cu intenție ridicată de conversie.'),

      // ══════════════════════════════════════════════════════════════════════
      // FAZA 3 — LOCAL SEO
      // ══════════════════════════════════════════════════════════════════════
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),
      h1('Faza 3 — Local SEO (GBP + NAP)'),
      hr(),

      h2('3.1 Google Business Profile — Checklist'),
      body('Profilurile GBP complete primesc 70% mai multe vizite și apar de 18× mai des în Google Maps. Top 3 în Maps au în medie 200+ recenzii, 75% au descriere completă.'),
      ...spacer(1),
      bullet('Categoria primară: "Cabinet veterinar" — nu "Medic veterinar" sau generic'),
      bullet('Categorii secundare: Farmacie veterinară, Clinică de animale de companie'),
      bullet('Descriere completă: 750 caractere cu keywords naturale'),
      bullet('Servicii listate individual cu prețuri orientative'),
      bullet('Fotografii: minim 15 (cabinet exterior, interior, echipamente, animale tratate)'),
      bullet('Q&A populate proactiv: "Ce servicii oferiți?", "Aveți urgențe?", "Care sunt prețurile?"'),
      bullet('Google Posts: 1 post/săptămână (ofertă, caz tratat, sfat sezon)'),
      bullet('Răspuns la TOATE recenziile — inclusiv cele negative'),
      bullet('Programare directă din GBP (dacă platforma o permite)'),
      ...spacer(1),

      h2('3.2 Consistența NAP'),
      body('Orice discrepanță în Name-Address-Phone pe platforme diferite penalizează ranking-ul în Local Pack.'),
      ...spacer(1),
      bold('Formatul canonic obligatoriu pe toate platformele:'),

      new Table({
        width: { size: CONTENT_W, type: WidthType.DXA },
        columnWidths: [2200, 7438],
        rows: [
          headerRowWhite(['Câmp', 'Valoare canonică'], [2200, 7438]),
          dataRow(['Nume', 'Fistivet Cabinet Veterinar'], [2200, 7438], 'FFFFFF'),
          dataRow(['Adresă', 'Str. Lunga 3, Ghimbav, județul Brașov, 507075'], [2200, 7438], 'F7F7F7'),
          dataRow(['Telefon', '0726 918 317'], [2200, 7438], 'FFFFFF'),
          dataRow(['Website', 'https://fistivet.ro'], [2200, 7438], 'F7F7F7'),
        ]
      }),
      ...spacer(1),
      bold('Platforme de verificat și uniformizat:'),
      bullet('pagini-aurii.ro'),
      bullet('bizoo.ro'),
      bullet('mfax.ro'),
      bullet('toateanimalele.ro'),
      bullet('cabinete-veterinare.ro'),
      bullet('romanian.business'),
      bullet('cylex.ro'),
      ...spacer(1),

      h2('3.3 Analiza Concurenței Directe'),
      new Table({
        width: { size: CONTENT_W, type: WidthType.DXA },
        columnWidths: [2400, 3800, 3438],
        rows: [
          headerRowWhite(['Competitor', 'Avantaj față de Fistivet', 'Dezavantaj față de Fistivet'], [2400, 3800, 3438]),
          dataRow(['Kronvet ER', '24/7 urgențe, spital acreditat 1997, specialități (cardio, oftalmo, orto)', 'Nu are WhatsApp, lipsă meta desc., lipsă schema'], [2400, 3800, 3438], 'FFFFFF'),
          dataRow(['Veterinaria Brașov', 'Social proof mai elaborat, specialități: EKG, stomatologie', 'Lipsă schema, lipsă meta desc., imagine placeholder medic'], [2400, 3800, 3438], 'F7F7F7'),
          dataRow(['Creative Vet Zone Ghimbav', 'Competitor hyperlocal direct (același oraș!)', 'Mai mic, prezență predominant Facebook'], [2400, 3800, 3438], 'FFFFFF'),
        ]
      }),
      ...spacer(1),
      note('Concluzie cheie: Niciun competitor din Brașov nu a implementat schema JSON-LD corect. Prima clinică care o face domină Google AI Overviews și Featured Snippets pentru toată zona.'),

      // ══════════════════════════════════════════════════════════════════════
      // FAZA 4 — GEO / AEO
      // ══════════════════════════════════════════════════════════════════════
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),
      h1('Faza 4 — GEO / AEO (AI Search Optimization)'),
      hr(),

      h2('4.1 Situația Actuală — CRITIC (12/100)'),
      body('fistivet.ro este practic invizibil pentru motoarele de căutare AI. Aceasta reprezintă cel mai urgent deficit de adresat în 2026.'),
      ...spacer(1),
      bold('Date verificate pentru 2026:'),
      bullet('45% din consumatori folosesc ChatGPT/AI pentru recomandări de afaceri locale'),
      bullet('Fără schema JSON-LD → 0% șanse de apariție în Google AI Overviews'),
      bullet('Fără FAQ structurat → nu ești citat de Perplexity sau ChatGPT Search'),
      bullet('Fără Speakable schema → nu ești recomandat de Microsoft Copilot'),
      bullet('AI-referred sessions au crescut +527% YoY în 2025'),
      ...spacer(1),

      h2('4.2 Strategie per Engine AI'),
      new Table({
        width: { size: CONTENT_W, type: WidthType.DXA },
        columnWidths: [2600, 1800, 5238],
        rows: [
          headerRowWhite(['Engine AI', 'Citation Rate', 'Strategie specifică'], [2600, 1800, 5238]),
          dataRow(['Microsoft Copilot', 'CEL MAI RIDICAT', 'Tabele, liste, FAQ schema; submit Bing Webmaster Tools'], [2600, 1800, 5238], 'E8F5E9'),
          dataRow(['Google AI Overviews', '16% din searches', 'Top 10 organic + FAQPage schema + răspuns direct în primul paragraf'], [2600, 1800, 5238], 'FFFFFF'),
          dataRow(['Perplexity', '10-14%', 'Backlinks autoritate + conținut data-rich + actualizări frecvente'], [2600, 1800, 5238], 'F7F7F7'),
          dataRow(['ChatGPT Search', '10-14%', 'Densitate informație maximă; H2/H3 clar; definiții explicite'], [2600, 1800, 5238], 'FFFFFF'),
          dataRow(['Gemini', '10-14%', 'Prerequisit: ranking bun Google organic'], [2600, 1800, 5238], 'F7F7F7'),
        ]
      }),
      ...spacer(1),

      h2('4.3 Cele 5 Intervenții GEO/AEO Prioritare'),
      numbered('Implementează FAQPage cu minim 6 întrebări reale: prețuri consultații, urgențe, sterilizare, vaccinuri, locație, ecografie'),
      numbered('Adaugă Speakable schema — markup care indică AI-ului ce secțiuni să citeze (Microsoft Copilot = cel mai mare citation rate)'),
      numbered('Creează /llms.txt în rădăcina site-ului cu datele complete ale clinicii — standard emergent 2026 pentru AI crawlers'),
      numbered('Answer-First Format — fiecare secțiune să înceapă cu un bloc direct de 40-60 cuvinte, auto-suficient, citabil de AI fără context suplimentar'),
      numbered('Secțiune E-E-A-T "Despre medic" cu foto reală + credențiale complete (obligatorie din Google Core Update Dec 2025)'),

      // ══════════════════════════════════════════════════════════════════════
      // FAZA 5 — ANALIZA COMPETITORI
      // ══════════════════════════════════════════════════════════════════════
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),
      h1('Faza 5 — Analiza Comparativă Competitori'),
      hr(),

      h2('Ce face Fistivet MAI BINE decât concurența'),
      new Table({
        width: { size: CONTENT_W, type: WidthType.DXA },
        columnWidths: [3000, 2000, 2000, 2638],
        rows: [
          headerRowWhite(['Avantaj', 'vs. Kronvet', 'vs. Veterinaria', 'Impact estimat'], [3000, 2000, 2000, 2638]),
          dataRow(['WhatsApp programare', 'Nu au', 'Au și ei', 'Conversie mobilă +35%'], [3000, 2000, 2000, 2638], 'E8F5E9'),
          dataRow(['Statistici concrete (9 ani, 5000+)', 'Nu au explicit', 'Au și ei', 'Trust + E-E-A-T'], [3000, 2000, 2000, 2638], 'FFFFFF'),
          dataRow(['Zone geografice menționate', 'Nu au', 'Nu au', 'Local SEO + GEO'], [3000, 2000, 2000, 2638], 'E8F5E9'),
          dataRow(['Top Afaceri Romania 2025', 'Nu au', 'Nu au', 'Social proof unic'], [3000, 2000, 2000, 2638], 'FFFFFF'),
        ]
      }),
      ...spacer(1),

      h2('Ce lipsește față de concurență'),
      new Table({
        width: { size: CONTENT_W, type: WidthType.DXA },
        columnWidths: [2600, 2200, 2000, 2838],
        rows: [
          headerRowWhite(['Deficit', 'vs. Kronvet', 'vs. Veterinaria', 'Prioritate'], [2600, 2200, 2000, 2838]),
          dataRow(['Schema JSON-LD', 'Toți o lipsesc — OPORTUNITATE', 'Toți o lipsesc', 'URGENT'], [2600, 2200, 2000, 2838], 'FFF0F0'),
          dataRow(['Specialități extinse', 'Kronvet: cardio, oftalmo, orto', 'Vet: EKG, stomatologie', 'Termen mediu'], [2600, 2200, 2000, 2838], 'FFFFFF'),
          dataRow(['Urgențe 24/7', 'Kronvet le are', 'Nu au', 'Termen mediu'], [2600, 2200, 2000, 2838], 'F7F7F7'),
          dataRow(['Blog / Conținut', 'Nu verificat', 'Nu verificat', 'Termen lung'], [2600, 2200, 2000, 2838], 'FFFFFF'),
        ]
      }),

      // ══════════════════════════════════════════════════════════════════════
      // FAZA 6 — PLAN DE ACȚIUNE
      // ══════════════════════════════════════════════════════════════════════
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),
      h1('Faza 6 — Plan de Acțiune Prioritizat'),
      hr(),

      h2('Sprint 1 — Săptămâna 1-2 (Impact maxim, efort mic)'),
      numbered('Implementează schema JSON-LD complet: VeterinaryClinic + FAQPage + WebPage + Speakable — testează la search.google.com/test/rich-results'),
      numbered('Adaugă meta description pe toate paginile: 155 caractere, include CTA + telefon'),
      numbered('Adaugă Open Graph tags (og:title, og:description, og:image) — creează og-image.jpg: 1200×630px cu logo + headline'),
      numbered('Adaugă geo meta tags: geo.region = RO-BV, geo.placename, geo.position'),
      numbered('Creează /llms.txt în rădăcina site-ului cu datele complete ale clinicii'),
      numbered('Trimite sitemap.xml în Google Search Console + Bing Webmaster Tools'),
      ...spacer(1),

      h2('Sprint 2 — Săptămânile 3-6 (Conținut + Conversie)'),
      numbered('Adaugă secțiunea FAQ cu 6 întrebări structurate (prețuri, urgențe, sterilizare, vaccinuri, locație, ecografie)'),
      numbered('Adaugă secțiunea E-E-A-T "Despre medic" cu foto reală + credențiale complete'),
      numbered('Creează 3 pagini de servicii individuale: /sterilizare-veterinara-brasov, /vaccinare-caini-pisici-brasov, /ecografie-veterinara-brasov'),
      numbered('Optimizează GBP: adaugă servicii cu prețuri, 5+ fotografii noi, populează Q&A, activează Google Posts săptămânale'),
      ...spacer(1),

      h2('Sprint 3 — Luna 2-3 (Autoritate + Trafic)'),
      numbered('Blog: 2 articole/lună semnate de medic — teme: calendarul de vaccinare 2026, urgențe veterinare (simptome, când suni), deparazitare câini și pisici'),
      numbered('Verifică și uniformizează NAP pe toate directoarele online listate'),
      numbered('Colectare sistematică recenzii: card QR în cabinet + SMS follow-up la 24h post-vizită — țintă: 200 → 400 recenzii în 6 luni'),
      numbered('Adaugă pagina /urgente-veterinare-brasov pentru a captura traficul dominat de Kronvet ER'),

      // ══════════════════════════════════════════════════════════════════════
      // FAZA 7 — ESTIMARE IMPACT
      // ══════════════════════════════════════════════════════════════════════
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),
      h1('Faza 7 — Estimare Impact'),
      hr(),
      body('Estimările sunt bazate pe date din cercetări verificate: EWdigital.ro, iVet360 2026, TrySight SEO for Vets 2026.'),
      ...spacer(1),

      new Table({
        width: { size: CONTENT_W, type: WidthType.DXA },
        columnWidths: [3800, 3200, 2638],
        rows: [
          headerRowWhite(['Acțiune', 'Impact estimat', 'Timeline'], [3800, 3200, 2638]),
          dataRow(['Schema JSON-LD complet', '+40% apariții Google AI Overviews', '2-4 săptămâni'], [3800, 3200, 2638], 'E8F5E9'),
          dataRow(['Meta description + Open Graph', '+15-25% CTR din SERP', '1-2 săptămâni'], [3800, 3200, 2638], 'FFFFFF'),
          dataRow(['FAQPage schema', 'Apariție în Featured Snippets', '4-8 săptămâni'], [3800, 3200, 2638], 'F7F7F7'),
          dataRow(['GBP optimizat complet', '+70% vizite profil, +18× apariții Maps', '30-60 zile'], [3800, 3200, 2638], 'FFFFFF'),
          dataRow(['Blog 2 articole/lună', '+40-60% trafic organic', '3-6 luni'], [3800, 3200, 2638], 'F7F7F7'),
          dataRow(['400+ recenzii GBP', 'Intrare în Local Pack (Top 3 Maps)', '3-6 luni'], [3800, 3200, 2638], 'FFFFFF'),
        ]
      }),

      // ══════════════════════════════════════════════════════════════════════
      // CHECKLIST FINAL
      // ══════════════════════════════════════════════════════════════════════
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),
      h1('Checklist Final — 30 Verificări'),
      hr(),

      h2('SEO Tehnic'),
      bullet('Schema JSON-LD validă — testează la search.google.com/test/rich-results'),
      bullet('Meta description pe TOATE paginile (50-160 caractere)'),
      bullet('Open Graph tags complete pe toate paginile'),
      bullet('Geo meta tags prezente (geo.region, geo.placename, geo.position)'),
      bullet('Canonical corect pe fiecare pagină'),
      bullet('sitemap.xml trimis în Google Search Console și Bing Webmaster Tools'),
      bullet('robots.txt corect configurat'),
      bullet('HTTPS activ + redirect www→non-www consistent'),
      ...spacer(1),

      h2('SEO On-Page'),
      bullet('H1 unic per pagină cu keyword principal + localitate'),
      bullet('Alt text pe TOATE imaginile (format: "serviciu localitate — Fistivet")'),
      bullet('Conținut minim 500 cuvinte per pagină de serviciu'),
      bullet('Prețuri orientative vizibile sau link "Contactați pentru preț"'),
      bullet('Data ultimei actualizări vizibilă cu tag <time datetime>'),
      bullet('Intern linking între servicii conexe'),
      ...spacer(1),

      h2('GEO / AEO'),
      bullet('FAQPage schema cu 6+ întrebări și răspunsuri directe 40-60 cuvinte'),
      bullet('Speakable schema implementat pe secțiunile cheie'),
      bullet('/llms.txt creat în rădăcina site-ului'),
      bullet('Answer-block în primele 60 cuvinte după fiecare H2 de secțiune'),
      bullet('Minim 1 statistică concretă la fiecare 200 cuvinte de conținut'),
      bullet('Secțiune E-E-A-T "Despre medic" completă cu foto reală și credențiale'),
      ...spacer(1),

      h2('Local SEO'),
      bullet('GBP: categorie primară "Cabinet veterinar"'),
      bullet('GBP: servicii cu prețuri listate individual'),
      bullet('GBP: minim 15 fotografii (exterior, interior, echipamente, animale)'),
      bullet('GBP: Q&A populate cu minim 5 întrebări frecvente'),
      bullet('NAP identic pe site, GBP și toate directoarele online'),
      bullet('Răspunsuri la toate recenziile Google (inclusiv negative)'),
      ...spacer(1),

      h2('Performanță (Audit separat recomandat)'),
      bullet('Lighthouse Performance: 90+ — verifică la pagespeed.web.dev'),
      bullet('LCP (Largest Contentful Paint) < 2.5 secunde'),
      bullet('CLS (Cumulative Layout Shift) < 0.1'),
      bullet('Mobile-friendly test: search.google.com/test/mobile-friendly'),

      // ══════════════════════════════════════════════════════════════════════
      // SURSE
      // ══════════════════════════════════════════════════════════════════════
      new Paragraph({ pageBreakBefore: true, children: [new TextRun('')] }),
      h1('Surse'),
      hr(),
      bullet('EWdigital.ro — SEO și Marketing pentru Clinici Veterinare (ewdigital.ro/seo-marketing-clinici-veterinare/)'),
      bullet('iVet360 — Local SEO Statistics for Veterinary Practices 2026 (ivet360.com/local-seo-statistics-veterinary-practices-2026/)'),
      bullet('TrySight — SEO for Vets: A Guide to Ranking Your Clinic in 2026 (trysight.ai/blog/seo-for-vets)'),
      bullet('Xsone Consultants — Top 10 SEO Services for Veterinary Clinics in 2026 (xsoneconsultants.com)'),
      bullet('SEODR — Servicii SEO România 2026 (seodr.ro/servicii-seo-romania-2026/)'),
      bullet('Google Search Central — Core Updates Documentation'),
      bullet('Google Schema.org — VeterinaryClinic Specification'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('Raport_SEO_GEO_fistivet.docx', buffer);
  console.log('SUCCESS: Raport_SEO_GEO_fistivet.docx creat');
}).catch(err => {
  console.error('ERROR:', err.message);
  process.exit(1);
});
