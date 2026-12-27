const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const brlNumberFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const percentFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatBRL(value: number): string {
  if (!Number.isFinite(value)) return 'R$ 0,00';
  return brlFormatter.format(value);
}

export function formatBRLInputValue(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '0,00';
  return brlNumberFormatter.format(value);
}

export function parseMaskedBRL(raw: string): number {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return 0;
  const cents = Number.parseInt(digits, 10);
  if (!Number.isFinite(cents)) return 0;
  return cents / 100;
}

export function formatPercent(value: number): string {
  if (!Number.isFinite(value)) return '0,0%';
  return `${percentFormatter.format(value)}%`;
}

export type FaixaStatus = 'verde' | 'amarelo' | 'vermelho';

export type TipoMei = 'geral' | 'caminhoneiro';

export interface DesenquadramentoInput {
  ano: 2026 | 2027;
  tipoMei?: TipoMei;
  mesInicio: number;
  faturamentoAcumulado: number;
  mesesDecorridos: number;
}

export interface DesenquadramentoResult {
  tetoAno: number;
  mesesAtividadeAno: number;
  tetoAplicavel: number;
  faixa20: number;
  percentualUsado: number;
  mediaMensal: number;
  projecaoAnual: number;
  faixaProjecao: FaixaStatus;
  mensagemProjecao: string;
  tituloProjecao: string;
  jaPassouDoTeto: boolean;
  faixaAtual: FaixaStatus;
  tituloAtual: string;
  mensagemAtual: string;
}

export function calcularDesenquadramento(input: DesenquadramentoInput): DesenquadramentoResult {
  const tipoMei: TipoMei = input.tipoMei ?? 'geral';
  const tetoAno =
    tipoMei === 'caminhoneiro' ? 251600 : input.ano === 2026 ? 81000 : 110000;
  const mesInicio = Math.min(12, Math.max(1, Math.round(input.mesInicio || 1)));
  const mesesAtividadeAno = 13 - mesInicio;
  const tetoAplicavel = (tetoAno / 12) * mesesAtividadeAno;
  const faixa20 = tetoAplicavel * 1.2;
  const faturamentoAcumulado = Math.max(0, Number.isFinite(input.faturamentoAcumulado) ? input.faturamentoAcumulado : 0);
  const mesesDecorridos = Math.min(12, Math.max(1, Math.round(input.mesesDecorridos || 1)));

  const percentualUsado = tetoAplicavel > 0 ? (faturamentoAcumulado / tetoAplicavel) * 100 : 0;
  const mediaMensal = faturamentoAcumulado / mesesDecorridos;
  const projecaoAnual = mediaMensal * mesesAtividadeAno;

  let faixaProjecao: FaixaStatus = 'verde';
  let tituloProjecao = 'Dentro do teto';
  let mensagemProjecao = 'No ritmo atual, continua MEI.';

  if (projecaoAnual > faixa20 + 1e-6) {
    faixaProjecao = 'vermelho';
    tituloProjecao = 'Acima da faixa de 20%';
    mensagemProjecao = 'Risco de desenquadramento retroativo. Planeje a migração para o Simples Nacional já.';
  } else if (projecaoAnual > tetoAplicavel + 1e-6) {
    faixaProjecao = 'amarelo';
    tituloProjecao = 'Faixa de até 20% acima do teto';
    mensagemProjecao =
      'Vai passar do teto, mas dentro da faixa de até 20%: desenquadramento a partir de janeiro do ano seguinte. Avise o cliente agora.';
  }

  const jaPassouDoTeto = faturamentoAcumulado > tetoAplicavel + 1e-6;
  let faixaAtual: FaixaStatus = 'verde';
  let tituloAtual = 'Faturamento acumulado dentro do teto';
  let mensagemAtual = 'Até o momento, o valor acumulado está dentro do teto aplicável.';

  if (faturamentoAcumulado > faixa20 + 1e-6) {
    faixaAtual = 'vermelho';
    tituloAtual = 'Situação atual: já ultrapassou 20% do teto';
    mensagemAtual =
      'O acumulado já passou da faixa de 20%: risco de desenquadramento retroativo. Planeje a migração para o Simples Nacional já.';
  } else if (jaPassouDoTeto) {
    faixaAtual = 'amarelo';
    tituloAtual = 'Situação atual: já passou do teto (até 20%)';
    mensagemAtual =
      'O acumulado já passou do teto aplicável, mas ainda está dentro da faixa de até 20%: desenquadramento a partir de janeiro do ano seguinte. Avise o cliente agora.';
  }

  return {
    tetoAno,
    mesesAtividadeAno,
    tetoAplicavel,
    faixa20,
    percentualUsado,
    mediaMensal,
    projecaoAnual,
    faixaProjecao,
    tituloProjecao,
    mensagemProjecao,
    jaPassouDoTeto,
    faixaAtual,
    tituloAtual,
    mensagemAtual,
  };
}

