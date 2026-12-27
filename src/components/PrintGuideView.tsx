import {
  APP_SUBTITLE,
  CALENDAR_GROUPS,
  DAS_CAMINHONEIRO_SCENARIOS_2027,
  DAS_SCENARIOS_2027,
  FOOTER_DISCLAIMER,
  GUIDE_CARDS,
  WHATSAPP_SCRIPTS,
} from '../data/guideData';
import { EBOOK_CHAPTERS } from '../utils/generateEbookPdf';

export function PrintGuideView() {
  return (
    <div className="hidden print:block text-slate-900">
      {/* Página 1: Capa do e-book */}
      <section
        className="flex flex-col justify-between bg-[#1D63FF] text-white p-10 rounded-none"
        style={{ minHeight: '260mm' }}
      >
        <div>
          <div className="h-1 w-12 bg-white mb-5" />
          <p className="text-xs font-bold tracking-widest text-blue-100">
            GUIA DIGITAL DO CONTADOR · EDIÇÃO 2027
          </p>
          <h1 className="mt-8 text-5xl font-bold leading-tight">
            MEI 2027
            <br />
            Sem Travar
          </h1>
          <div className="mt-6 h-0.5 w-20 bg-blue-200" />
          <p className="mt-6 text-lg text-blue-50 max-w-lg">{APP_SUBTITLE}</p>
          <p className="mt-6 text-sm text-blue-100 leading-relaxed max-w-lg">
            Consulta rápida em menos de 1 minuto durante o atendimento ao cliente MEI: novo teto,
            DAS com dois cenários, DASN-SIMEI, desenquadramento, perdão previdenciário, nota fiscal,
            até 2 empregados, Reforma Tributária, scripts de WhatsApp e calendário completo.
          </p>
        </div>

        <div className="border-t border-blue-300/50 pt-5 text-xs text-blue-50 space-y-1">
          <p className="font-bold text-white mb-1.5">ATUALIZADO EM DEZEMBRO DE 2026</p>
          <p>· Lei Complementar nº 238, de 21/10/2026</p>
          <p>· Resolução CGSN nº 198, de 16/11/2026 (art. 144-G)</p>
          <p>· Resolução CGSN nº 195, de 21/10/2026 (art. 106-C)</p>
          <p>· Portaria Conjunta RFB/PGFN nº 740, de 22/10/2026</p>
          <p>· Decreto nº 13.140/2026 e Decreto nº 13.219/2026</p>
        </div>
      </section>

      {/* Página 2: Sumário */}
      <section className="print-break-before py-6">
        <div className="h-1 w-10 bg-[#1D63FF] mb-4" />
        <h2 className="text-3xl font-bold text-slate-900">Sumário</h2>
        <p className="mt-1 text-sm text-slate-500">
          Organização dos capítulos deste guia de consulta rápida.
        </p>

        <ol className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
          {EBOOK_CHAPTERS.map((chap) => (
            <li key={chap.id} className="py-3.5 flex items-baseline gap-4">
              <span className="text-sm font-bold text-[#1D63FF] tabular-nums w-6">
                {chap.number}
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">{chap.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{chap.subtitle}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Capítulos */}
      {EBOOK_CHAPTERS.map((chap) => (
        <section key={chap.id} className="print-break-before space-y-4">
          <div className="bg-[#EEF4FF] border-l-4 border-[#1D63FF] px-5 py-4 rounded-r-lg">
            <p className="text-xs font-bold text-[#1D63FF]">CAPÍTULO {chap.number}</p>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">{chap.title}</h2>
            <p className="text-xs text-slate-600 mt-0.5">{chap.subtitle}</p>
          </div>

          {chap.type === 'cards' &&
            chap.cardIds?.map((id) => {
              const card = GUIDE_CARDS.find((c) => c.id === id);
              if (!card) return null;
              return (
                <article
                  key={card.id}
                  className="print-break-inside-avoid border border-slate-300 rounded-lg p-4 space-y-2.5"
                >
                  <p className="text-xs font-semibold text-slate-500">
                    {card.categoryLabel} · Consulta {String(card.number).padStart(2, '0')}
                  </p>
                  <h3 className="text-base font-bold text-slate-900">{card.title}</h3>
                  <p className="text-sm font-medium bg-[#EEF4FF] p-3 rounded text-[#0F2A6B]">
                    {card.shortAnswer}
                  </p>

                  {card.extraType === 'das-scenarios' && (
                    <div className="pt-1">
                      <p className="text-xs text-slate-700 mb-1.5">
                        Salário mínimo 2027: <strong>R$ 1.743,00</strong> · INSS MEI (5%):{' '}
                        <strong>R$ 87,15</strong> · INSS Caminhoneiro (12%):{' '}
                        <strong>R$ 209,16</strong>
                      </p>
                      <table className="w-full text-xs border-collapse border border-slate-300">
                        <thead>
                          <tr className="bg-[#0E2F7A] text-white">
                            <th className="border border-slate-300 p-1.5 text-left">Atividade</th>
                            <th className="border border-slate-300 p-1.5 text-right">
                              Sem CBS/IBS
                            </th>
                            <th className="border border-slate-300 p-1.5 text-right">
                              Com R$ 1,00 CBS/IBS
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {DAS_SCENARIOS_2027.map((row) => (
                            <tr key={row.atividade}>
                              <td className="border border-slate-300 p-1.5">
                                <strong>{row.atividade}</strong> ({row.detalhe})
                              </td>
                              <td className="border border-slate-300 p-1.5 text-right font-bold tabular-nums">
                                {row.semCbsIbs}
                              </td>
                              <td className="border border-slate-300 p-1.5 text-right font-bold tabular-nums text-[#1D63FF]">
                                {row.comCbsIbs}
                              </td>
                            </tr>
                          ))}
                          {DAS_CAMINHONEIRO_SCENARIOS_2027.map((row) => (
                            <tr key={row.atividade} className="bg-slate-50">
                              <td className="border border-slate-300 p-1.5">
                                <strong>{row.atividade}</strong> ({row.detalhe})
                              </td>
                              <td className="border border-slate-300 p-1.5 text-right font-bold tabular-nums">
                                {row.semCbsIbs}
                              </td>
                              <td className="border border-slate-300 p-1.5 text-right text-xs font-semibold">
                                {row.comCbsIbs}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {card.deadline && (
                    <p className="text-xs font-bold text-[#1D63FF]">Prazo: {card.deadline}</p>
                  )}

                  {card.warning && (
                    <p className="text-xs border border-amber-400 bg-amber-50 p-2.5 rounded text-amber-950">
                      <strong>{card.warningTitle ? `${card.warningTitle}: ` : 'Aviso: '}</strong>
                      {card.warning}
                    </p>
                  )}

                  <div>
                    <p className="text-xs font-bold text-slate-700">Passo a passo:</p>
                    <ol className="list-decimal pl-5 text-xs space-y-1 text-slate-800 mt-1">
                      {card.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="pt-2 border-t border-slate-200">
                    <p className="text-xs font-bold text-slate-700">O que falar para o cliente:</p>
                    <p className="text-xs text-slate-800 mt-1 whitespace-pre-line bg-slate-50 p-2.5 rounded italic">
                      {card.clientMessage}
                    </p>
                  </div>
                </article>
              );
            })}

          {chap.type === 'scripts' && (
            <div className="space-y-3">
              {WHATSAPP_SCRIPTS.map((script) => (
                <article
                  key={script.id}
                  className="print-break-inside-avoid border border-slate-300 rounded-lg p-3.5"
                >
                  <p className="text-xs font-bold text-[#1D63FF]">
                    SCRIPT {String(script.number).padStart(2, '0')}
                  </p>
                  <h3 className="text-sm font-bold text-slate-900">{script.title}</h3>
                  <p className="text-xs text-slate-600 mb-1.5">{script.summary}</p>
                  <p className="text-xs text-slate-900 whitespace-pre-line bg-slate-50 p-2.5 rounded">
                    {script.message}
                  </p>
                </article>
              ))}
            </div>
          )}

          {chap.type === 'calendar' && (
            <div className="space-y-3">
              {CALENDAR_GROUPS.map((group) => (
                <div key={group.id} className="print-break-inside-avoid space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900">{group.monthLabel}</h3>
                  <ul className="border border-slate-300 rounded-lg divide-y divide-slate-200">
                    {group.entries.map((entry) => (
                      <li key={entry.id} className="p-2.5 text-xs">
                        <strong className="text-[#1D63FF]">{entry.dateLabel}</strong> —{' '}
                        <strong>{entry.title}:</strong> {entry.description}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {chap.type === 'formulas' && (
            <div className="space-y-3 text-xs text-slate-800">
              <div className="border border-slate-300 rounded-lg p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-[#0E2F7A]">
                  1. Desenquadramento e projeção
                </h3>
                <p>
                  MEI geral: teto 2026 = R$ 81.000, teto 2027 = R$ 110.000; MEI caminhoneiro: teto =
                  R$ 251.600.
                </p>
                <p>Meses de atividade = 13 - mês de início (fração conta como mês inteiro).</p>
                <p>Teto aplicável = (teto anual / 12) x meses de atividade.</p>
                <p>Faixa de até 20% = teto aplicável x 1,2.</p>
                <p>Projeção anual = (faturamento acumulado / meses decorridos) x meses de atividade.</p>
              </div>

              <div className="border border-slate-300 rounded-lg p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-[#0E2F7A]">
                  2. Honorário mínimo do atendimento MEI
                </h3>
                <p>Custo da hora = custos fixos mensais / horas produtivas por mês.</p>
                <p>Base = (horas dedicadas ao cliente x custo da hora) + custos diretos.</p>
                <p>
                  Honorário mínimo = base / (1 - imposto% - margem%), arredondado para cima até o
                  próximo final ,90.
                </p>
              </div>
            </div>
          )}
        </section>
      ))}

      {/* Contracapa / Aviso Legal */}
      <section className="print-break-before py-10 space-y-4">
        <div className="border border-slate-300 rounded-xl p-6 space-y-3">
          <p className="text-xs font-bold text-[#1D63FF]">CHECKLIST DE FONTES OFICIAIS</p>
          <h2 className="text-lg font-bold text-slate-900">Onde conferir antes de orientar</h2>
          <ul className="text-xs text-slate-700 space-y-2 list-disc pl-5">
            <li>
              <strong>Portal do Simples Nacional / PGMEI:</strong> confirmar o valor exato da guia
              DAS em janeiro e fevereiro de 2027.
            </li>
            <li>
              <strong>Consulta Optantes:</strong> validar enquadramento e situação para a janela de
              4 a 29/01/2027.
            </li>
            <li>
              <strong>Portal Regularize (PGFN):</strong> conferir extrato a partir de 10/01/2027
              (código 1573).
            </li>
            <li>
              <strong>Portal e-CAC (Receita Federal):</strong> verificar débitos não inscritos em
              Dívida Ativa.
            </li>
          </ul>
        </div>

        <footer className="border-t border-slate-300 pt-4 text-xs text-slate-500">
          {FOOTER_DISCLAIMER}
        </footer>
      </section>
    </div>
  );
}
