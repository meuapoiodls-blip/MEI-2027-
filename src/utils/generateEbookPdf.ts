import { jsPDF } from 'jspdf';
import {
  APP_SUBTITLE,
  CALENDAR_GROUPS,
  DAS_CAMINHONEIRO_SCENARIOS_2027,
  DAS_SCENARIOS_2027,
  FOOTER_DISCLAIMER,
  GUIDE_CARDS,
  MANUAL_DISCLAIMER,
  WHATSAPP_SCRIPTS,
} from '../data/guideData';
import type { GuideCard } from '../types/guide';

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 16;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = 24;
const BOTTOM_Y = PAGE_H - 19;

// Colors (RGB)
const BRAND_BLUE: [number, number, number] = [29, 99, 255]; // #1D63FF
const DEEP_NAVY: [number, number, number] = [14, 47, 122]; // #0E2F7A
const SOFT_BLUE_BG: [number, number, number] = [238, 244, 255]; // #EEF4FF
const CANVAS_BG: [number, number, number] = [247, 250, 255]; // #F7FAFF
const TEXT_DARK: [number, number, number] = [17, 24, 39]; // #111827
const TEXT_BODY: [number, number, number] = [51, 65, 85]; // #334155
const TEXT_MUTED: [number, number, number] = [100, 116, 139]; // #64748B
const BORDER_LIGHT: [number, number, number] = [226, 232, 240]; // #E2E8F0
const AMBER_BG: [number, number, number] = [255, 251, 235]; // #FFFBEB
const AMBER_BORDER: [number, number, number] = [252, 211, 77]; // #FCD34D
const AMBER_TEXT: [number, number, number] = [120, 53, 15]; // #78350F

export interface TocEntry {
  number: string;
  title: string;
  subtitle: string;
  page: number;
}

export interface EbookChapterDef {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  cardIds?: string[];
  type: 'cards' | 'scripts' | 'calendar' | 'formulas';
}

export const EBOOK_CHAPTERS: EbookChapterDef[] = [
  {
    id: 'cap-1',
    number: '01',
    title: 'Janeiro 2027: teto e reenquadramento',
    subtitle: 'Novo teto de R$ 110 mil, regra de transição e janela de 4 a 29/01/2027',
    cardIds: ['novo-teto-mei', 'reenquadramento-automatico', 'reenquadramento-a-pedido'],
    type: 'cards',
  },
  {
    id: 'cap-2',
    number: '02',
    title: 'DAS 2027: valores e vencimentos',
    subtitle: 'Dois cenários (sem/com CBS/IBS), MEI caminhoneiro e aviso obrigatório no PGMEI',
    cardIds: ['das-2027', 'vencimento-das'],
    type: 'cards',
  },
  {
    id: 'cap-3',
    number: '03',
    title: 'Declaração anual (DASN-SIMEI 2026)',
    subtitle: 'Prazo até 31/05/2027, multa mínima e entrega mesmo sem faturamento',
    cardIds: ['dasn-simei'],
    type: 'cards',
  },
  {
    id: 'cap-4',
    number: '04',
    title: 'Desenquadramento e teto proporcional',
    subtitle: 'Excesso de até 20%, acima de 20% retroativo e abertura no meio do ano',
    cardIds: [
      'desenquadramento-ate-20',
      'desenquadramento-acima-20',
      'inicio-atividade-proporcional',
    ],
    type: 'cards',
  },
  {
    id: 'cap-5',
    number: '05',
    title: 'Dívidas, perdão e parcelamentos',
    subtitle: 'Cancelamento até 13/10/2026, código 1573, parcelamentos ativos e até 60x',
    cardIds: ['perdao-dividas-previdenciarias', 'parcelamentos-mei'],
    type: 'cards',
  },
  {
    id: 'cap-6',
    number: '06',
    title: 'Nota fiscal e nanoempreendedor',
    subtitle: 'Obrigatoriedade para PJ, DASN-SIMEI para PF e diferença para o nanoempreendedor',
    cardIds: ['nota-fiscal-pj', 'nota-fiscal-pf', 'mei-x-nanoempreendedor'],
    type: 'cards',
  },
  {
    id: 'cap-7',
    number: '07',
    title: 'Empregados: até 2 funcionários em 2027',
    subtitle: 'Regra salarial, eSocial/DAE e cuidados para não desenquadrar',
    cardIds: ['ate-2-empregados'],
    type: 'cards',
  },
  {
    id: 'cap-8',
    number: '08',
    title: 'Reforma Tributária no MEI',
    subtitle: 'CBS/IBS em valor fixo de R$ 1,00/mês e adiamento para 01/03/2027',
    cardIds: ['reforma-cbs-ibs-mei', 'reforma-cronograma-2027'],
    type: 'cards',
  },
  {
    id: 'cap-9',
    number: '09',
    title: 'Scripts de WhatsApp prontos',
    subtitle: '8 mensagens profissionais e objetivas com campos para preencher',
    type: 'scripts',
  },
  {
    id: 'cap-10',
    number: '10',
    title: 'Calendário MEI 2027',
    subtitle: 'Datas principais mês a mês e rotina recorrente de acompanhamento',
    type: 'calendar',
  },
  {
    id: 'cap-11',
    number: '11',
    title: 'Fórmulas e referência rápida',
    subtitle: 'Cálculo de desenquadramento, honorário mínimo e bases oficiais',
    type: 'formulas',
  },
];

