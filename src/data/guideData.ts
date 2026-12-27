import type {
  CalendarMonthGroup,
  CategoryMeta,
  DasScenarioRow,
  GuideCard,
  WhatsappScript,
} from '../types/guide';

export const APP_TITLE = 'MEI 2027 Sem Travar — guia rápido do contador';
export const APP_SUBTITLE = 'Responda seu cliente MEI sem travar. Atualizado para 2027.';
export const FOOTER_DISCLAIMER =
  'Guia de consulta rápida revisado em dezembro/2026 com base na LC nº 238/2026, Resoluções CGSN nº 195 e nº 198/2026, Portaria Conjunta RFB/PGFN nº 740/2026 e Decretos nº 13.140 e nº 13.219/2026. Confira valores e prazos nas fontes oficiais antes de orientar o cliente. Não substitui análise individual.';

export const CATEGORIES: CategoryMeta[] = [
  { id: 'janeiro-2027', label: 'Janeiro 2027' },
  { id: 'das', label: 'DAS' },
  { id: 'declaracao-anual', label: 'Declaração anual' },
  { id: 'desenquadramento', label: 'Desenquadramento' },
  { id: 'dividas', label: 'Dívidas' },
  { id: 'nota-fiscal', label: 'Nota fiscal' },
  { id: 'funcionario', label: 'Funcionário' },
  { id: 'reforma-tributaria', label: 'Reforma Tributária' },
  { id: 'calculadoras', label: 'Calculadoras' },
  { id: 'scripts', label: 'Scripts de WhatsApp' },
  { id: 'calendario', label: 'Calendário 2027' },
];

export const DAS_SCENARIOS_2027: DasScenarioRow[] = [
  {
    atividade: 'Comércio ou indústria',
    detalhe: 'INSS (5%) R$ 87,15 + ICMS R$ 1,00',
    semCbsIbs: 'R$ 88,15',
    comCbsIbs: 'R$ 89,15',
  },
  {
    atividade: 'Serviços',
    detalhe: 'INSS (5%) R$ 87,15 + ISS R$ 5,00',
    semCbsIbs: 'R$ 92,15',
    comCbsIbs: 'R$ 93,15',
  },
  {
    atividade: 'Comércio e serviços',
    detalhe: 'INSS (5%) R$ 87,15 + ICMS R$ 1,00 + ISS R$ 5,00',
    semCbsIbs: 'R$ 93,15',
    comCbsIbs: 'R$ 94,15',
  },
];

export const DAS_CAMINHONEIRO_SCENARIOS_2027: DasScenarioRow[] = [
  {
    atividade: 'Caminhoneiro · Intermunicipal / interestadual / internacional',
    detalhe: 'INSS (12%) R$ 209,16 + ICMS R$ 1,00',
    semCbsIbs: 'R$ 210,16',
    comCbsIbs: 'Confirmar no PGMEI',
  },
  {
    atividade: 'Caminhoneiro · Transporte municipal',
    detalhe: 'INSS (12%) R$ 209,16 + ISS R$ 5,00',
    semCbsIbs: 'R$ 214,16',
    comCbsIbs: 'Confirmar no PGMEI',
  },
  {
    atividade: 'Caminhoneiro · Ambos (ICMS + ISS)',
    detalhe: 'INSS (12%) R$ 209,16 + ICMS R$ 1,00 + ISS R$ 5,00',
    semCbsIbs: 'R$ 215,16',
    comCbsIbs: 'Confirmar no PGMEI',
  },
];

