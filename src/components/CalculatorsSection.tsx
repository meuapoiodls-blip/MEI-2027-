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

const brlWholeFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

function formatBRLCompact(value: number): string {
  if (!Number.isFinite(value)) return 'R$ 0';
  const roundedCents = Math.round(value * 100) / 100;
  if (Math.abs(roundedCents - Math.round(roundedCents)) < 0.005) {
    return brlWholeFormatter.format(Math.round(roundedCents));
  }
  return formatBRL(roundedCents);
}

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

  const percentualProjecao =
    resDesenq.tetoAplicavel > 0
      ? (resDesenq.projecaoAnual / resDesenq.tetoAplicavel) * 100
      : 0;
  const projecaoAcimaDoTeto = resDesenq.projecaoAnual > resDesenq.tetoAplicavel + 1e-6;
  const excessoProjetadoValor = Math.max(0, resDesenq.projecaoAnual - resDesenq.tetoAplicavel);
  const excessoProjetadoPercent = Math.max(0, percentualProjecao - 100);
  const folgaProjetadaPercent = Math.max(0, 100 - percentualProjecao);
  const margem20Valor = Math.max(0, resDesenq.faixa20 - resDesenq.tetoAplicavel);
  const margem20ConsumidaPercent =
    margem20Valor > 0 ? (excessoProjetadoValor / margem20Valor) * 100 : 0;
  const margem20RestanteValor = Math.max(0, margem20Valor - excessoProjetadoValor);

  const excessoAtualValor = Math.max(0, faturamentoAcumulado - resDesenq.tetoAplicavel);
  const excessoAtualPercent = Math.max(0, resDesenq.percentualUsado - 100);
  const teto110kProporcional2026 = (110000 / 12) * resDesenq.mesesAtividadeAno;

  const projScaleMax = Math.max(130, Math.ceil(percentualProjecao / 10) * 10);
  const projMarkerPos = Math.min(100, Math.max(0, (percentualProjecao / projScaleMax) * 100));
  const teto100Pos = Math.min(100, (100 / projScaleMax) * 100);
  const faixa120Pos = Math.min(100, (120 / projScaleMax) * 100);

  const regraExcedente = (() => {
    if (ano === 2026 && tipoMei === 'geral') {
      if (resDesenq.faixaProjecao === 'verde') {
        return 'Em 2026 (teto de R$ 81.000, proporcional se abriu no ano), no ritmo atual não há excedente nem imposto extra a recolher.';
      }
      if (resDesenq.faixaProjecao === 'amarelo') {
        return `Regra de transição 2026 (Res. CGSN nº 198/2026, art. 144-G): permanece ou retorna automaticamente ao SIMEI em 01/01/2027, mas recolhe os tributos sobre o valor excedente (base projetada: ${formatBRLCompact(excessoProjetadoValor)}), apurados na DASN-SIMEI de 2026.`;
      }
      if (resDesenq.projecaoAnual <= teto110kProporcional2026 + 1e-6) {
        return `Acima de 20% do teto de 2026 (mas até ${formatBRLCompact(teto110kProporcional2026)}): desenquadramento retroativo de 2026 (regulariza como Simples Nacional), com janela para pedir novo enquadramento no SIMEI de 4 a 29/01/2027 (excesso comunicado).`;
      }
      return `Acima de ${formatBRLCompact(teto110kProporcional2026)} em 2026: desenquadramento retroativo com recolhimento das diferenças como Simples Nacional. Não pode retornar ao SIMEI em janeiro de 2027.`;
    }
    if (ano === 2027 && tipoMei === 'geral') {
      if (resDesenq.faixaProjecao === 'verde') {
        return 'Em 2027 (LC nº 238/2026), o teto subiu para R$ 110.000 (proporcional se abriu no ano). Valores entre R$ 81.000 e R$ 110.000 não geram excedente em 2027.';
      }
      if (resDesenq.faixaProjecao === 'amarelo') {
        return `Excesso de até 20% em 2027: há recolhimento de tributo sobre o valor excedente (base projetada: ${formatBRLCompact(excessoProjetadoValor)}) e desenquadramento para o Simples Nacional a partir de janeiro de 2028.`;
      }
      return 'Acima de 20% do teto de 2027: risco de desenquadramento retroativo desde janeiro de 2027 (ou da abertura), com recolhimento das diferenças como Simples Nacional.';
    }
    if (resDesenq.faixaProjecao === 'verde') {
      return `MEI caminhoneiro (art. 18-F mantido em R$ 251.600/ano): no ritmo atual de ${ano}, não há excedente nem imposto extra.`;
    }
    if (resDesenq.faixaProjecao === 'amarelo') {
      return `MEI caminhoneiro em ${ano}: dentro da faixa de até 20%, recolhe tributo sobre o excedente (base projetada: ${formatBRLCompact(excessoProjetadoValor)}). ${ano === 2026 ? 'Pela Res. CGSN nº 198/2026, há regra de transição para 2027 cumpridos os demais requisitos.' : 'Desenquadramento a partir de janeiro do ano seguinte.'}`;
    }
    return `MEI caminhoneiro em ${ano}: acima de 20% do teto, risco de desenquadramento retroativo com recolhimento das diferenças como Simples Nacional.`;
  })();

  const mensagemAtualAjustada = (() => {
    if (!resDesenq.jaPassouDoTeto) return '';
    if (ano === 2026 && tipoMei === 'geral') {
      if (resDesenq.faixaAtual === 'amarelo') {
        return `O acumulado já passou do teto de 2026 em ${formatBRLCompact(excessoAtualValor)} (${formatPercent(excessoAtualPercent)}). Pela Res. CGSN nº 198/2026, permanece ou retorna ao SIMEI em 01/01/2027, mas recolhe os tributos sobre esse excedente na DASN-SIMEI de 2026.`;
      }
      if (faturamentoAcumulado <= teto110kProporcional2026 + 1e-6) {
        return `O acumulado já ultrapassou 20% do teto de 2026 (${formatBRLCompact(excessoAtualValor)} acima do teto), ficando dentro de ${formatBRLCompact(teto110kProporcional2026)}. Desenquadramento retroativo de 2026 como Simples Nacional, com opção de retorno ao SIMEI de 4 a 29/01/2027.`;
      }
      return `O acumulado já ultrapassou ${formatBRLCompact(teto110kProporcional2026)} em 2026. Desenquadramento retroativo como Simples Nacional, sem direito a retorno ao SIMEI em janeiro de 2027.`;
    }
    return resDesenq.mensagemAtual;
  })();

  function loadTestA() {
    setAno(2027);
    setTipoMei('geral');
    setMesInicio(1);
    setFaturamentoAcumulado(60000);
    setMesesDecorridos(6);
  }

  function loadTest2026() {
    setAno(2026);
    setTipoMei('geral');
    setMesInicio(1);
    setFaturamentoAcumulado(90000);
    setMesesDecorridos(12);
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
              2027 · R$ 60 mil / 6 meses
            </button>
            <button
              type="button"
              onClick={loadTest2026}
              className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              2026 · R$ 90 mil / 12 meses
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
                  Faixa amarela (120%): {formatBRLCompact(resDesenq.faixa20)}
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

            {/* Bloco 1: Faturamento acumulado já consumido (separado da projeção) */}
            <div className="rounded-xl border border-slate-200/80 bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Faturamento acumulado (realizado até agora)
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-800 tabular-nums">
                    Já consumido: {formatBRLCompact(faturamentoAcumulado)} ={' '}
                    <span className="font-bold text-slate-900">
                      {formatPercent(resDesenq.percentualUsado)}
                    </span>{' '}
                    do teto
                  </p>
                </div>
                <span className="text-xl font-bold text-slate-900 tabular-nums shrink-0">
                  {formatPercent(resDesenq.percentualUsado)}
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={Math.round(resDesenq.percentualUsado)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Percentual do teto já consumido pelo faturamento acumulado"
                className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100"
              >
                <div
                  className={`h-full rounded-full transition-all duration-200 ${usedBarClass}`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>Acumulado: {formatBRL(faturamentoAcumulado)}</span>
                <span>Teto (100%): {formatBRL(resDesenq.tetoAplicavel)}</span>
              </div>
              <p className="mt-2 text-xs font-medium text-slate-600 tabular-nums">
                {resDesenq.jaPassouDoTeto ? (
                  <span className={resDesenq.faixaAtual === 'vermelho' ? 'text-rose-700' : 'text-amber-800'}>
                    Excedente já acumulado: {formatBRLCompact(excessoAtualValor)} (
                    {formatPercent(excessoAtualPercent)} acima do teto de {ano})
                  </span>
                ) : (
                  'Sem excedente acumulado até o momento.'
                )}
              </p>
            </div>

            {/* Bloco 2: Projeção anual e percentuais explícitos (separado do acumulado) */}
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
                <div className="min-w-0 flex-1">
                  <p className={`text-xs font-bold ${faixaProjStyle.badgeText}`}>
                    Projeção anual: {resDesenq.tituloProjecao}
                  </p>

                  <ul className="mt-2.5 space-y-1.5 rounded-lg bg-white/75 border border-black/5 px-3.5 py-2.5 text-sm tabular-nums">
                    <li className="font-semibold text-slate-900">
                      Projeção anual: {formatBRLCompact(resDesenq.projecaoAnual)} ={' '}
                      {formatPercent(percentualProjecao)} do teto
                    </li>
                    <li className="text-slate-800">
                      {projecaoAcimaDoTeto ? (
                        <>
                          <span className="font-semibold">Excesso projetado:</span>{' '}
                          {formatPercent(excessoProjetadoPercent)} acima do teto (
                          {formatBRLCompact(excessoProjetadoValor)})
                        </>
                      ) : (
                        <>
                          <span className="font-semibold">Folga projetada:</span>{' '}
                          {formatPercent(folgaProjetadaPercent)} abaixo do teto
                        </>
                      )}
                    </li>
                    <li className="text-slate-800">
                      <span className="font-semibold">Faixa amarela:</span> até 20% acima do teto
                      (120% = {formatBRLCompact(resDesenq.faixa20)})
                    </li>
                    {projecaoAcimaDoTeto && (
                      <li className="text-slate-800 border-t border-black/5 pt-1.5 mt-1.5">
                        <span className="font-semibold">Margem de 20% consumida:</span>{' '}
                        {formatPercent(margem20ConsumidaPercent)} (
                        {formatBRLCompact(excessoProjetadoValor)} de{' '}
                        {formatBRLCompact(margem20Valor)})
                        {margem20RestanteValor > 0 && (
                          <span className="text-slate-600">
                            {' '}
                            · restam {formatBRLCompact(margem20RestanteValor)} na faixa amarela
                          </span>
                        )}
                      </li>
                    )}
                  </ul>

                  {/* Escala visual da projeção vs. 100% (teto) e 120% (faixa amarela) */}
                  <div className="mt-3">
                    <div
                      aria-hidden="true"
                      className="relative h-2.5 w-full overflow-hidden rounded-full bg-white/80 border border-black/10"
                    >
                      <div
                        className="absolute inset-y-0 left-0 bg-emerald-200/70"
                        style={{ width: `${teto100Pos}%` }}
                      />
                      <div
                        className="absolute inset-y-0 bg-amber-200/90"
                        style={{ left: `${teto100Pos}%`, width: `${faixa120Pos - teto100Pos}%` }}
                      />
                      <div
                        className="absolute inset-y-0 right-0 bg-rose-200/80"
                        style={{ left: `${faixa120Pos}%` }}
                      />
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${faixaProjStyle.bar} relative`}
                        style={{ width: `${projMarkerPos}%` }}
                      />
                      <span
                        className="absolute inset-y-0 w-0.5 bg-slate-700/70"
                        style={{ left: `${teto100Pos}%` }}
                      />
                      <span
                        className="absolute inset-y-0 w-0.5 bg-amber-900/70"
                        style={{ left: `${faixa120Pos}%` }}
                      />
                    </div>
                    <div className="mt-1 relative h-4 text-[11px] font-medium text-slate-700 tabular-nums">
                      <span className="absolute left-0">0%</span>
                      <span
                        className="absolute -translate-x-1/2 whitespace-nowrap"
                        style={{ left: `${teto100Pos}%` }}
                      >
                        100%
                      </span>
                      <span
                        className="absolute -translate-x-1/2 whitespace-nowrap"
                        style={{ left: `${faixa120Pos}%` }}
                      >
                        120%
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 rounded-lg bg-white/65 border border-black/5 px-3 py-2 text-xs leading-relaxed text-slate-800">
                    <p className="font-bold text-slate-900">
                      Recolhimento do excedente ({ano})
                    </p>
                    <p className="mt-0.5">{regraExcedente}</p>
                  </div>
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
                      {mensagemAtualAjustada}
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