// Normalize glyphs that standard PDF Helvetica (WinAnsi) cannot render reliably
function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2192/g, '->')
    .replace(/\u00F7/g, '/')
    .replace(/\u00D7/g, 'x')
    .replace(/\u2026/g, '...');
}

function getCardById(id: string): GuideCard | undefined {
  return GUIDE_CARDS.find((c) => c.id === id);
}

function drawCoverPage(doc: jsPDF) {
  // Deep navy architectural base
  doc.setFillColor(11, 33, 84); // #0B2154
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  // Subtle vertical editorial margin stripe on left
  doc.setFillColor(29, 99, 255); // #1D63FF
  doc.rect(0, 0, 8, PAGE_H, 'F');

  // Upper crisp royal-blue cover field with layered architectural blocks
  doc.setFillColor(22, 78, 212);
  doc.rect(8, 0, PAGE_W - 8, 178, 'F');

  doc.setFillColor(29, 99, 255);
  doc.rect(8, 0, 146, 178, 'F');

  // Subtle geometric precision lines (accounting ledger motif) on right side
  doc.setDrawColor(96, 165, 250);
  doc.setLineWidth(0.25);
  for (let gx = 154; gx <= 204; gx += 10) {
    doc.line(gx, 0, gx, 178);
  }
  for (let gy = 22; gy <= 170; gy += 18) {
    doc.line(154, gy, PAGE_W, gy);
  }

  // Highlighted geometric accent square
  doc.setFillColor(59, 130, 246);
  doc.rect(164, 40, 30, 36, 'F');
  doc.setFillColor(147, 197, 253);
  doc.rect(164, 112, 20, 4, 'F');
  doc.setFillColor(255, 255, 255);
  doc.rect(164, 121, 32, 1.5, 'F');

  // Subtle diagonal white cut accent at seam
  doc.setFillColor(255, 255, 255);
  doc.rect(22, 24, 24, 1.8, 'F');

  // Framed edition label
  doc.setDrawColor(191, 219, 254);
  doc.setLineWidth(0.35);
  doc.roundedRect(22, 32, 42, 7.5, 1.5, 1.5, 'D');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(239, 246, 255);
  doc.text('EDIÇÃO 2027', 43, 37, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(219, 234, 254);
  doc.text('GUIA DIGITAL DO CONTADOR', 69, 37);

  // Main giant display title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(52);
  doc.text('MEI 2027', 22, 78);
  doc.setFontSize(42);
  doc.text('Sem Travar', 22, 96);

  // Accent rule
  doc.setFillColor(147, 197, 253);
  doc.rect(22, 106, 56, 1.6, 'F');

  // Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(239, 246, 255);
  doc.text('Guia rápido do contador', 22, 120);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(219, 234, 254);
  const coverIntro = sanitizePdfText(
    `${APP_SUBTITLE} Consultas diretas de DAS, DASN-SIMEI, desenquadramento, dívidas, parcelamentos, nota fiscal, até 2 empregados e Reforma Tributária.`
  );
  doc.text(coverIntro, 22, 132, { maxWidth: 120, lineHeightFactor: 1.5 });

  // Clean 3-column summary band right on seam
  const bandY = 178;
  doc.setFillColor(14, 47, 122);
  doc.rect(8, bandY, PAGE_W - 8, 28, 'F');
  doc.setDrawColor(59, 130, 246);
  doc.setLineWidth(0.35);
  doc.line(8, bandY, PAGE_W, bandY);
  doc.line(8, bandY + 28, PAGE_W, bandY + 28);

  const highlights = [
    { value: `${GUIDE_CARDS.length}`, label: 'CONSULTAS RÁPIDAS' },
    { value: `${WHATSAPP_SCRIPTS.length}`, label: 'SCRIPTS PROFISSIONAIS' },
    { value: '12', label: 'MESES DE CALENDÁRIO' },
  ];
  const hColW = (PAGE_W - 22) / 3;
  highlights.forEach((item, idx) => {
    const cx = 22 + idx * hColW;
    if (idx > 0) {
      doc.setDrawColor(37, 99, 235);
      doc.setLineWidth(0.3);
      doc.line(cx - 8, bandY + 6, cx - 8, bandY + 22);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(255, 255, 255);
    doc.text(item.value, cx, bandY + 13.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(191, 219, 254);
    doc.text(item.label, cx, bandY + 20);
  });

  // Official bases list on lower deep navy panel
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(147, 197, 253);
  doc.text('REFERÊNCIAS LEGAIS CONFERIDAS EM DEZEMBRO DE 2026', 22, 222);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(226, 232, 240);
  const bases = [
    'Lei Complementar nº 238, de 21/10/2026',
    'Resolução CGSN nº 198, de 16/11/2026 (art. 144-G)',
    'Resolução CGSN nº 195, de 21/10/2026 (art. 106-C)',
    'Portaria Conjunta RFB/PGFN nº 740, de 22/10/2026',
    'Decreto nº 13.140/2026 e Decreto nº 13.219/2026',
  ];
  let by = 231;
  bases.forEach((line) => {
    doc.text(sanitizePdfText(`·  ${line}`), 22, by);
    by += 5.4;
  });

  // Prominent mandatory disclaimer box at the bottom of the cover
  doc.setFillColor(18, 49, 118);
  doc.setDrawColor(96, 165, 250);
  doc.setLineWidth(0.35);
  doc.roundedRect(22, 264, PAGE_W - 38, 19, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(191, 219, 254);
  doc.text('AVISO IMPORTANTE', 27, 270.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(255, 255, 255);
  doc.text(sanitizePdfText(MANUAL_DISCLAIMER), 27, 276.5, { maxWidth: PAGE_W - 48 });
}

function drawBackCover(doc: jsPDF) {
  doc.addPage();
  doc.setFillColor(...CANVAS_BG);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  // Top blue stripe
  doc.setFillColor(...BRAND_BLUE);
  doc.rect(0, 0, PAGE_W, 12, 'F');

  // Centered editorial summary box
  const boxY = 58;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...BORDER_LIGHT);
  doc.setLineWidth(0.4);
  doc.roundedRect(MARGIN_X, boxY, CONTENT_W, 128, 4, 4, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...BRAND_BLUE);
  doc.text('CHECKLIST DE FONTES OFICIAIS', MARGIN_X + 12, boxY + 20);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...TEXT_DARK);
  doc.text('Onde conferir antes de orientar', MARGIN_X + 12, boxY + 32);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...TEXT_BODY);
  const portals = [
    [
      'Portal do Simples Nacional / PGMEI',
      'Confirmar o valor exato da guia DAS de janeiro e fevereiro de 2027 antes de enviar ao cliente.',
    ],
    [
      'Consulta Optantes (Simples Nacional)',
      'Validar o enquadramento/reenquadramento automático e a situação para opção de 4 a 29/01/2027.',
    ],
    [
      'Portal Regularize (PGFN)',
      'Conferir o extrato a partir de 10/01/2027 observando o código 1573 (contribuição previdenciária).',
    ],
    [
      'Portal e-CAC (Receita Federal)',
      'Checar débitos previdenciários não inscritos em Dívida Ativa e possíveis pendências após 13/10/2026.',
    ],
  ];

  let py = boxY + 48;
  portals.forEach(([name, desc]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...DEEP_NAVY);
    doc.text(sanitizePdfText(name), MARGIN_X + 12, py);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...TEXT_BODY);
    doc.text(sanitizePdfText(desc), MARGIN_X + 12, py + 5.2, { maxWidth: CONTENT_W - 24 });
    py += 18;
  });

  // Legal notice bottom
  doc.setDrawColor(...BORDER_LIGHT);
  doc.line(MARGIN_X, 240, PAGE_W - MARGIN_X, 240);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...DEEP_NAVY);
  doc.text('MEI 2027 Sem Travar - guia rápido do contador', MARGIN_X, 252);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(sanitizePdfText(FOOTER_DISCLAIMER), MARGIN_X, 260, {
    maxWidth: CONTENT_W,
    lineHeightFactor: 1.45,
  });
}