export const GUIDE_CARDS: GuideCard[] = [
  {
    id: 'novo-teto-mei',
    number: 1,
    title: 'Novo teto do MEI (2026, 2027 e 2028)',
    categories: ['janeiro-2027'],
    categoryLabel: 'Janeiro 2027',
    shortAnswer:
      'O limite anual do MEI geral é de R$ 81 mil em 2026, R$ 110 mil em 2027 e R$ 140 mil em 2028 (Lei Complementar nº 238, de 21/10/2026). Em 2027, a média mensal de referência é R$ 9.166,67. Atenção: o teto do MEI caminhoneiro não foi alterado e segue em R$ 251.600,00.',
    steps: [
      'Confirme primeiro se o cliente é MEI geral ou MEI caminhoneiro (art. 18-F não mudou: teto continua R$ 251.600,00, com faixa de até 20% em R$ 301.920,00).',
      'Para o MEI geral, confira o ano de referência: R$ 81 mil vale para 2026; R$ 110 mil começa em 01/01/2027; R$ 140 mil começa em 2028.',
      'Se o cliente começou a atividade em 2027, calcule o teto proporcional: R$ 9.166,67 por mês de atividade (fração de mês conta como mês inteiro).',
      'A dispensa de escrituração contábil do empresário individual também foi alinhada ao teto de R$ 110.000,00.',
    ],
    clientMessage:
      'Olá, [Nome]. Para 2027, o novo teto anual do MEI geral passou para R$ 110 mil (média mensal de referência de R$ 9.166,67), e em 2028 sobe para R$ 140 mil (LC nº 238/2026). Em 2026 o limite continua sendo R$ 81 mil. Se o CNPJ começou no meio do ano, o teto é proporcional aos meses de atividade (fração de mês conta como mês inteiro). Para MEI caminhoneiro, o teto continua em R$ 251.600,00.',
    deadline: 'Vigência do teto de R$ 110 mil: a partir de 01/01/2027',
    extraType: 'teto-comparison',
    actionLink: {
      label: 'Simular na calculadora de desenquadramento',
      targetCategory: 'calculadoras',
    },
    keywords: [
      'teto',
      'limite',
      'faturamento',
      '110 mil',
      '140 mil',
      '81 mil',
      '9166',
      '251.600',
      'caminhoneiro',
      'proporcional',
      'lei complementar 238',
      'lc 238',
      'escrituração contábil',
      'média mensal',
      'janeiro',
      '2027',
      '2028',
    ],
  },
  {
    id: 'reenquadramento-automatico',
    number: 2,
    title: 'Reenquadramento automático no SIMEI (até 20% em 2026)',
    categories: ['janeiro-2027', 'desenquadramento'],
    categoryLabel: 'Janeiro 2027 · Desenquadramento',
    shortAnswer:
      'Pela Resolução CGSN nº 198/2026 (art. 144-G), quem estourou o teto de 2026 em até 20% (faturou até R$ 97.200,00) continua ou volta automaticamente ao SIMEI em 01/01/2027, sem nova opção, cumpridos os demais requisitos — mas ainda precisa recolher o imposto sobre o excesso de 2026.',
    steps: [
      'Confira o faturamento total de 2026 para confirmar se ficou entre R$ 81.000,01 e R$ 97.200,00 (ou proporcional para quem abriu no meio de 2026).',
      'Verifique se o cliente cumpre os demais requisitos para permanecer no SIMEI.',
      'Avise o cliente que, apesar da permanência/retorno automático em 2027, os tributos incidentes sobre o valor excedente de 2026 ainda devem ser apurados e recolhidos (junto à DASN-SIMEI).',
      'Confirme a situação cadastral no Consulta Optantes, no Portal do Simples Nacional, em janeiro de 2027.',
    ],
    clientMessage:
      'Olá, [Nome]. Como seu faturamento de 2026 ficou acima de R$ 81 mil, mas dentro do limite de até 20% (até R$ 97.200), pela Resolução CGSN nº 198/2026 você segue/retorna automaticamente ao SIMEI em 01/01/2027, sem precisar fazer nova opção (cumpridos os demais requisitos). Apenas o imposto sobre o valor excedente de 2026 precisa ser recolhido na apuração da declaração anual. Vou conferir no Consulta Optantes e te confirmo.',
    deadline: 'Retorno/permanência automática em 01/01/2027',
    warningTitle: 'Não esquecer do excedente de 2026',
    warning:
      'A manutenção/retorno automático ao SIMEI em 2027 não dispensa o recolhimento dos tributos incidentes sobre o valor que ultrapassou o teto em 2026 (apurados na DASN-SIMEI).',
    keywords: [
      'reenquadramento',
      'automático',
      'retorno',
      'voltar',
      'simei',
      '97.200',
      '97200',
      '20%',
      'estourou',
      '2026',
      '144-g',
      'cgsn 198',
      'excedente',
      'janeiro',
      'consulta optantes',
    ],
  },
  {
    id: 'reenquadramento-a-pedido',
    number: 3,
    title: 'Reenquadramento a pedido (4 a 29/01/2027)',
    categories: ['janeiro-2027', 'desenquadramento'],
    categoryLabel: 'Janeiro 2027 · Desenquadramento',
    shortAnswer:
      'Quem faturou em 2026 acima de 20% do teto antigo, mas até R$ 110.000,00, tem desenquadramento retroativo de 2026 (regularizando o período como Simples Nacional), e pode solicitar novo enquadramento no SIMEI de 4 a 29 de janeiro de 2027 pelo Portal do Simples Nacional (Resolução CGSN nº 198/2026, art. 144-G).',
    steps: [
      'Confirme o faturamento de 2026: deve estar entre R$ 97.200,01 e R$ 110.000,00 (proporcional para abertura em 2026). Acima de R$ 110 mil em 2026 não pode optar pelo SIMEI em janeiro de 2027.',
      'Oriente a regularização retroativa do período de 2026 como Microempresa (ME) no Simples Nacional.',
      'Verifique o motivo do desenquadramento: vale para excesso de receita comunicado; desenquadramento de ofício por outro motivo não entra.',
      'Consulte a situação no Consulta Optantes e formalize a opção pelo SIMEI no Portal do Simples Nacional entre 4 e 29 de janeiro de 2027.',
    ],
    clientMessage:
      'Olá, [Nome]. Pela regra de transição de 2027 (Resolução CGSN nº 198/2026), quem faturou em 2026 acima de R$ 97.200,00 e até R$ 110.000,00 precisa regularizar o período de 2026 como Simples Nacional (por causa do desenquadramento retroativo), mas pode solicitar novo enquadramento no MEI entre 4 e 29 de janeiro de 2027 pelo Portal do Simples Nacional (vale para excesso de receita comunicado). Vamos conferir sua situação no Consulta Optantes para não perder o prazo.',
    deadline: 'Prazo: 4 a 29 de janeiro de 2027',
    warningTitle: 'Atenção à regularização de 2026 e ao motivo',
    warning:
      'Entre R$ 97.200,01 e R$ 110 mil em 2026, o desenquadramento retroativo de 2026 precisa ser regularizado como Simples Nacional. Desenquadramento de ofício por outro motivo não entra, e quem superou R$ 110 mil em 2026 não pode retornar ao SIMEI em janeiro de 2027.',
    keywords: [
      'reenquadramento',
      'pedido',
      'solicitação',
      'janela',
      '4 a 29',
      '29 de janeiro',
      'opção simei',
      'simples nacional',
      'consulta optantes',
      'ofício',
      '144-g',
      'cgsn 198',
      '110 mil',
      'retroativo',
      '2026',
    ],
  },
  {
    id: 'perdao-dividas-previdenciarias',
    number: 4,
    title: 'Perdão de dívidas previdenciárias antigas',
    categories: ['janeiro-2027', 'dividas'],
    categoryLabel: 'Janeiro 2027 · Dívidas',
    shortAnswer:
      'Contribuições previdenciárias (INSS) do MEI vencidas até 13/10/2026 — incluindo principal, juros, multas e encargos — são canceladas automática e gratuitamente a partir de 01/01/2027, sem pedido e sem taxa (LC nº 238/2026 e Portaria Conjunta RFB/PGFN nº 740/2026). Abrange Dívida Ativa na PGFN (Regularize), débitos na Receita (e-CAC) e parcelamentos.',
    steps: [
      'Oriente que o cancelamento é automático e gratuito — não existe taxa nem formulário, e é preciso alertar contra golpes por SMS ou e-mail.',
      'Aguarde até 10/01/2027 para conferir o extrato: no portal Regularize (PGFN), o código da contribuição previdenciária é 1573; débitos fora da Dívida Ativa são conferidos no e-CAC / Portal de Serviços da Receita.',
      'Verifique se há ICMS/ISS antigos ou vencimentos após 13/10/2026 (não entram no perdão) e lembre que valores já pagos não são restituídos.',
      'Para MEI ativo, acompanhe o pagamento em dia do DAS de janeiro a junho de 2027 (vencimentos de 20/02 a 20/07/2027). Se houver ação judicial discutindo esses débitos, é preciso desistir formalmente dela.',
    ],
    clientMessage:
      'Olá, [Nome]. Sobre o perdão de dívidas do MEI (LC nº 238/2026 e Portaria RFB/PGFN nº 740/2026): as contribuições previdenciárias (INSS) vencidas até 13/10/2026 serão canceladas automaticamente a partir de 01/01/2027, sem pedido e sem taxa (desconfie de qualquer mensagem cobrando taxa para liberar). Vamos aguardar até 10/01/2027 para conferir o extrato no Regularize (código 1573) e no e-CAC, porque ICMS/ISS antigos e vencimentos após 13/10/2026 não entram no perdão. Para manter o benefício, pague em dia o DAS de janeiro a junho de 2027 (20/02 a 20/07/2027) e, se houver ação judicial sobre esses débitos, é necessário desistir formalmente.',
    deadline: 'Conferir extrato até 10/01/2027 · Manter DAS em dia de 20/02 a 20/07/2027',
    warningTitle: 'Aviso obrigatório antes de confirmar que zerou',
    warning:
      'O perdão é das contribuições previdenciárias (INSS) vencidas até 13/10/2026; ICMS/ISS de guias antigas e competências vencidas depois dessa data não estão incluídos, e valores já pagos não são restituídos — confira o extrato (Regularize código 1573 / e-CAC) antes de afirmar que zerou.',
    keywords: [
      'perdão',
      'dívida',
      'divida',
      'anistia',
      'remissão',
      'cancelamento',
      'previdenciária',
      'inss',
      'pgfn',
      'regularize',
      'ecac',
      'e-cac',
      '1573',
      'portaria 740',
      '13/10/2026',
      '10/01/2027',
      'dívida ativa',
      'receita',
      'icms',
      'iss',
      'golpe',
      'ação judicial',
      'atrasado',
    ],
  },
  {
    id: 'ate-2-empregados',
    number: 5,
    title: 'Até 2 empregados a partir de 2027',
    categories: ['janeiro-2027', 'funcionario'],
    categoryLabel: 'Janeiro 2027 · Funcionário',
    shortAnswer:
      'A partir de 01/01/2027, o MEI pode contratar até 2 empregados simultaneamente (antes era 1), conforme a LC nº 238/2026 e a Resolução CGSN nº 198/2026. Cada um deve receber exclusivamente 1 salário mínimo (federal ou estadual) ou o piso da categoria.',
    steps: [
      'Confirme que a regra de até 2 empregados entra em vigor em 01/01/2027.',
      'Garanta a regra salarial: exclusivamente 1 salário mínimo (federal ou estadual) ou o piso da categoria em convenção coletiva — comissões ou abonos fora do fixo podem desenquadrar o MEI.',
      'Mantenha os recolhimentos mensais no eSocial/DAE (3% de INSS patronal + 8% de FGTS, além de 13º e férias) e registre a informação de empregados na DASN-SIMEI anual.',
    ],
    clientMessage:
      'Olá, [Nome]. A partir de 01/01/2027 o MEI passa a poder ter até 2 empregados ao mesmo tempo (antes o limite era 1). Cada um precisa receber exclusivamente 1 salário mínimo (federal ou estadual) ou o piso da categoria — valores variáveis como comissões ou gratificações por fora podem desenquadrar o MEI. Se quiser planejar a contratação, me avise para fazermos tudo certinho no eSocial.',
    deadline: 'Vigência: a partir de 01/01/2027',
    warningTitle: 'Cuidado com remuneração variável',
    warning:
      'Cada empregado deve receber exclusivamente 1 salário mínimo (federal ou estadual) ou o piso da categoria. Pagamentos adicionais variáveis podem descaracterizar a regra e levar ao desenquadramento.',
    keywords: [
      'funcionário',
      'funcionario',
      'empregado',
      'empregados',
      '2 empregados',
      'dois empregados',
      'contratar',
      'salário mínimo',
      'piso da categoria',
      'esocial',
      'dae',
      'fgts',
      'inss patronal',
      'comissão',
      'folha',
      'equipe',
    ],
  },
  {
    id: 'das-2027',
    number: 6,
    title: 'Valor do DAS em 2027 (dois cenários)',
    categories: ['das'],
    categoryLabel: 'DAS',
    shortAnswer:
      'Com o salário mínimo de 2027 fixado em R$ 1.743,00 (Decreto nº 13.219/2026), a parcela de INSS do MEI geral (5%) é R$ 87,15 e a do MEI caminhoneiro (12%) é R$ 209,16. Como o início de CBS/IBS foi adiado para 01/03/2027 e ainda é preciso confirmar se o R$ 1,00 entra em janeiro e fevereiro, consulte os dois cenários e confirme sempre no PGMEI.',
    steps: [
      'Identifique a atividade do cliente (comércio/indústria, serviços, ambos ou caminhoneiro).',
      'Explique que o INSS de 2027 é R$ 87,15 (5% de R$ 1.743,00) e para MEI caminhoneiro é R$ 209,16 (12%).',
      'Apresente os dois cenários possíveis para o MEI geral (sem CBS/IBS e com CBS/IBS fixo de R$ 1,00/mês — cerca de R$ 0,994 CBS + R$ 0,006 IBS).',
      'Antes de passar o valor fechado ao cliente, confirme e emita a guia diretamente no PGMEI.',
    ],
    clientMessage:
      'Olá, [Nome]. Em 2027, com o salário mínimo em R$ 1.743,00 (Decreto nº 13.219/2026), o INSS do MEI ficou em R$ 87,15 (ou R$ 209,16 para MEI caminhoneiro). Como a cobrança do valor fixo de R$ 1,00 de CBS/IBS foi adiada para 01/03/2027 e ainda é preciso confirmar se entra em janeiro e fevereiro, há dois cenários: sem CBS/IBS ([R$ 88,15 / R$ 92,15 / R$ 93,15]) ou com CBS/IBS ([R$ 89,15 / R$ 93,15 / R$ 94,15]). Vou confirmar o valor exato direto no PGMEI antes de te enviar a guia.',
    deadline: '1º DAS com salário mínimo novo: competência janeiro/2027, vencimento 20/02/2027',
    warningTitle: 'Confirmação obrigatória no PGMEI',
    warning:
      'A cobrança de CBS/IBS foi adiada para 01/03/2027 e ainda não está confirmado se o R$ 1,00 entra nas guias de janeiro e fevereiro. Mostre os dois cenários e confirme no PGMEI antes de passar o valor ao cliente.',
    extraType: 'das-scenarios',
    keywords: [
      'das',
      '2027',
      'valor',
      'guia',
      'pgmei',
      'salário mínimo',
      'decreto 13219',
      '1743',
      '1.743',
      'inss',
      '87,15',
      '88,15',
      '89,15',
      '92,15',
      '93,15',
      '94,15',
      'caminhoneiro',
      '209,16',
      '210,16',
      '214,16',
      '215,16',
      '12%',
      '5%',
      'icms',
      'iss',
      'cbs',
      'ibs',
      'comércio',
      'serviços',
    ],
  },
  {
    id: 'vencimento-das',
    number: 7,
    title: 'Vencimento do DAS (janeiro x fevereiro)',
    categories: ['das'],
    categoryLabel: 'DAS',
    shortAnswer:
      'O DAS vence todo dia 20 do mês seguinte, mesmo sem faturamento. A guia de 20/01/2027 ainda é a de dezembro/2026 (valores antigos). O primeiro DAS com salário mínimo novo é o de janeiro/2027, com vencimento em 20/02/2027.',
    steps: [
      'Oriente o cliente que o DAS é obrigatório mesmo nos meses sem faturamento.',
      'Esclareça que o boleto pago em 20/01/2027 refere-se a dezembro/2026, com os valores antigos.',
      'Reforce que o reajuste pelo salário mínimo de R$ 1.743,00 aparece pela primeira vez na guia de janeiro/2027 (vencimento em 20/02/2027).',
      'Para quem tem perdão de dívidas previdenciárias, reforce manter em dia o DAS de janeiro a junho de 2027 (vencimentos de 20/02 a 20/07/2027).',
    ],
    clientMessage:
      'Olá, [Nome]. Só para alinhar os vencimentos: o DAS vence todo dia 20 do mês seguinte, mesmo sem faturamento. O DAS que vence em 20/01/2027 ainda é referente a dezembro/2026, com o valor antigo. O primeiro com salário mínimo novo é o de janeiro/2027, que vence em 20/02/2027.',
    deadline: 'Todo dia 20 do mês seguinte · 20/01/2027 (dez/26) · 20/02/2027 (jan/27)',
    keywords: [
      'vencimento',
      'dia 20',
      'data',
      'das',
      'sem faturamento',
      '20/01',
      '20/02',
      'dezembro',
      'janeiro',
      'fevereiro',
      'quando vence',
      'valor antigo',
      'novo salário',
    ],
  },
  {
    id: 'dasn-simei',
    number: 8,
    title: 'DASN-SIMEI (Declaração Anual 2026)',
    categories: ['declaracao-anual'],
    categoryLabel: 'Declaração anual',
    shortAnswer:
      'A DASN-SIMEI declara o faturamento bruto de 2026 (separado por comércio/indústria e serviços) e a informação de empregados, com prazo até 31/05/2027. Deve ser entregue mesmo sem faturamento.',
    steps: [
      'Reúna o faturamento bruto total de 2026 (separando comércio/indústria e serviços) e verifique se houve empregados.',
      'Entregue gratuitamente pelo Portal do Simples Nacional ou pelo app oficial do MEI (acesso gov.br), mesmo se a receita foi zero.',
      'Oriente a não deixar para a última semana: o atraso gera multa (MAED: 2% ao mês sobre os tributos declarados, mínimo de R$ 50,00) e pode travar benefícios.',
    ],
    clientMessage:
      'Olá, [Nome]. A declaração anual do MEI (DASN-SIMEI) referente a 2026 tem prazo até 31/05/2027 e precisa ser enviada mesmo se você não teve faturamento. Atrasar gera multa (mínimo de R$ 50,00) e pode travar benefícios, então vamos fechar os números com antecedência e não deixar para a última semana.',
    deadline: 'Prazo final: 31/05/2027',
    warningTitle: 'Não deixar para a última semana',
    warning:
      'Atraso na DASN-SIMEI gera multa automática (MAED: 2% ao mês sobre os tributos declarados, mínimo de R$ 50,00) e pode travar benefícios.',
    keywords: [
      'dasn',
      'dasn-simei',
      'declaração anual',
      'declaracao',
      '31/05',
      'maio',
      'multa',
      'maed',
      '50,00',
      'gov.br',
      'sem faturamento',
      'zerada',
      'empregados',
      'faturamento 2026',
    ],
  },
  {
    id: 'desenquadramento-ate-20',
    number: 9,
    title: 'Excesso de até 20% do teto',
    categories: ['desenquadramento'],
    categoryLabel: 'Desenquadramento',
    shortAnswer:
      'Em regra geral, quando o faturamento passa do teto em até 20%, o MEI é desenquadrado a partir de janeiro do ano seguinte e passa a recolher como Simples Nacional. Exceção de transição: quem estourou até 20% em 2026 (até R$ 97.200) permanece/retorna ao SIMEI em 01/01/2027 (Res. CGSN nº 198/2026), recolhendo apenas o imposto do excedente.',
    steps: [
      'Confirme o ano e o teto aplicável (MEI geral: R$ 81 mil em 2026 / R$ 110 mil em 2027; caminhoneiro: R$ 251.600).',
      'Rode os números na calculadora de desenquadramento para confirmar que o excesso está na faixa de até 20%.',
      'Para o ano de 2026, aplique a regra de transição da Resolução CGSN nº 198/2026 (permanência/retorno em 2027 + imposto do excedente). Para excessos futuros (2027 em diante), avise o cliente agora para planejar a transição ao Simples Nacional.',
    ],
    clientMessage:
      'Olá, [Nome]. Em regra geral, quando o faturamento do MEI ultrapassa o teto em até 20%, o desenquadramento ocorre a partir de janeiro do ano seguinte e a empresa passa a recolher pelo Simples Nacional. (Para quem estourou até 20% em 2026 — até R$ 97.200 — vale a transição da Resolução CGSN nº 198/2026, permanecendo/retornando ao SIMEI em 01/01/2027 com recolhimento apenas sobre o excedente.) Vamos conferir sua faixa na calculadora.',
    actionLink: {
      label: 'Conferir a faixa na calculadora',
      targetCategory: 'calculadoras',
    },
    keywords: [
      'excesso',
      '20%',
      'desenquadramento',
      'ultrapassou',
      'passou do teto',
      'simples nacional',
      'ano seguinte',
      'faixa amarela',
      'transição',
      'cgsn 198',
    ],
  },
  {
    id: 'desenquadramento-acima-20',
    number: 10,
    title: 'Excesso acima de 20% do teto',
    categories: ['desenquadramento'],
    categoryLabel: 'Desenquadramento',
    shortAnswer:
      'Se passar de 20% acima do teto, o desenquadramento é retroativo a janeiro do ano do excesso (ou à abertura, se começou naquele ano), com recolhimento das diferenças como Simples Nacional.',
    steps: [
      'Verifique na calculadora de desenquadramento se o faturamento acumulado ou projetado supera a faixa de 20%.',
      'Explique o efeito retroativo e a necessidade de recolher as diferenças como Simples Nacional.',
      'Oriente comunicação obrigatória e planejamento imediato. (Para 2026, quem ficou entre R$ 97.200,01 e R$ 110 mil ainda regulariza 2026 como ME, mas pode pedir novo enquadramento em jan/2027.)',
    ],
    clientMessage:
      'Olá, [Nome]. Atenção: se o faturamento passar de 20% acima do teto do MEI, o desenquadramento é retroativo a janeiro do ano do excesso (ou à abertura do CNPJ, se começou naquele ano), exigindo recolhimento das diferenças como Simples Nacional. Precisamos fazer a comunicação obrigatória e planejar a migração imediatamente.',
    warningTitle: 'Risco de desenquadramento retroativo',
    warning:
      'Comunicação obrigatória e recolhimento das diferenças como Simples Nacional desde janeiro do ano do excesso (ou abertura). Planejamento imediato.',
    actionLink: {
      label: 'Abrir calculadora de desenquadramento',
      targetCategory: 'calculadoras',
    },
    keywords: [
      'acima de 20%',
      'mais de 20%',
      'retroativo',
      'desenquadramento',
      'diferenças',
      'simples nacional',
      'comunicação obrigatória',
      'abertura',
      'faixa vermelha',
    ],
  },
  {
    id: 'inicio-atividade-proporcional',
    number: 11,
    title: 'Início de atividade no meio do ano (teto proporcional)',
    categories: ['desenquadramento'],
    categoryLabel: 'Desenquadramento',
    shortAnswer:
      'Quem abre o MEI no decorrer do ano tem teto proporcional aos meses de atividade — e fração de mês conta como mês inteiro, tanto em 2026 quanto em 2027.',
    steps: [
      'Identifique o mês de abertura do CNPJ (fração de mês conta como mês inteiro; ex.: abertura em julho = 6 meses de atividade).',
      'Aplique a proporção: (teto anual ÷ 12) × meses de atividade.',
      'Use a calculadora de desenquadramento para obter automaticamente o teto aplicável e a faixa de 20% (disponível para MEI geral e caminhoneiro).',
    ],
    clientMessage:
      'Olá, [Nome]. Como seu MEI foi aberto durante o ano, o limite anual de faturamento é proporcional aos meses de atividade (e fração de mês conta como mês inteiro). Isso vale tanto em 2026 (base R$ 81 mil no MEI geral) quanto em 2027 (base R$ 110 mil no MEI geral, média de R$ 9.166,67 por mês).',
    actionLink: {
      label: 'Calcular teto proporcional',
      targetCategory: 'calculadoras',
    },
    keywords: [
      'início',
      'inicio',
      'abertura',
      'meio do ano',
      'proporcional',
      'fração de mês',
      'fracao',
      'meses de atividade',
      'julho',
      '55 mil',
      '2026',
      '2027',
    ],
  },
  {
    id: 'nota-fiscal-pj',
    number: 12,
    title: 'Nota fiscal para cliente pessoa jurídica (PJ)',
    categories: ['nota-fiscal'],
    categoryLabel: 'Nota fiscal',
    shortAnswer:
      'Para cliente pessoa jurídica (empresa/CNPJ), a emissão de nota fiscal tradicional (como NFS-e ou nota de mercadoria) pelo MEI continua obrigatória.',
    steps: [
      'Confirme se o tomador ou comprador é pessoa jurídica (CNPJ).',
      'Oriente o cliente a manter a emissão normal da nota fiscal para toda venda ou serviço prestado a PJ.',
      'Lembre que o MEI não destaca IBS/CBS na nota.',
    ],
    clientMessage:
      'Olá, [Nome]. Sempre que você vender ou prestar serviço para outra empresa (pessoa jurídica), a emissão de nota fiscal continua obrigatória. Além disso, o MEI não destaca IBS/CBS na nota.',
    keywords: [
      'nota fiscal',
      'nf',
      'nfs-e',
      'pj',
      'pessoa jurídica',
      'empresa',
      'cnpj',
      'obrigatória',
      'emitir nota',
    ],
  },
  {
    id: 'nota-fiscal-pf',
    number: 13,
    title: 'Nota fiscal para pessoa física (consumidor final)',
    categories: ['nota-fiscal'],
    categoryLabel: 'Nota fiscal',
    shortAnswer:
      'A partir de 01/01/2027, o MEI pode utilizar a DASN-SIMEI como documento fiscal eletrônico para vendas e serviços destinados a pessoa física (consumidor final), conforme o Decreto nº 13.140/2026 e a Resolução CGSN nº 195/2026 (art. 106-C). Não é dispensa geral de nota.',
    steps: [
      'Confirme que o comprador/tomador é pessoa física (não inscrita no CNPJ).',
      'Explique que, nessas operações com consumidor final PF, a DASN-SIMEI pode servir como documento fiscal eletrônico a partir de 01/01/2027 (emitir nota avulsa continua opcional se o cliente pedir ou preferir).',
      'Deixe claro que não é dispensa geral de nota: para cliente pessoa jurídica (CNPJ), a nota fiscal continua obrigatória.',
    ],
    clientMessage:
      'Olá, [Nome]. A partir de 01/01/2027, para vendas ou serviços a pessoa física (consumidor final), a própria DASN-SIMEI pode servir como documento fiscal eletrônico (Decreto nº 13.140/2026 e Resolução CGSN nº 195/2026). Importante: isso não é uma dispensa geral — para cliente pessoa jurídica (CNPJ), a nota fiscal continua obrigatória.',
    deadline: 'Vigência da regra: a partir de 01/01/2027',
    warningTitle: 'Não é dispensa geral de nota',
    warning:
      'A simplificação vale somente para pessoa física (consumidor final) nas condições do Decreto nº 13.140/2026 e da Resolução CGSN nº 195/2026. Para pessoa jurídica, a nota fiscal continua obrigatória.',
    keywords: [
      'nota fiscal',
      'nf',
      'pf',
      'pessoa física',
      'consumidor final',
      'dispensa',
      'dasn-simei',
      'documento fiscal eletrônico',
      'decreto 13140',
      'cgsn 195',
      '106-c',
      'regulamentação',
    ],
  },
  {
    id: 'mei-x-nanoempreendedor',
    number: 14,
    title: 'MEI x nanoempreendedor',
    categories: ['nota-fiscal'],
    categoryLabel: 'Nota fiscal',
    shortAnswer:
      'Nanoempreendedor é pessoa física com receita até metade do teto do MEI (R$ 55 mil em 2027), dispensado de CNPJ e de documento fiscal eletrônico relativo a IBS/CBS nas condições do Decreto nº 13.140, de 21/10/2026. É uma categoria distinta do MEI.',
    steps: [
      'Compare a situação do cliente: o MEI tem CNPJ e teto de R$ 110 mil em 2027; o nanoempreendedor é pessoa física com teto de metade desse valor (R$ 55 mil em 2027).',
      'Explique que são categorias distintas — não confunda as dispensas do nanoempreendedor com as obrigações de quem tem CNPJ como MEI.',
      'Observe que regras de eficácia do IBS para o nanoempreendedor seguem cronograma específico (previsão de 2029 / manifestação do CGIBS).',
    ],
    clientMessage:
      'Olá, [Nome]. Existe diferença entre MEI e nanoempreendedor: o nanoempreendedor é pessoa física com receita até metade do teto do MEI (R$ 55 mil em 2027), dispensado de CNPJ e de nota eletrônica nas condições do Decreto nº 13.140/2026. Já o MEI tem CNPJ, teto de R$ 110 mil em 2027 e regras próprias — por isso não podemos misturar uma categoria com a outra.',
    extraType: 'nano-comparison',
    keywords: [
      'nanoempreendedor',
      'nano',
      'diferença',
      'mei x nano',
      '55 mil',
      'metade do teto',
      'sem cnpj',
      'pessoa física',
      'nota eletrônica',
      'decreto 13140',
      'cgibs',
    ],
  },
  {
    id: 'reforma-cbs-ibs-mei',
    number: 15,
    title: 'O MEI não paga CBS/IBS em percentual sobre a venda',
    categories: ['reforma-tributaria'],
    categoryLabel: 'Reforma Tributária',
    shortAnswer:
      'Os percentuais de Reforma Tributária das notícias (como 10,4%) não se aplicam ao MEI. No MEI, CBS/IBS é valor fixo de R$ 1,00/mês dentro do DAS (cerca de R$ 0,994 de CBS + R$ 0,006 de IBS).',
    steps: [
      'Tranquilize o cliente caso ele tenha visto notícias com alíquotas percentuais (como 10,4%).',
      'Explique que no MEI o CBS/IBS é um valor fixo de R$ 1,00/mês dentro do próprio DAS, e não percentual sobre cada venda.',
      'Consulte o cartão do DAS para ver os dois cenários e confirme sempre no PGMEI antes de informar o total de janeiro e fevereiro de 2027.',
    ],
    clientMessage:
      'Olá, [Nome]. Fique tranquilo sobre as notícias da Reforma Tributária: o MEI não paga percentual sobre cada venda (como 10,4%). Para o MEI, CBS/IBS é um valor fixo de R$ 1,00 por mês dentro do próprio DAS. Como o início da cobrança foi adiado para 01/03/2027, confirmo sempre direto no PGMEI antes de te mandar a guia de janeiro e fevereiro.',
    warningTitle: 'Confirmação para janeiro e fevereiro de 2027',
    warning:
      'Por decisão do STF, a cobrança efetiva de CBS/IBS foi adiada para 01/03/2027 e ainda não está confirmado se o R$ 1,00 entra nas guias de janeiro e fevereiro. Confirmar no PGMEI antes de passar o valor ao cliente.',
    actionLink: {
      label: 'Ver os dois cenários no cartão do DAS',
      targetCategory: 'das',
    },
    keywords: [
      'reforma tributária',
      'reforma',
      'cbs',
      'ibs',
      '10,4%',
      'percentual',
      'alíquota',
      'valor fixo',
      'r$ 1',
      '0,994',
      '0,006',
      '1 real',
      'notícias',
      'iva',
      'stf',
    ],
  },
  {
    id: 'reforma-cronograma-2027',
    number: 16,
    title: 'Cronograma da Reforma Tributária no MEI',
    categories: ['reforma-tributaria'],
    categoryLabel: 'Reforma Tributária',
    shortAnswer:
      'Por decisão do STF homologando acordo de transição, janeiro e fevereiro de 2027 funcionam como fase de testes estendida seguindo a regra de 2026. A cobrança de CBS/IBS começa em 01/03/2027, e o MEI não destaca IBS/CBS na nota fiscal.',
    steps: [
      'Oriente o cliente que janeiro e fevereiro de 2027 seguem as regras e tributos de 2026.',
      'Registre no acompanhamento do escritório o marco de 01/03/2027 para início da cobrança efetiva de CBS/IBS.',
      'Confirme que na emissão de notas fiscais o MEI não destaca IBS/CBS.',
    ],
    clientMessage:
      'Olá, [Nome]. Pelo cronograma atualizado da Reforma Tributária, janeiro e fevereiro de 2027 seguem as regras de 2026, e a cobrança de CBS/IBS começa em 01/03/2027. Na emissão das suas notas fiscais, o MEI não destaca IBS/CBS.',
    deadline: 'Início da cobrança de CBS/IBS: 01/03/2027',
    keywords: [
      'cronograma',
      'reforma tributária',
      '01/03/2027',
      'março',
      'janeiro',
      'fevereiro',
      'stf',
      'adiado',
      'destacar',
      'ibs',
      'cbs',
      'nota fiscal',
    ],
  },
];