export interface HonorarioInput {
  custosFixos: number;
  horasProdutivas: number;
  horasCliente: number;
  custosDiretos: number;
  impostoPercent: number;
  margemPercent: number;
}

export interface HonorarioResult {
  error?: string;
  custoHora: number;
  custoTempo: number;
  custosDiretos: number;
  base: number;
  valorSemArredondamento: number;
  impostoValor: number;
  margemValor: number;
  ajusteArredondamento: number;
  honorarioMinimo: number;
}

export function roundUpTo90Cents(value: number): number {
  if (value <= 0) return 0;
  // Rounds UP to the next value ending in ,90 (e.g., 228.57 -> 228.90, 228.90 -> 228.90, 228.91 -> 229.90)
  const integerBase = Math.ceil(value - 0.9 - 1e-9);
  const rounded = integerBase + 0.9;
  return Number(rounded.toFixed(2));
}

export function calcularHonorario(input: HonorarioInput): HonorarioResult {
  const custosFixos = Math.max(0, Number.isFinite(input.custosFixos) ? input.custosFixos : 0);
  const horasProdutivas = Number.isFinite(input.horasProdutivas) ? input.horasProdutivas : 0;
  const horasCliente = Math.max(0, Number.isFinite(input.horasCliente) ? input.horasCliente : 0);
  const custosDiretos = Math.max(0, Number.isFinite(input.custosDiretos) ? input.custosDiretos : 0);
  const impostoPercent = Math.max(0, Number.isFinite(input.impostoPercent) ? input.impostoPercent : 0);
  const margemPercent = Math.max(0, Number.isFinite(input.margemPercent) ? input.margemPercent : 0);

  if (horasProdutivas <= 0) {
    return {
      error: 'Informe horas produtivas por mês maiores que zero para calcular o custo da hora.',
      custoHora: 0,
      custoTempo: 0,
      custosDiretos: 0,
      base: 0,
      valorSemArredondamento: 0,
      impostoValor: 0,
      margemValor: 0,
      ajusteArredondamento: 0,
      honorarioMinimo: 0,
    };
  }

  if (impostoPercent + margemPercent >= 100) {
    return {
      error:
        'A soma de imposto estimado e margem desejada precisa ser menor que 100%. Reduza um dos percentuais para ver o valor.',
      custoHora: 0,
      custoTempo: 0,
      custosDiretos: 0,
      base: 0,
      valorSemArredondamento: 0,
      impostoValor: 0,
      margemValor: 0,
      ajusteArredondamento: 0,
      honorarioMinimo: 0,
    };
  }

  const custoHora = custosFixos / horasProdutivas;
  const custoTempo = horasCliente * custoHora;
  const base = custoTempo + custosDiretos;
  const divisor = 1 - impostoPercent / 100 - margemPercent / 100;
  const valorSemArredondamento = base / divisor;
  const honorarioMinimo = base > 0 ? roundUpTo90Cents(valorSemArredondamento) : 0;
  const impostoValor = valorSemArredondamento * (impostoPercent / 100);
  const margemValor = valorSemArredondamento * (margemPercent / 100);
  const ajusteArredondamento = Math.max(0, honorarioMinimo - valorSemArredondamento);

  return {
    custoHora,
    custoTempo,
    custosDiretos,
    base,
    valorSemArredondamento,
    impostoValor,
    margemValor,
    ajusteArredondamento,
    honorarioMinimo,
  };
}