function drawTocPage(doc: jsPDF, entries: TocEntry[]) {
  doc.setPage(2);
  // White clean canvas
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  // Top accent bar
  doc.setFillColor(...BRAND_BLUE);
  doc.rect(MARGIN_X, 20, 18, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(...TEXT_DARK);
  doc.text('Sumário', MARGIN_X, 34);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(
    sanitizePdfText('Clique em qualquer capítulo abaixo para ir direto à página desejada.'),
    MARGIN_X,
    42
  );

  doc.setDrawColor(...BORDER_LIGHT);
  doc.setLineWidth(0.4);
  doc.line(MARGIN_X, 49, PAGE_W - MARGIN_X, 49);

  let y = 60;
  entries.forEach((entry) => {
    const rowStartY = y - 6;

    // Chapter number badge text (clean editorial style, no pill clutter)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...BRAND_BLUE);
    doc.text(entry.number, MARGIN_X, y);

    // Chapter title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...TEXT_DARK);
    doc.text(sanitizePdfText(entry.title), MARGIN_X + 12, y);

    // Page number aligned right
    const pageStr = String(entry.page).padStart(2, '0');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...BRAND_BLUE);
    doc.text(pageStr, PAGE_W - MARGIN_X, y, { align: 'right' });

    // Subtle dotted leader between title and page number
    const titleWidth = doc.getTextWidth(sanitizePdfText(entry.title));
    const lineStart = Math.min(PAGE_W - MARGIN_X - 14, MARGIN_X + 12 + titleWidth + 3);
    const lineEnd = PAGE_W - MARGIN_X - 10;
    if (lineEnd > lineStart + 4) {
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.3);
      doc.setLineDashPattern([0.8, 1.4], 0);
      doc.line(lineStart, y - 0.8, lineEnd, y - 0.8);
      doc.setLineDashPattern([], 0);
    }

    // Brief chapter description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(sanitizePdfText(entry.subtitle), MARGIN_X + 12, y + 4.8, {
      maxWidth: CONTENT_W - 22,
    });

    // Subtle hairline separator
    doc.setDrawColor(241, 245, 249);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_X, y + 9.2, PAGE_W - MARGIN_X, y + 9.2);

    // Internal clickable PDF link jumping directly to the target page
    doc.link(MARGIN_X, rowStartY, CONTENT_W, 15, { pageNumber: entry.page });

    y += 16.5;
  });

  // "Como usar" callout box at bottom of TOC
  const tipY = 247;
  doc.setFillColor(...SOFT_BLUE_BG);
  doc.setDrawColor(191, 219, 254);
  doc.setLineWidth(0.4);
  doc.roundedRect(MARGIN_X, tipY, CONTENT_W, 30, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...DEEP_NAVY);
  doc.text('COMO USAR ESTE GUIA NO ATENDIMENTO', MARGIN_X + 6, tipY + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...TEXT_BODY);
  doc.text(
    sanitizePdfText(
      'Cada tema traz a resposta direta em destaque, o passo a passo operacional, o prazo (quando houver), os avisos obrigatórios de confirmação e o texto pronto para enviar ao cliente.'
    ),
    MARGIN_X + 6,
    tipY + 14.5,
    { maxWidth: CONTENT_W - 12, lineHeightFactor: 1.4 }
  );

  doc.setDrawColor(...BORDER_LIGHT);
  doc.setLineWidth(0.25);
  doc.line(MARGIN_X, PAGE_H - 13, PAGE_W - MARGIN_X, PAGE_H - 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(sanitizePdfText(MANUAL_DISCLAIMER), MARGIN_X, PAGE_H - 8.5);
}

