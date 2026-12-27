import { useMemo, useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { MONTHS_PT } from '../data/guideData';
import {
  calcularDesenquadramento,
  calcularHonorario,
  formatBRL,
  formatPercent,
  type FaixaStatus,
  type TipoMei,
} from '../utils/formatters';
import { CurrencyInput } from './CurrencyInput';

function getFaixaStyles(faixa: FaixaStatus) {
  if (faixa === 'verde') {
    return {
      container: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      badgeText: 'text-emerald-800',
      bar: 'bg-emerald-600',
      Icon: CheckCircle2,
    };
  }
  if (faixa === 'amarelo') {
    return {
      container: 'bg-amber-50 border-amber-200 text-amber-950',
      badgeText: 'text-amber-800',
      bar: 'bg-amber-500',
      Icon: AlertTriangle,
    };
  }
  return {
    container: 'bg-rose-50 border-rose-200 text-rose-950',
    badgeText: 'text-rose-800',
    bar: 'bg-rose-600',
    Icon: AlertCircle,
  };
}

export function CalculatorsSection() {
  // Calculadora 1 — pré-carregada com o teste (a): 2027, MEI Geral, início jan, R$ 60.000, 6 meses
  const [ano, setAno] = useState<2026 | 2027>(2027);
  const [tipoMei, setTipoMei] = useState<TipoMei>('geral');
  const [mesInicio, setMesInicio] = useState<number>(1);
  const [faturamentoAcumulado, setFaturamentoAcumulado] = useState<number>(60000);
  const [mesesDecorridos, setMesesDecorridos] = useState<number>(6);

  // Calculadora 2 — pré-carregada com o teste obrigatório: R$ 6.000, 120h, 3h, R$ 10, 10%, 20% -> R$ 228,90
  const [custosFixos, setCustosFixos] = useState<number>(6000);
  const [horasProdutivas, setHorasProdutivas] = useState<string>('120');
  const [horasCliente, setHorasCliente] = useState<string>('3');
  const [custosDiretos, setCustosDiretos] = useState<number>(10);
  const [impostoPercent, setImpostoPercent] = useState<string>('10');
  const [margemPercent, setMargemPercent] = useState<number>(20);

  const resDesenq = useMemo(
    () =>
      calcularDesenquadramento({
        ano,
        tipoMei,
        mesInicio,
        faturamentoAcumulado,
        mesesDecorridos,
      }),
    [ano, tipoMei, mesInicio, faturamentoAcumulado, mesesDecorridos]
  );

  const resHonorario = useMemo(
    () =>
      calcularHonorario({
        custosFixos,
        horasProdutivas: Number(horasProdutivas.replace(',', '.')),
        horasCliente: Number(horasCliente.replace(',', '.')),
        custosDiretos,
        impostoPercent: Number(impostoPercent.replace(',', '.')),
        margemPercent,
      }),
    [custosFixos, horasProdutivas, horasCliente, custosDiretos, impostoPercent, margemPercent]
  );

  const faixaProjStyle = getFaixaStyles(resDesenq.faixaProjecao);
  const FaixaProjIcon = faixaProjStyle.Icon;

  const faixaAtualStyle = getFaixaStyles(resDesenq.faixaAtual);
  const FaixaAtualIcon = faixaAtualStyle.Icon;

  const barWidth = Math.min(100, Math.max(0, resDesenq.percentualUsado));
  const usedBarClass = resDesenq.jaPassouDoTeto
    ? resDesenq.faixaAtual === 'vermelho'
      ? 'bg-rose-600'
      : 'bg-amber-500'
    : 'bg-[#1D63FF]';

  function loadTestA() {
    setAno(2027);
    setTipoMei('geral');
    setMesInicio(1);
    setFaturamentoAcumulado(60000);
    setMesesDecorridos(6);
  }

  function loadTestB() {
    setAno(2027);
    setTipoMei('geral');
    setMesInicio(7);
    setFaturamentoAcumulado(0);
    setMesesDecorridos(1);
  }

  function resetHonorario() {
    setCustosFixos(6000);
    setHorasProdutivas('120');
    setHorasCliente('3');
    setCustosDiretos(10);
    setImpostoPercent('10');
    setMargemPercent(20);
  }

  const maxMesesDecorridos = 13 - mesInicio;

  return (
    <div className="space-y-8">
      {/* Calculadora 1 — Desenquadramento e projeção */}
      <section
        aria-labelledby="calc-desenq-title"
        className="rounded-2xl bg-white p-5 sm:p-7 shadow-[0_2px_12px_rgba(15,23,42,0.05)] border border-slate-200/70"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Calculadora 1</p>
            <h2
              id="calc-desenq-title"
              className="mt-1 text-xl sm:text-2xl font-bold text-slate-900"
            >
              Desenquadramento e projeção
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Confira o teto aplicável (com proporcionalidade por início de atividade) e projete o
              fechamento do ano.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={loadTestA}
              className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              Exemplo R$ 60 mil / 6 meses
            </button>
            <button
              type="button"
              onClick={loadTestB}
              className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              Abertura julho/2027
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Entradas */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <span className="block text-sm font-medium text-slate-800" id="tipo-mei-label">
                Categoria do MEI
              </span>
              <div
                role="group"
                aria-labelledby="tipo-mei-label"
                className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1"
              >
                <button
                  type="button"
                  onClick={() => setTipoMei('geral')}
                  aria-pressed={tipoMei === 'geral'}
                  className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    tipoMei === 'geral'
                      ? 'bg-[#1D63FF] text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  MEI Geral
                </button>
                <button
                  type="button"
                  onClick={() => setTipoMei('caminhoneiro')}
                  aria-pressed={tipoMei === 'caminhoneiro'}
                  className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    tipoMei === 'caminhoneiro'
                      ? 'bg-[#1D63FF] text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  Caminhoneiro
                </button>
              </div>
              {tipoMei === 'caminhoneiro' && (
                <p className="text-xs text-slate-500">
                  A LC nº 238/2026 não alterou o art. 18-F: o teto segue em R$ 251.600,00.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <span className="block text-sm font-medium text-slate-800" id="ano-ref-label">
                Ano de referência
              </span>
              <div
                role="group"
                aria-labelledby="ano-ref-label"
                className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1"
              >
                <button
                  type="button"
                  onClick={() => setAno(2026)}
                  aria-pressed={ano === 2026}
                  className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    ano === 2026
                      ? 'bg-[#1D63FF] text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {tipoMei === 'caminhoneiro' ? '2026 · R$ 251,6 mil' : '2026 · R$ 81 mil'}
                </button>
                <button
                  type="button"
                  onClick={() => setAno(2027)}
                  aria-pressed={ano === 2027}
                  className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    ano === 2027
                      ? 'bg-[#1D63FF] text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {tipoMei === 'caminhoneiro' ? '2027 · R$ 251,6 mil' : '2027 · R$ 110 mil'}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="calc-mes-inicio" className="block text-sm font-medium text-slate-800">
                Mês de início da atividade no ano
              </label>
              <select
                id="calc-mes-inicio"
                value={mesInicio}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setMesInicio(next);
                  const maxAllowed = 13 - next;
                  if (mesesDecorridos > maxAllowed) {
                    setMesesDecorridos(maxAllowed);
                  }
                }}
                className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-base font-medium text-slate-900 hover:border-slate-400 focus:border-[#1D63FF] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/20"
              >
                {MONTHS_PT.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.value}. {m.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500">
                Fração de mês conta como mês inteiro ({resDesenq.mesesAtividadeAno}{' '}
                {resDesenq.mesesAtividadeAno === 1 ? 'mês' : 'meses'} de atividade em {ano}).
              </p>
            </div>

            <CurrencyInput
              id="calc-faturamento"
              label="Faturamento acumulado no ano (R$)"
              value={faturamentoAcumulado}
              onChange={setFaturamentoAcumulado}
            />

            <div className="space-y-1.5">
              <label
                htmlFor="calc-meses-decorridos"
                className="block text-sm font-medium text-slate-800"
              >
                Meses já decorridos no ano
              </label>
              <select
                id="calc-meses-decorridos"
                value={mesesDecorridos}
                onChange={(e) => setMesesDecorridos(Number(e.target.value))}
                className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-base font-medium text-slate-900 tabular-nums hover:border-slate-400 focus:border-[#1D63FF] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/20"
              >
                {Array.from({ length: 12 }, (_, idx) => idx + 1).map((m) => (
                  <option key={m} value={m}>
                    {m} {m === 1 ? 'mês' : 'meses'}
                    {m > maxMesesDecorridos ? ' (acima dos meses de atividade)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Resultados */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#F7FAFF] border border-slate-200/80 p-4">
                <p className="text-xs font-medium text-slate-500">Teto aplicável em {ano}</p>
                <p className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  {formatBRL(resDesenq.tetoAplicavel)}
                </p>
                <p className="mt-1 text-xs text-slate-600 tabular-nums">
                  Limite de até 20%: {formatBRL(resDesenq.faixa20)}
                </p>
              </div>

              <div className="rounded-xl bg-[#F7FAFF] border border-slate-200/80 p-4">
                <p className="text-xs font-medium text-slate-500">Projeção anual pela média</p>
                <p className="mt-1 text-2xl sm:text-3xl font-bold text-[#1D63FF] tabular-nums">
                  {formatBRL(resDesenq.projecaoAnual)}
                </p>
                <p className="mt-1 text-xs text-slate-600 tabular-nums">
                  Média mensal: {formatBRL(resDesenq.mediaMensal)}
                </p>
              </div>
            </div>

            {/* Barra de percentual já usado */}
            <div className="rounded-xl border border-slate-200/80 bg-white p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-slate-700">Percentual do teto já usado</span>
                <span className="text-lg font-bold text-slate-900 tabular-nums">
                  {formatPercent(resDesenq.percentualUsado)}
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={Math.round(resDesenq.percentualUsado)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Percentual do teto já usado"
                className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-100"
              >
                <div
                  className={`h-full rounded-full transition-transform duration-200 origin-left ${usedBarClass}`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>Acumulado: {formatBRL(faturamentoAcumulado)}</span>
                <span>Teto: {formatBRL(resDesenq.tetoAplicavel)}</span>
              </div>
            </div>

            {/* Alerta da projeção */}
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl border p-4 ${faixaProjStyle.container}`}
            >
              <div className="flex items-start gap-3">
                <FaixaProjIcon
                  className={`mt-0.5 h-5 w-5 shrink-0 ${faixaProjStyle.badgeText}`}
                  aria-hidden="true"
                />
                <div>
                  <p className={`text-xs font-bold ${faixaProjStyle.badgeText}`}>
                    Projeção: {resDesenq.tituloProjecao}
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed">
                    {resDesenq.mensagemProjecao}
                  </p>
                </div>
              </div>
            </div>

            {/* Alerta da situação atual se já passou do teto */}
            {resDesenq.jaPassouDoTeto && (
              <div
                role="alert"
                className={`rounded-xl border p-4 ${faixaAtualStyle.container}`}
              >
                <div className="flex items-start gap-3">
                  <FaixaAtualIcon
                    className={`mt-0.5 h-5 w-5 shrink-0 ${faixaAtualStyle.badgeText}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className={`text-xs font-bold ${faixaAtualStyle.badgeText}`}>
                      {resDesenq.tituloAtual}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed">
                      {resDesenq.mensagemAtual}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Calculadora 2 — Honorário mínimo do atendimento MEI */}
      <section
        aria-labelledby="calc-hon-title"
        className="rounded-2xl bg-white p-5 sm:p-7 shadow-[0_2px_12px_rgba(15,23,42,0.05)] border border-slate-200/70"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Calculadora 2</p>
            <h2
              id="calc-hon-title"
              className="mt-1 text-xl sm:text-2xl font-bold text-slate-900"
            >
              Honorário mínimo do atendimento MEI
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Calcule o valor mensal mínimo com arredondamento para cima até o próximo final ,90.
            </p>
          </div>
          <button
            type="button"
            onClick={resetHonorario}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restaurar exemplo</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Entradas */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CurrencyInput
                id="hon-custos-fixos"
                label="Custos fixos mensais (R$)"
                value={custosFixos}
                onChange={setCustosFixos}
              />

              <div className="space-y-1.5">
                <label
                  htmlFor="hon-horas-produtivas"
                  className="block text-sm font-medium text-slate-800"
                >
                  Horas produtivas por mês
                </label>
                <input
                  id="hon-horas-produtivas"
                  type="text"
                  inputMode="numeric"
                  value={horasProdutivas}
                  onChange={(e) => setHorasProdutivas(e.target.value.replace(/[^\d.,]/g, ''))}
                  onFocus={(e) => e.target.select()}
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-base font-medium text-slate-900 tabular-nums hover:border-slate-400 focus:border-[#1D63FF] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="hon-horas-cliente"
                  className="block text-sm font-medium text-slate-800"
                >
                  Horas dedicadas ao cliente/mês
                </label>
                <input
                  id="hon-horas-cliente"
                  type="text"
                  inputMode="decimal"
                  value={horasCliente}
                  onChange={(e) => setHorasCliente(e.target.value.replace(/[^\d.,]/g, ''))}
                  onFocus={(e) => e.target.select()}
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-base font-medium text-slate-900 tabular-nums hover:border-slate-400 focus:border-[#1D63FF] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/20"
                />
              </div>

              <CurrencyInput
                id="hon-custos-diretos"
                label="Custos diretos do cliente (R$)"
                value={custosDiretos}
                onChange={setCustosDiretos}
                helperText="Ex.: certificado, sistemas."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div className="space-y-1.5">
                <label
                  htmlFor="hon-imposto"
                  className="block text-sm font-medium text-slate-800"
                >
                  Imposto estimado (%)
                </label>
                <div className="relative flex items-center">
                  <input
                    id="hon-imposto"
                    type="text"
                    inputMode="decimal"
                    value={impostoPercent}
                    onChange={(e) => setImpostoPercent(e.target.value.replace(/[^\d.,]/g, ''))}
                    onFocus={(e) => e.target.select()}
                    className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white pl-3.5 pr-9 text-base font-medium text-slate-900 tabular-nums hover:border-slate-400 focus:border-[#1D63FF] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 text-sm font-medium text-slate-500"
                  >
                    %
                  </span>
                </div>
                <p className="text-xs text-slate-500">Padrão no exemplo: 10%</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="hon-margem"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Margem desejada (%)
                  </label>
                  <span className="text-sm font-bold text-[#1D63FF] tabular-nums">
                    {margemPercent}%
                  </span>
                </div>
                <div className="pt-2">
                  <input
                    id="hon-margem"
                    type="range"
                    min={0}
                    max={50}
                    step={1}
                    value={margemPercent}
                    onChange={(e) => setMargemPercent(Number(e.target.value))}
                    className="brand-slider w-full"
                  />
                  <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                    <span>0%</span>
                    <span>25%</span>
                    <span>50%</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">Padrão no exemplo: 20%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Resultados */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {resHonorario.error ? (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-950"
              >
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-amber-900">Ajuste os campos para calcular</p>
                  <p className="mt-1 text-sm leading-relaxed">{resHonorario.error}</p>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#EEF4FF] border border-[#1D63FF]/15 p-4">
                    <p className="text-xs font-semibold text-[#0F2A6B]">
                      Honorário mínimo mensal
                    </p>
                    <p className="mt-1 text-3xl sm:text-4xl font-bold text-[#1D63FF] tabular-nums">
                      {formatBRL(resHonorario.honorarioMinimo)}
                    </p>
                    <p className="mt-1 text-xs text-[#0F2A6B]/80">
                      Arredondado para cima até ,90
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F7FAFF] border border-slate-200/80 p-4">
                    <p className="text-xs font-medium text-slate-500">Custo da hora do escritório</p>
                    <p className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                      {formatBRL(resHonorario.custoHora)}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 tabular-nums">
                      Base: {formatBRL(resHonorario.base)}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                  <h3 className="text-xs font-bold text-slate-500 mb-3">
                    Detalhamento linha por linha
                  </h3>
                  <dl className="divide-y divide-slate-100 text-sm">
                    <div className="flex items-center justify-between py-2">
                      <dt className="text-slate-600">
                        Tempo ({horasCliente || '0'} h × {formatBRL(resHonorario.custoHora)})
                      </dt>
                      <dd className="font-semibold text-slate-900 tabular-nums">
                        {formatBRL(resHonorario.custoTempo)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <dt className="text-slate-600">Custos diretos do cliente</dt>
                      <dd className="font-semibold text-slate-900 tabular-nums">
                        {formatBRL(resHonorario.custosDiretos)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <dt className="text-slate-600">Imposto estimado ({impostoPercent || '0'}%)</dt>
                      <dd className="font-semibold text-slate-900 tabular-nums">
                        {formatBRL(resHonorario.impostoValor)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <dt className="text-slate-600">Margem desejada ({margemPercent}%)</dt>
                      <dd className="font-semibold text-slate-900 tabular-nums">
                        {formatBRL(resHonorario.margemValor)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <dt className="text-slate-600">Ajuste de arredondamento (,90)</dt>
                      <dd className="font-semibold text-slate-900 tabular-nums">
                        {formatBRL(resHonorario.ajusteArredondamento)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between pt-2.5">
                      <dt className="font-bold text-slate-900">Honorário mínimo final</dt>
                      <dd className="text-base font-bold text-[#1D63FF] tabular-nums">
                        {formatBRL(resHonorario.honorarioMinimo)}
                      </dd>
                    </div>
                  </dl>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