export const WHATSAPP_SCRIPTS: WhatsappScript[] = [
  {
    id: 'script-cobrar-das',
    number: 1,
    title: 'Cobrar DAS do mês',
    summary: 'Lembrete de vencimento no dia 20 com alerta de confirmação no PGMEI em jan/fev de 2027.',
    message:
      'Olá, [Nome]! Tudo bem? Lembrete rápido: o DAS do seu MEI referente a [Mês/Ano] vence dia 20/[Mês]/[Ano]. Em janeiro e fevereiro de 2027 confirmo o valor exato direto no PGMEI antes de te encaminhar a guia (por causa do salário mínimo de R$ 1.743,00 e do adiamento de R$ 1,00 de CBS/IBS para março). Segue a guia em anexo/link: [Link ou anexo]. Qualquer dúvida, me chama.',
    keywords: ['das', 'cobrar', 'vencimento', 'dia 20', 'pgmei', 'guia', 'boleto'],
  },
  {
    id: 'script-pedir-documentos',
    number: 2,
    title: 'Pedir documentos do mês',
    summary: 'Solicitação objetiva de notas emitidas, comprovantes e faturamento mensal.',
    message:
      'Olá, [Nome]! Para fecharmos o controle do seu MEI referente a [Mês/Ano], pode me enviar até dia [Dia] os itens abaixo?\n\n1. Notas fiscais emitidas no mês\n2. Comprovantes de recebimentos e pagamentos\n3. Valor total faturado no mês (comércio/indústria e serviços separados, se houver)\n\nAssim mantenho seu faturamento controlado em relação ao teto de 2027. Obrigado!',
    keywords: ['documentos', 'notas', 'comprovantes', 'faturamento', 'fechamento', 'mensal'],
  },
  {
    id: 'script-risco-desenquadramento',
    number: 3,
    title: 'Avisar risco de desenquadramento',
    summary: 'Alerta preventivo quando a projeção ultrapassa o teto de R$ 110 mil em 2027.',
    message:
      'Olá, [Nome]! Fiz a projeção do seu faturamento com base nos números até [Mês]: acumulado de [Valor acumulado] e projeção anual de [Valor projetado], acima do teto do MEI geral de R$ 110.000 em 2027. Precisamos conversar para avaliar o melhor caminho e evitar surpresas na migração para o Simples Nacional. Qual o melhor horário para falarmos hoje ou em [Data]?',
    keywords: ['desenquadramento', 'teto', '110 mil', 'risco', 'projeção', 'simples nacional'],
  },
  {
    id: 'script-janela-reenquadramento',
    number: 4,
    title: 'Avisar janela de reenquadramento',
    summary: 'Prazo de 4 a 29/01/2027 e regularização de 2026 para quem ficou entre R$ 97,2 mil e R$ 110 mil.',
    message:
      'Olá, [Nome]! Entre 4 e 29 de janeiro de 2027 abre a janela para solicitar novo enquadramento no MEI pelo Portal do Simples Nacional (Res. CGSN nº 198/2026), para quem faturou entre R$ 97.200,01 e R$ 110 mil em 2026 por excesso de receita comunicado. Esse caso exige regularizar o período de 2026 como Simples Nacional antes de retornar. Vamos conferir sua situação no Consulta Optantes até [Data]?',
    keywords: ['reenquadramento', 'janela', '4 a 29', 'janeiro', '2027', '110 mil', 'cgsn 198', 'consulta optantes'],
  },
  {
    id: 'script-perdao-dividas',
    number: 5,
    title: 'Avisar perdão de dívidas',
    summary: 'Consulta no Regularize/e-CAC a partir de 10/01/2027, manutenção do benefício e alerta de golpe.',
    message:
      'Olá, [Nome]! Sobre o perdão de dívidas do MEI (LC nº 238/2026 e Portaria RFB/PGFN nº 740/2026): as contribuições de INSS vencidas até 13/10/2026 serão canceladas automaticamente em 01/01/2027, sem pedido e sem taxa (cuidado com golpes cobrando taxa). A partir de 10/01/2027 vamos conferir no Regularize (código 1573) e no e-CAC — lembrando que ICMS/ISS antigos e vencimentos após 13/10/2026 não entram. Para manter o benefício, pague em dia o DAS de janeiro a junho de 2027 (20/02 a 20/07/2027).',
    keywords: ['perdão', 'dívidas', 'regularize', 'ecac', '10/01', '1573', 'pgfn', 'golpe', 'previdenciária'],
  },
  {
    id: 'script-reajuste-honorario',
    number: 6,
    title: 'Reajustar honorário em 2027',
    summary: 'Comunicação clara do novo valor mensal considerando o cenário de 2027.',
    message:
      'Olá, [Nome]! Tudo bem? Com as mudanças de 2027 (novo teto do MEI, Reforma Tributária, regras de nota fiscal, limite de até 2 empregados e acompanhamento de prazos como reenquadramento e perdão de dívidas), atualizamos nossa tabela de atendimento. A partir de [Mês/2027], o valor mensal passa para [Novo valor], com vencimento todo dia [Dia]. Fico à disposição para conversarmos.',
    keywords: ['honorário', 'reajuste', 'mensalidade', '2027', 'preço', 'valor'],
  },
  {
    id: 'script-boas-vindas',
    number: 7,
    title: 'Boas-vindas a cliente MEI novo',
    summary: 'Resumo inicial com o que enviar todo mês e os prazos fixos do MEI.',
    message:
      'Olá, [Nome]! Seja bem-vindo(a)! A partir de agora cuido do acompanhamento do seu MEI. Para facilitar nossa rotina:\n\n- O que enviar todo mês até dia [Dia]: notas emitidas, comprovantes e faturamento total do mês.\n- Prazos fixos: DAS todo dia 20 do mês seguinte (mesmo sem faturamento) e declaração anual DASN-SIMEI até 31/05/2027.\n- Nota fiscal: obrigatória para clientes pessoa jurídica (CNPJ).\n\nSempre que tiver dúvida antes de emitir nota ou faturar um valor maior, me avise por aqui.',
    keywords: ['boas-vindas', 'novo cliente', 'onboarding', 'prazos fixos', 'rotina'],
  },
];