function drawChapterHeader(doc: jsPDF, chapter: EbookChapterDef): number {
  doc.setFillColor(...SOFT_BLUE_BG);
  doc.roundedRect(MARGIN_X, TOP_Y, CONTENT_W, 25, 3, 3, 'F');

  doc.setFillColor(...BRAND_BLUE);
  doc.rect(MARGIN_X, TOP_Y, 3, 25, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...BRAND_BLUE);
  doc.text(`CAPÍTULO ${chapter.number}`, MARGIN_X + 8, TOP_Y + 8.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(...TEXT_DARK);
  doc.text(sanitizePdfText(chapter.title), MARGIN_X + 8, TOP_Y + 16.5, {
    maxWidth: CONTENT_W - 14,
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(sanitizePdfText(chapter.subtitle), MARGIN_X + 8, TOP_Y + 21.8, {
    maxWidth: CONTENT_W - 14,
  });

  return TOP_Y + 32;
}

function measureCardHeight(doc: jsPDF, card: GuideCard): number {
  const innerW = CONTENT_W - 12;
  let h = 10; // top pad + meta

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  const titleLines = doc.splitTextToSize(sanitizePdfText(card.title), innerW);
  h += titleLines.length * 5.2 + 3;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const ansLines = doc.splitTextToSize(sanitizePdfText(card.shortAnswer), innerW - 6);
  h += ansLines.length * 4.4 + 8;

  if (card.extraType === 'teto-comparison') {
    h += 25;
  } else if (card.extraType === 'das-scenarios') {
    h += 72;
  } else if (card.extraType === 'nano-comparison') {
    h += 33;
  }

  if (card.deadline) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    const dlLines = doc.splitTextToSize(sanitizePdfText(`Prazo: ${card.deadline}`), innerW);
    h += dlLines.length * 4 + 3.5;
  }

  if (card.warning) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    const wText = sanitizePdfText(
      `${card.warningTitle ? card.warningTitle + ': ' : 'Aviso: '}${card.warning}`
    );
    const wLines = doc.splitTextToSize(wText, innerW - 6);
    h += wLines.length * 3.9 + 8.5;
  }

  // Steps
  h += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  card.steps.forEach((step, idx) => {
    const stepLines = doc.splitTextToSize(sanitizePdfText(`${idx + 1}. ${step}`), innerW - 2);
    h += stepLines.length * 4.1 + 1.2;
  });

  // Client message
  h += 8;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.8);
  const msgLines = doc.splitTextToSize(sanitizePdfText(card.clientMessage), innerW - 6);
  h += msgLines.length * 4.0 + 10;

  return h;
}

