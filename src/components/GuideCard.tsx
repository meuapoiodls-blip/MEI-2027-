import { AlertTriangle, ArrowRight, Bookmark, Calendar, ChevronDown } from 'lucide-react';
import { DAS_CAMINHONEIRO_SCENARIOS_2027, DAS_SCENARIOS_2027 } from '../data/guideData';
import type { CategoryId, GuideCard as GuideCardType } from '../types/guide';
import { CopyButton } from './CopyButton';

interface GuideCardProps {
  card: GuideCardType;
  isExpanded: boolean;
  onToggleExpand: (cardId: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (cardId: string) => void;
  onMarkAccessed: (cardId: string) => void;
  onNavigateCategory: (category: CategoryId) => void;
}

export function GuideCard({
  card,
  isExpanded,
  onToggleExpand,
  isFavorite,
  onToggleFavorite,
  onMarkAccessed,
  onNavigateCategory,
}: GuideCardProps) {
  const panelId = `card-panel-${card.id}`;
  const headerId = `card-header-${card.id}`;

  return (
    <article
      id={`card-${card.id}`}
      className={`rounded-2xl bg-white shadow-[0_2px_12px_rgba(15,23,42,0.05)] border transition-shadow duration-150 ${
        isExpanded
          ? 'border-[#1D63FF]/40 shadow-[0_6px_22px_rgba(29,99,255,0.09)]'
          : 'border-slate-200/75 hover:shadow-[0_4px_16px_rgba(29,99,255,0.07)]'
      }`}
    >
      {/* Cabeçalho clicável (sanfona): sempre mostra título + resposta curta */}
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <button
            id={headerId}
            type="button"
            onClick={() => onToggleExpand(card.id)}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className="min-w-0 flex-1 text-left cursor-pointer group"
          >
            <p className="text-xs font-medium text-slate-500">
              {card.categoryLabel}
              <span aria-hidden="true" className="mx-1.5 text-slate-300">
                ·
              </span>
              <span className="tabular-nums">Consulta {String(card.number).padStart(2, '0')}</span>
            </p>
            <h3 className="mt-1.5 text-lg sm:text-xl font-bold leading-snug text-slate-900 group-hover:text-[#1D63FF] transition-colors">
              {card.title}
            </h3>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(card.id);
              onMarkAccessed(card.id);
            }}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remover "${card.title}" dos favoritos`
                : `Salvar "${card.title}" nos favoritos`
            }
            title={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-[#1D63FF]/10 text-[#1D63FF] hover:bg-[#1D63FF]/15'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            <Bookmark
              className="h-5 w-5"
              fill={isFavorite ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Resposta curta sempre visível em destaque */}
        <button
          type="button"
          onClick={() => onToggleExpand(card.id)}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          className="mt-3.5 block w-full text-left cursor-pointer"
        >
          <div className="rounded-xl bg-[#EEF4FF] px-4 py-3.5 text-sm sm:text-[15px] leading-relaxed text-[#0F2A6B] font-medium">
            {card.shortAnswer}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[#1D63FF]">
            <span>{isExpanded ? 'Ocultar orientação completa' : 'Ver passo a passo e texto para o cliente'}</span>
            <ChevronDown
              className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </div>
        </button>
      </div>

      {/* Conteúdo expandido da sanfona */}
      {isExpanded && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          className="border-t border-slate-100 px-5 sm:px-6 pb-5 sm:pb-6 pt-4 space-y-5"
        >
          {/* Comparações especiais quando houver */}
          {card.extraType === 'teto-comparison' && (
            <div className="space-y-3 border-b border-slate-100 pb-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">Ano 2026 (MEI geral)</p>
                  <p className="mt-0.5 text-xl font-bold text-slate-900 tabular-nums">R$ 81.000</p>
                  <p className="text-xs text-slate-500">Teto vigente no ano</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#1D63FF]">Ano 2027 (novo)</p>
                  <p className="mt-0.5 text-xl font-bold text-[#1D63FF] tabular-nums">R$ 110.000</p>
                  <p className="text-xs text-slate-600 tabular-nums">Média: R$ 9.166,67/mês</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Ano 2028 (MEI geral)</p>
                  <p className="mt-0.5 text-xl font-bold text-slate-900 tabular-nums">R$ 140.000</p>
                  <p className="text-xs text-slate-500">Previsto na LC nº 238/2026</p>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                <strong>MEI caminhoneiro (art. 18-F):</strong> não foi alterado pela LC nº
                238/2026, segue em <span className="font-semibold tabular-nums">R$ 251.600,00/ano</span>{' '}
                (tolerância de 20%:{' '}
                <span className="font-semibold tabular-nums">R$ 301.920,00</span>).
              </p>
            </div>
          )}

          {card.extraType === 'das-scenarios' && (
            <div className="space-y-3 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-600">
                <span>
                  Salário mínimo 2027:{' '}
                  <strong className="text-slate-900 tabular-nums">R$ 1.743,00</strong>
                </span>
                <span>
                  INSS MEI (5%):{' '}
                  <strong className="text-slate-900 tabular-nums">R$ 87,15</strong>
                </span>
                <span>
                  INSS Caminhoneiro (12%):{' '}
                  <strong className="text-slate-900 tabular-nums">R$ 209,16</strong>
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[440px] text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-2 pr-3">Atividade</th>
                      <th className="py-2 px-3 text-right">Cenário 1 · Sem CBS/IBS</th>
                      <th className="py-2 pl-3 text-right">Cenário 2 · Com R$ 1,00 CBS/IBS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {DAS_SCENARIOS_2027.map((row) => (
                      <tr key={row.atividade}>
                        <td className="py-2.5 pr-3">
                          <p className="font-semibold text-slate-900">{row.atividade}</p>
                          <p className="text-xs text-slate-500 tabular-nums">{row.detalhe}</p>
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold text-slate-900 tabular-nums">
                          {row.semCbsIbs}
                        </td>
                        <td className="py-2.5 pl-3 text-right font-bold text-[#1D63FF] tabular-nums">
                          {row.comCbsIbs}
                        </td>
                      </tr>
                    ))}
                    {DAS_CAMINHONEIRO_SCENARIOS_2027.map((row) => (
                      <tr key={row.atividade} className="bg-[#F7FAFF]/60">
                        <td className="py-2.5 pr-3">
                          <p className="font-semibold text-slate-900">{row.atividade}</p>
                          <p className="text-xs text-slate-500 tabular-nums">{row.detalhe}</p>
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold text-slate-900 tabular-nums">
                          {row.semCbsIbs}
                        </td>
                        <td className="py-2.5 pl-3 text-right text-xs font-semibold text-amber-800">
                          {row.comCbsIbs}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500">
                Nenhum total acima deve ser passado como único valor definitivo sem conferência no
                PGMEI.
              </p>
            </div>
          )}

          {card.extraType === 'nano-comparison' && (
            <div className="overflow-x-auto border-b border-slate-100 pb-3">
              <table className="w-full min-w-[360px] text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-2 pr-3">Ponto</th>
                    <th className="py-2 px-3">MEI</th>
                    <th className="py-2 pl-3">Nanoempreendedor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900">Cadastro</td>
                    <td className="py-2 px-3">Possui CNPJ</td>
                    <td className="py-2 pl-3">Pessoa física (dispensado de CNPJ)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900">Receita em 2027</td>
                    <td className="py-2 px-3 tabular-nums font-medium">Até R$ 110 mil</td>
                    <td className="py-2 pl-3 tabular-nums font-medium">
                      Até R$ 55 mil (metade do teto)
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900">Nota fiscal</td>
                    <td className="py-2 px-3">Obrigatória para PJ</td>
                    <td className="py-2 pl-3">
                      Dispensado de nota eletrônica nas condições do decreto
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Prazo */}
          {card.deadline && (
            <p className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
              <Calendar className="h-4 w-4 shrink-0 text-[#1D63FF]" aria-hidden="true" />
              <span>{card.deadline}</span>
            </p>
          )}

          {/* Aviso obrigatório */}
          {card.warning && (
            <div
              role="note"
              className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-950"
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                {card.warningTitle && (
                  <p className="text-xs font-bold text-amber-900">{card.warningTitle}</p>
                )}
                <p className="text-xs sm:text-sm leading-relaxed text-amber-950">{card.warning}</p>
              </div>
            </div>
          )}

          {/* Passo a passo */}
          <div>
            <h4 className="text-xs font-bold text-slate-500">Passo a passo</h4>
            <ol className="mt-2 space-y-2 text-sm leading-relaxed text-slate-700 list-decimal pl-5 marker:font-semibold marker:text-[#1D63FF]">
              {card.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          {/* O que falar para o cliente */}
          <div className="border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-bold text-slate-500">O que falar para o cliente</h4>
              <CopyButton
                text={card.clientMessage}
                label="Copiar"
                copiedLabel="Copiado"
                onCopied={() => onMarkAccessed(card.id)}
              />
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-800 whitespace-pre-line">
              {card.clientMessage}
            </p>
          </div>

          {/* Link opcional para calculadora ou DAS */}
          {card.actionLink && (
            <div className="pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  onMarkAccessed(card.id);
                  onNavigateCategory(card.actionLink!.targetCategory);
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1D63FF] hover:text-[#154FD1] transition-colors cursor-pointer"
              >
                <span>{card.actionLink.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