export const CALENDAR_GROUPS: CalendarMonthGroup[] = [
  {
    id: 'cal-jan',
    monthLabel: 'Janeiro 2027',
    entries: [
      {
        id: 'cal-01-01',
        dateLabel: '01/01/2027',
        title: 'Novo teto, até 2 empregados, nota PF e perdão automático',
        description:
          'Entram em vigor o teto de R$ 110 mil (MEI geral; caminhoneiro segue em R$ 251.600), o limite de até 2 empregados, a regra da DASN-SIMEI como documento fiscal para PF (Res. CGSN nº 195/2026) e o cancelamento automático das dívidas previdenciárias vencidas até 13/10/2026.',
        relatedCardId: 'novo-teto-mei',
      },
      {
        id: 'cal-10-01',
        dateLabel: 'Até 10/01/2027',
        title: 'Conferir extrato no Regularize (e e-CAC)',
        description:
          'Aguardar até 10/01/2027 para conferir o extrato no portal Regularize (código da contribuição previdenciária: 1573) e no e-CAC antes de afirmar ao cliente que zerou.',
        relatedCardId: 'perdao-dividas-previdenciarias',
      },
      {
        id: 'cal-04-29-01',
        dateLabel: '4 a 29/01/2027',
        title: 'Janela de reenquadramento (Res. CGSN nº 198/2026)',
        description:
          'Prazo para solicitar novo enquadramento no Portal do Simples Nacional para quem faturou entre R$ 97.200,01 e R$ 110 mil em 2026 por excesso comunicado (regularizando o período de 2026 como Simples Nacional).',
        relatedCardId: 'reenquadramento-a-pedido',
      },
      {
        id: 'cal-20-01',
        dateLabel: '20/01/2027',
        title: 'DAS de dezembro/2026',
        description: 'Vencimento referente à competência dezembro/2026, ainda com valores antigos.',
        relatedCardId: 'vencimento-das',
      },
    ],
  },
  {
    id: 'cal-fev',
    monthLabel: 'Fevereiro 2027',
    entries: [
      {
        id: 'cal-20-02',
        dateLabel: '20/02/2027',
        title: 'Primeiro DAS com salário mínimo novo (R$ 1.743,00)',
        description:
          'Competência janeiro/2027 (confirmar no PGMEI antes de passar o valor). Começa a sequência de janeiro a junho em dia (vencimentos de 20/02 a 20/07/2027) para manter o perdão das dívidas previdenciárias.',
        relatedCardId: 'das-2027',
      },
    ],
  },
  {
    id: 'cal-mar',
    monthLabel: 'Março 2027',
    entries: [
      {
        id: 'cal-01-03',
        dateLabel: '01/03/2027',
        title: 'Início da cobrança efetiva de CBS/IBS',
        description:
          'Após o adiamento homologado pelo STF, começa a cobrança de CBS/IBS (valor fixo de R$ 1,00/mês no DAS do MEI). Janeiro e fevereiro seguem a regra de 2026.',
        relatedCardId: 'reforma-cronograma-2027',
      },
    ],
  },
  {
    id: 'cal-mai',
    monthLabel: 'Maio 2027',
    entries: [
      {
        id: 'cal-31-05',
        dateLabel: '31/05/2027',
        title: 'Prazo da DASN-SIMEI de 2026',
        description:
          'Entrega da declaração anual do faturamento de 2026 e de empregados, mesmo sem faturamento (multa mínima de R$ 50,00 por atraso). Não deixar para a última semana.',
        relatedCardId: 'dasn-simei',
      },
    ],
  },
  {
    id: 'cal-recorrente',
    monthLabel: 'Todo mês',
    entries: [
      {
        id: 'cal-mensal',
        dateLabel: 'Rotina mensal',
        title: 'Fechamento contínuo do MEI',
        description:
          'DAS todo dia 20 do mês seguinte (mesmo sem faturamento), relatório mensal de receitas e controle do faturamento acumulado contra o teto.',
        relatedCardId: 'vencimento-das',
      },
    ],
  },
];

export const MONTHS_PT = [
  { value: 1, label: 'Janeiro (já era MEI)' },
  { value: 2, label: 'Fevereiro' },
  { value: 3, label: 'Março' },
  { value: 4, label: 'Abril' },
  { value: 5, label: 'Maio' },
  { value: 6, label: 'Junho' },
  { value: 7, label: 'Julho' },
  { value: 8, label: 'Agosto' },
  { value: 9, label: 'Setembro' },
  { value: 10, label: 'Outubro' },
  { value: 11, label: 'Novembro' },
  { value: 12, label: 'Dezembro' },
];