function drawCard(doc: jsPDF, card: GuideCard, startY: number): number {
  const innerW = CONTENT_W - 12;
  const x = MARGIN_X + 6;
  const cardHeight = measureCardHeight(doc, card);

  // Outer card frame
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...BORDER_LIGHT);
  doc.setLineWidth(0.35);
  doc.roundedRect(MARGIN_X, startY, CONTENT_W, cardHeight, 3, 3, 'FD');

  let y = startY + 7;

  // Quiet metadata
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(
    sanitizePdfText(`${card.categoryLabel}  ·  Consulta ${String(card.number).padStart(2, '0')}`),
    x,
    y
  );
  y += 5.5;

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.setTextColor(...TEXT_DARK);
  const titleLines = doc.splitTextToSize(sanitizePdfText(card.title), innerW);
  doc.text(titleLines, x, y);
  y += titleLines.length * 5.2 + 1.8;

  // Short highlighted answer box
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const ansLines = doc.splitTextToSize(sanitizePdfText(card.shortAnswer), innerW - 6);
  const ansBoxH = ansLines.length * 4.4 + 5;
  doc.setFillColor(...SOFT_BLUE_BG);
  doc.roundedRect(x, y - 3, innerW, ansBoxH, 2, 2, 'F');
  doc.setTextColor(...DEEP_NAVY);
  doc.text(ansLines, x + 3, y + 1.5, { lineHeightFactor: 1.32 });
  y += ansBoxH + 2.5;

  // Extra comparison tables
  if (card.extraType === 'teto-comparison') {
    const colW = innerW / 3;
    doc.setFillColor(...CANVAS_BG);
    doc.setDrawColor(...BORDER_LIGHT);
    doc.roundedRect(x, y - 1, innerW, 20.5, 2, 2, 'FD');

    const cols = [
      { label: 'Ano 2026 (MEI geral)', val: 'R$ 81.000', sub: 'Teto vigente no ano', color: TEXT_DARK },
      { label: 'Ano 2027 (novo)', val: 'R$ 110.000', sub: 'Média: R$ 9.166,67/mês', color: BRAND_BLUE },
      { label: 'Ano 2028 (MEI geral)', val: 'R$ 140.000', sub: 'LC nº 238/2026', color: TEXT_DARK },
    ];
    cols.forEach((col, i) => {
      const cx = x + i * colW + 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...TEXT_MUTED);
      doc.text(col.label, cx, y + 4.5);
      doc.setFontSize(12);
      doc.setTextColor(...col.color);
      doc.text(col.val, cx, y + 10.2);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.3);
      doc.setTextColor(...TEXT_BODY);
      doc.text(sanitizePdfText(col.sub), cx, y + 14.5);
    });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(
      sanitizePdfText('MEI caminhoneiro (art. 18-F): mantido em R$ 251.600,00/ano (20%: R$ 301.920,00).'),
      x + 4,
      y + 18.2
    );
    y += 24;
  } else if (card.extraType === 'das-scenarios') {
    // Summary strip
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...TEXT_BODY);
    doc.text(
      'Salário mínimo 2027: R$ 1.743,00   ·   INSS MEI (5%): R$ 87,15   ·   INSS Caminhoneiro (12%): R$ 209,16',
      x,
      y + 2
    );
    y += 5;

    // Table header
    const c1 = innerW * 0.56;
    const c2 = innerW * 0.22;
    const c3 = innerW * 0.22;
    doc.setFillColor(...DEEP_NAVY);
    doc.rect(x, y, innerW, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(255, 255, 255);
    doc.text('Atividade', x + 2.5, y + 4.7);
    doc.text('Sem CBS/IBS', x + c1 + c2 - 2.5, y + 4.7, { align: 'right' });
    doc.text('Com R$ 1 CBS/IBS', x + innerW - 2.5, y + 4.7, { align: 'right' });
    y += 7;

    const allRows = [
      ...DAS_SCENARIOS_2027.map((r) => ({ ...r, isCam: false })),
      ...DAS_CAMINHONEIRO_SCENARIOS_2027.map((r) => ({ ...r, isCam: true })),
    ];

    allRows.forEach((row) => {
      const rh = 8.4;
      doc.setFillColor(row.isCam ? 247 : 255, row.isCam ? 250 : 255, row.isCam ? 255 : 255);
      doc.setDrawColor(...BORDER_LIGHT);
      doc.setLineWidth(0.2);
      doc.rect(x, y, innerW, rh, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.4);
      doc.setTextColor(...TEXT_DARK);
      doc.text(sanitizePdfText(row.atividade), x + 2.5, y + 3.6, { maxWidth: c1 - 4 });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.6);
      doc.setTextColor(...TEXT_MUTED);
      doc.text(sanitizePdfText(row.detalhe), x + 2.5, y + 6.9);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...TEXT_DARK);
      doc.text(row.semCbsIbs, x + c1 + c2 - 2.5, y + 5.2, { align: 'right' });

      if (row.isCam) {
        doc.setFontSize(6.6);
        doc.setTextColor(...AMBER_TEXT);
        doc.text(row.comCbsIbs, x + innerW - 2.5, y + 5.2, { align: 'right' });
      } else {
        doc.setFontSize(8.2);
        doc.setTextColor(...BRAND_BLUE);
        doc.text(row.comCbsIbs, x + innerW - 2.5, y + 5.2, { align: 'right' });
      }

      y += rh;
    });

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(
      'Nenhum valor acima deve ser tratado como definitivo sem confirmação direta no PGMEI.',
      x,
      y + 3.8
    );
    y += 5;
  } else if (card.extraType === 'nano-comparison') {
    const col1 = innerW * 0.24;
    const col2 = innerW * 0.32;
    const col3 = innerW * 0.44;
    doc.setFillColor(...DEEP_NAVY);
    doc.rect(x, y, innerW, 6.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(255, 255, 255);
    doc.text('Ponto', x + 2.5, y + 4.4);
    doc.text('MEI', x + col1 + 2.5, y + 4.4);
    doc.text('Nanoempreendedor', x + col1 + col2 + 2.5, y + 4.4);
    y += 6.5;

    const rows = [
      ['Cadastro', 'Possui CNPJ', 'Pessoa física (dispensado de CNPJ)'],
      ['Receita 2027', 'Até R$ 110 mil', 'Até R$ 55 mil (metade do teto)'],
      ['Nota fiscal', 'Obrigatória para PJ', 'Dispensado de NF eletrônica (Decreto 13.140/26)'],
    ];
    rows.forEach((r) => {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...BORDER_LIGHT);
      doc.setLineWidth(0.2);
      doc.rect(x, y, innerW, 7, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...TEXT_DARK);
      doc.text(r[0], x + 2.5, y + 4.6);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...TEXT_BODY);
      doc.text(r[1], x + col1 + 2.5, y + 4.6, { maxWidth: col2 - 4 });
      doc.text(sanitizePdfText(r[2]), x + col1 + col2 + 2.5, y + 4.6, { maxWidth: col3 - 4 });
      y += 7;
    });
    y += 3.5;
  }

  // Deadline line
  if (card.deadline) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...BRAND_BLUE);
    const dlLines = doc.splitTextToSize(sanitizePdfText(`Prazo: ${card.deadline}`), innerW);
    doc.text(dlLines, x, y + 1);
    y += dlLines.length * 4 + 2.5;
  }

  // Mandatory warning box
  if (card.warning) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    const wText = sanitizePdfText(
      `${card.warningTitle ? card.warningTitle + ': ' : 'Aviso: '}${card.warning}`
    );
    const wLines = doc.splitTextToSize(wText, innerW - 6);
    const wBoxH = wLines.length * 3.9 + 5;
    doc.setFillColor(...AMBER_BG);
    doc.setDrawColor(...AMBER_BORDER);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y - 2, innerW, wBoxH, 2, 2, 'FD');
    doc.setTextColor(...AMBER_TEXT);
    doc.text(wLines, x + 3, y + 2, { lineHeightFactor: 1.28 });
    y += wBoxH + 2.5;
  }

  // Steps
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...TEXT_MUTED);
  doc.text('PASSO A PASSO', x, y + 1.5);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...TEXT_BODY);
  card.steps.forEach((step, idx) => {
    const stepLines = doc.splitTextToSize(sanitizePdfText(`${idx + 1}. ${step}`), innerW - 2);
    doc.text(stepLines, x + 1, y, { lineHeightFactor: 1.28 });
    y += stepLines.length * 4.1 + 1.2;
  });

  // Client message box
  y += 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...TEXT_MUTED);
  doc.text('O QUE FALAR PARA O CLIENTE', x, y + 1);
  y += 3.5;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.8);
  const msgLines = doc.splitTextToSize(sanitizePdfText(card.clientMessage), innerW - 6);
  const msgBoxH = msgLines.length * 4.0 + 4.5;
  doc.setFillColor(...CANVAS_BG);
  doc.setDrawColor(...BORDER_LIGHT);
  doc.setLineWidth(0.25);
  doc.roundedRect(x, y - 1, innerW, msgBoxH, 2, 2, 'FD');
  doc.setTextColor(...TEXT_DARK);
  doc.text(msgLines, x + 3, y + 3, { lineHeightFactor: 1.28 });

  return startY + cardHeight + 6;
}

