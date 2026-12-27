import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Download, Printer, X } from 'lucide-react';
import {
  APP_SUBTITLE,
  GUIDE_CARDS,
  MANUAL_DISCLAIMER,
  WHATSAPP_SCRIPTS,
} from '../data/guideData';
import {
  buildEbookPdfDocument,
  downloadEbookPdf,
  type GeneratedPdfInfo,
} from '../utils/generateEbookPdf';

interface EbookPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EbookPreviewModal({ isOpen, onClose }: EbookPreviewModalProps) {
  const [downloadedInfo, setDownloadedInfo] = useState<GeneratedPdfInfo | null>(null);
  const [downloading, setDownloading] = useState(false);

  const previewMeta = useMemo(() => {
    if (!isOpen) return null;
    try {
      const { pageCount, tocEntries, filename } = buildEbookPdfDocument();
      return { pageCount, tocEntries, filename };
    } catch {
      return null;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setDownloadedInfo(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleDownloadPdf() {
    setDownloading(true);
    try {
      const info = downloadEbookPdf();
      setDownloadedInfo(info);
    } finally {
      window.setTimeout(() => setDownloading(false), 300);
    }
  }

  function handleBrowserPrint() {
    onClose();
    window.setTimeout(() => {
      try {
        window.print();
      } catch {
        // fallback handled by PDF download
      }
    }, 150);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ebook-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-0 sm:p-4 print:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex w-full max-w-3xl max-h-[92vh] flex-col rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl overflow-hidden">
        {/* Topo do modal */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 sm:px-6 py-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <BookOpen className="h-5 w-5 shrink-0 text-[#1D63FF]" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="ebook-modal-title"
                className="text-base sm:text-lg font-bold text-slate-900 truncate"
              >
                E-book em PDF pronto para baixar
              </h2>
              {previewMeta && (
                <p className="text-xs text-slate-500 tabular-nums">
                  Formato A4 · {previewMeta.pageCount} páginas · Capa, sumário clicável e 11 capítulos
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela do e-book"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Corpo rolável: Prévia da capa + sumário */}
        <div className="flex-1 overflow-y-auto bg-[#F7FAFF] p-5 sm:p-6 space-y-5">
          {downloadedInfo && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-950"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold text-emerald-900">PDF gerado e baixado com sucesso</p>
                <p className="text-xs text-emerald-800 mt-0.5">
                  Arquivo: <span className="font-semibold">{downloadedInfo.filename}</span> (
                  {downloadedInfo.pageCount} páginas). Caso o download não inicie automaticamente,
                  clique novamente no botão azul abaixo.
                </p>
              </div>
            </div>
          )}

          {/* Prévia visual da Capa */}
          <div className="overflow-hidden rounded-2xl shadow-md border border-slate-200/80 flex">
            <div className="w-2.5 bg-[#1D63FF] shrink-0" aria-hidden="true" />
            <div className="flex-1">
              <div className="bg-[#1D63FF] px-6 sm:px-8 py-7 sm:py-9 text-white relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-y-0 right-0 w-36 border-l border-blue-300/30 bg-[#164ED4]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(147,197,253,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(147,197,253,0.22) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                <div className="relative">
                  <div className="h-1 w-10 bg-white mb-3.5" aria-hidden="true" />
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold tracking-wide text-blue-100">
                    <span className="rounded border border-blue-200/60 px-2 py-0.5 text-[11px] text-white">
                      EDIÇÃO 2027
                    </span>
                    <span>GUIA DIGITAL DO CONTADOR</span>
                  </div>
                  <h3 className="mt-4 text-3xl sm:text-4xl font-bold leading-none">
                    MEI 2027
                    <span className="block text-2xl sm:text-3xl mt-1.5 font-bold text-blue-50">
                      Sem Travar
                    </span>
                  </h3>
                  <div className="mt-4 h-0.5 w-16 bg-blue-200" aria-hidden="true" />
                  <p className="mt-3 text-sm text-blue-50 max-w-md">{APP_SUBTITLE}</p>
                </div>
              </div>

              {/* Faixa resumo de 3 colunas */}
              <div className="grid grid-cols-3 divide-x divide-blue-700/70 bg-[#0E2F7A] px-4 sm:px-8 py-3.5 text-white">
                <div className="pr-3">
                  <p className="text-lg font-bold tabular-nums">{GUIDE_CARDS.length}</p>
                  <p className="text-[10px] font-semibold text-blue-200 tracking-wide">
                    CONSULTAS RÁPIDAS
                  </p>
                </div>
                <div className="px-3">
                  <p className="text-lg font-bold tabular-nums">{WHATSAPP_SCRIPTS.length}</p>
                  <p className="text-[10px] font-semibold text-blue-200 tracking-wide">
                    SCRIPTS PROFISSIONAIS
                  </p>
                </div>
                <div className="pl-3">
                  <p className="text-lg font-bold tabular-nums">12</p>
                  <p className="text-[10px] font-semibold text-blue-200 tracking-wide">
                    MESES DE CALENDÁRIO
                  </p>
                </div>
              </div>

              {/* Aviso legal na capa */}
              <div className="bg-[#0B2154] px-6 sm:px-8 py-4 space-y-2.5 text-xs text-blue-100">
                <p className="text-[11px] text-blue-200">
                  LC nº 238/2026 · Res. CGSN 195 e 198/2026 · Portaria RFB/PGFN nº 740/2026 ·
                  Decretos 13.140 e 13.219/2026
                </p>
                <div className="rounded-lg border border-blue-400/50 bg-[#123176] px-3.5 py-2.5">
                  <p className="text-[10px] font-bold text-blue-200">AVISO IMPORTANTE</p>
                  <p className="text-xs text-white mt-0.5">{MANUAL_DISCLAIMER}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Prévia do Sumário com páginas reais */}
          {previewMeta && (
            <div className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
              <div className="border-b border-slate-100 pb-3 mb-3 flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900">Sumário do e-book</h3>
                <span className="text-xs text-slate-500">Página</span>
              </div>

              <ol className="divide-y divide-slate-100">
                {previewMeta.tocEntries.map((entry) => (
                  <li
                    key={entry.number}
                    className="py-2.5 flex items-baseline justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        <span className="text-[#1D63FF] mr-2 tabular-nums">{entry.number}</span>
                        {entry.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 pl-6">{entry.subtitle}</p>
                    </div>
                    <span className="text-sm font-bold text-[#1D63FF] tabular-nums shrink-0">
                      {String(entry.page).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Barra de ações fixa */}
        <div className="border-t border-slate-200 bg-white px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-slate-500">
            O botão de download gera o arquivo PDF direto no navegador (funciona no celular e no
            computador).
          </p>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleBrowserPrint}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Imprimir</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-[#1D63FF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#154FD1] disabled:opacity-70 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{downloading ? 'Gerando PDF...' : 'Baixar e-book em PDF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