function drawScriptsChapter(doc: jsPDF, startY: number) {
  let y = startY;
  const innerW = CONTENT_W - 12;

  WHATSAPP_SCRIPTS.forEach((script) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const msgLines = doc.splitTextToSize(sanitizePdfText(script.message), innerW - 6);
    const h = 19 + msgLines.length * 4.15 + 7;

    if (y + h > BOTTOM_Y) {
      doc.addPage();
      y = TOP_Y;
    }

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER_LIGHT);
    doc.setLineWidth(0.35);
    doc.roundedRect(MARGIN_X, y, CONTENT_W, h, 3, 3, 'FD');

    const x = MARGIN_X + 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...BRAND_BLUE);
    doc.text(`SCRIPT ${String(script.number).padStart(2, '0')}`, x, y + 6.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...TEXT_DARK);
    doc.text(sanitizePdfText(script.title), x, y + 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(sanitizePdfText(script.summary), x, y + 16.5, { maxWidth: innerW });

    const boxY = y + 19.5;
    const boxH = msgLines.length * 4.15 + 5;
    doc.setFillColor(...CANVAS_BG);
    doc.setDrawColor(...BORDER_LIGHT);
    doc.setLineWidth(0.2);
    doc.roundedRect(x, boxY, innerW, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
    doc.setTextColor(...TEXT_DARK);
    doc.text(msgLines, x + 3, boxY + 4.3, { lineHeightFactor: 1.3 });

    y += h + 5.5;
  });
}

function drawCalendarChapter(doc: jsPDF, startY: number) {
  let y = startY;
  const dateColW = 36;
  const textW = CONTENT_W - dateColW - 14;

  CALENDAR_GROUPS.forEach((group) => {
    // Estimate group height
    let groupH = 12;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    group.entries.forEach((entry) => {
      const descLines = doc.splitTextToSize(sanitizePdfText(entry.description), textW);
      groupH += Math.max(12, 6 + descLines.length * 3.9 + 4);
    });

    if (y + groupH > BOTTOM_Y) {
      doc.addPage();
      y = TOP_Y;
    }

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER_LIGHT);
    doc.setLineWidth(0.35);
    doc.roundedRect(MARGIN_X, y, CONTENT_W, groupH, 3, 3, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...DEEP_NAVY);
    doc.text(sanitizePdfText(group.monthLabel), MARGIN_X + 6, y + 7.5);

    doc.setDrawColor(...BORDER_LIGHT);
    doc.line(MARGIN_X + 6, y + 10.5, PAGE_W - MARGIN_X - 6, y + 10.5);

    let ry = y + 15.5;
    group.entries.forEach((entry, idx) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...BRAND_BLUE);
      doc.text(sanitizePdfText(entry.dateLabel), MARGIN_X + 6, ry);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...TEXT_DARK);
      doc.text(sanitizePdfText(entry.title), MARGIN_X + 6 + dateColW, ry, { maxWidth: textW });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.setTextColor(...TEXT_BODY);
      const descLines = doc.splitTextToSize(sanitizePdfText(entry.description), textW);
      doc.text(descLines, MARGIN_X + 6 + dateColW, ry + 4.4, { lineHeightFactor: 1.28 });

      const rowH = Math.max(12, 6 + descLines.length * 3.9 + 4);
      if (idx < group.entries.length - 1) {
        doc.setDrawColor(241, 245, 249);
        doc.line(MARGIN_X + 6, ry + rowH - 4.2, PAGE_W - MARGIN_X - 6, ry + rowH - 4.2);
      }
      ry += rowH;
    });

    y += groupH + 6;
  });
}

function drawFormulasChapter(doc: jsPDF, startY: number) {
  let y = startY;

  const drawInfoBox = (title: string, lines: string[], highlight?: string) => {
    const innerW = CONTENT_W - 12;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.3);
    let totalLinesH = 0;
    const wrapped = lines.map((line) => {
      const l = doc.splitTextToSize(sanitizePdfText(line), innerW);
      totalLinesH += l.length * 4.4 + 2;
      return l;
    });
    const hlH = highlight ? 10 : 0;
    const boxH = 14 + totalLinesH + hlH;

    if (y + boxH > BOTTOM_Y) {
      doc.addPage();
      y = TOP_Y;
    }

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER_LIGHT);
    doc.setLineWidth(0.35);
    doc.roundedRect(MARGIN_X, y, CONTENT_W, boxH, 3, 3, 'FD');

    const x = MARGIN_X + 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...DEEP_NAVY);
    doc.text(sanitizePdfText(title), x, y + 8);

    let ly = y + 14.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(...TEXT_BODY);
    wrapped.forEach((wl) => {
      doc.text(wl, x, ly, { lineHeightFactor: 1.32 });
      ly += wl.length * 4.4 + 2;
    });

    if (highlight) {
      doc.setFillColor(...SOFT_BLUE_BG);
      doc.roundedRect(x, ly - 1.5, innerW, 8.5, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.7);
      doc.setTextColor(...BRAND_BLUE);
      doc.text(sanitizePdfText(highlight), x + 3, ly + 4);
    }

    y += boxH + 6;
  };

  drawInfoBox(
    '1. Calculadora de desenquadramento e projeção',
    [
      'Teto anual: MEI geral = R$ 81.000 (2026) ou R$ 110.000 (2027); MEI caminhoneiro = R$ 251.600.',
      'Meses de atividade no ano = 13 - mês de início (fração de mês conta como mês inteiro).',
      'Teto aplicável = (teto anual / 12) x meses de atividade no ano.',
      'Faixa de até 20% = teto aplicável x 1,2.',
      'Percentual já usado = (faturamento acumulado / teto aplicável) x 100.',
      'Média mensal = faturamento acumulado / meses já decorridos.',
      'Projeção anual = média mensal x meses de atividade no ano.',
    ],
    'Exemplos conferidos: 2027, R$ 60 mil / 6m -> projeção R$ 120.000 (amarela, até R$ 132.000) | Abertura jul/2027 -> teto R$ 55.000'
  );

  drawInfoBox(
    '2. Calculadora de honorário mínimo do atendimento MEI',
    [
      'Custo da hora = custos fixos mensais do escritório / horas produtivas por mês.',
      'Base = (horas dedicadas ao cliente x custo da hora) + custos diretos do cliente.',
      'Honorário mínimo = base / (1 - imposto% - margem%), arredondado para cima até o próximo final ,90.',
      'Regra de validação: horas produtivas deve ser maior que zero e (imposto% + margem%) menor que 100%.',
    ],
    'Exemplo conferido: R$ 6.000 / 120h = R$ 50/h | 3h + R$ 10 = base R$ 160 | 10% imposto + 20% margem -> R$ 228,90'
  );

  drawInfoBox(
    '3. Bases legais conferidas (dezembro/2026)',
    [
      'Lei Complementar nº 238, de 21/10/2026: novo teto (R$ 110 mil em 2027 e R$ 140 mil em 2028), até 2 empregados e perdão previdenciário.',
      'Resolução CGSN nº 198, de 16/11/2026 (art. 144-G): transição e reenquadramento de 2026 para 2027.',
      'Portaria Conjunta RFB/PGFN nº 740, de 22/10/2026: regras do perdão de INSS vencido até 13/10/2026.',
      'Decreto nº 13.140/2026 e Resolução CGSN nº 195/2026 (art. 106-C): DASN-SIMEI como documento fiscal para PF e nanoempreendedor.',
      'Decreto nº 13.219/2026: salário mínimo de 2027 fixado em R$ 1.743,00.',
    ]
  );
}

function addRunningHeadersAndFooters(
  doc: jsPDF,
  chapterByPage: Map<number, string>,
  totalPages: number
) {
  for (let p = 1; p <= totalPages; p++) {
    // Skip cover (1), TOC (2), and back cover (last page)
    if (p === 1 || p === 2 || p === totalPages) continue;

    doc.setPage(p);

    // Running header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...BRAND_BLUE);
    doc.text('MEI 2027 SEM TRAVAR', MARGIN_X, 13);

    const chapName = chapterByPage.get(p) ?? '';
    if (chapName) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...TEXT_MUTED);
      doc.text(sanitizePdfText(chapName), PAGE_W - MARGIN_X, 13, { align: 'right' });
    }

    doc.setDrawColor(...BORDER_LIGHT);
    doc.setLineWidth(0.25);
    doc.line(MARGIN_X, 16, PAGE_W - MARGIN_X, 16);

    // Running footer with mandatory disclaimer on every content page
    doc.setDrawColor(...BORDER_LIGHT);
    doc.setLineWidth(0.25);
    doc.line(MARGIN_X, PAGE_H - 13, PAGE_W - MARGIN_X, PAGE_H - 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(sanitizePdfText(MANUAL_DISCLAIMER), MARGIN_X, PAGE_H - 8.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...DEEP_NAVY);
    doc.text(`Página ${p} de ${totalPages}`, PAGE_W - MARGIN_X, PAGE_H - 8.5, {
      align: 'right',
    });
  }
}

export interface GeneratedPdfInfo {
  filename: string;
  pageCount: number;
  blobUrl: string;
}

export function buildEbookPdfDocument(): {
  doc: jsPDF;
  filename: string;
  pageCount: number;
  tocEntries: TocEntry[];
} {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  doc.setProperties({
    title: 'MEI 2027 Sem Travar: guia rápido do contador',
    subject: 'Guia completo MEI 2027 para contadores',
    author: 'MEI 2027 Sem Travar',
  });

  // Page 1: Cover
  drawCoverPage(doc);

  // Page 2: Reserved for Table of Contents (drawn after page numbers are known)
  doc.addPage();

  const tocEntries: TocEntry[] = [];
  const chapterByPage = new Map<number, string>();

  const registerPageChapter = (pageNum: number, label: string) => {
    chapterByPage.set(pageNum, label);
  };

  // Pages 3+: Chapters
  EBOOK_CHAPTERS.forEach((chapter) => {
    doc.addPage();
    const startPage = doc.getNumberOfPages();
    const label = `Capítulo ${chapter.number} · ${chapter.title}`;
    registerPageChapter(startPage, label);

    tocEntries.push({
      number: chapter.number,
      title: chapter.title,
      subtitle: chapter.subtitle,
      page: startPage,
    });

    let y = drawChapterHeader(doc, chapter);

    if (chapter.type === 'cards' && chapter.cardIds) {
      chapter.cardIds.forEach((id) => {
        const card = getCardById(id);
        if (!card) return;
        const needed = measureCardHeight(doc, card);
        if (y + needed > BOTTOM_Y && y > TOP_Y + 35) {
          doc.addPage();
          y = TOP_Y;
          registerPageChapter(doc.getNumberOfPages(), label);
        } else if (y + needed > BOTTOM_Y) {
          doc.addPage();
          y = TOP_Y;
          registerPageChapter(doc.getNumberOfPages(), label);
        }
        y = drawCard(doc, card, y);
        registerPageChapter(doc.getNumberOfPages(), label);
      });
    } else if (chapter.type === 'scripts') {
      const beforePage = doc.getNumberOfPages();
      drawScriptsChapter(doc, y);
      const afterPage = doc.getNumberOfPages();
      for (let p = beforePage; p <= afterPage; p++) registerPageChapter(p, label);
    } else if (chapter.type === 'calendar') {
      const beforePage = doc.getNumberOfPages();
      drawCalendarChapter(doc, y);
      const afterPage = doc.getNumberOfPages();
      for (let p = beforePage; p <= afterPage; p++) registerPageChapter(p, label);
    } else if (chapter.type === 'formulas') {
      const beforePage = doc.getNumberOfPages();
      drawFormulasChapter(doc, y);
      const afterPage = doc.getNumberOfPages();
      for (let p = beforePage; p <= afterPage; p++) registerPageChapter(p, label);
    }
  });

  // Back cover
  drawBackCover(doc);

  const totalPages = doc.getNumberOfPages();

  // Fill Page 2 Table of Contents with exact real page numbers & clickable links
  drawTocPage(doc, tocEntries);

  // Stamp running headers and page numbers across all content pages
  addRunningHeadersAndFooters(doc, chapterByPage, totalPages);

  return {
    doc,
    filename: 'MEI-2027-Sem-Travar-Guia-do-Contador.pdf',
    pageCount: totalPages,
    tocEntries,
  };
}

export function downloadEbookPdf(): GeneratedPdfInfo {
  const { doc, filename, pageCount } = buildEbookPdfDocument();
  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Keep blob URL alive briefly for mobile browsers / preview tabs
  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 60000);

  return { filename, pageCount, blobUrl };
}
