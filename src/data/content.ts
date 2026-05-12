export const videoConfig = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 900,
  sceneDuration: 150,
};

export const tickerItems = [
  'RISCO SANITÁRIO',
  'LOTES ESPECÍFICOS',
  'CONSULTE FONTES OFICIAIS',
  'MEDIDA PUBLICADA OFICIALMENTE',
];

export const scenes = {
  opening: {
    eyebrow: 'ALERTA REGULATÓRIO',
    title: 'ANVISA DETERMINA RECOLHIMENTO',
    subtitle: 'Produtos Ypê em lotes específicos',
    note: 'Risco sanitário identificado em inspeção.',
    source: 'Fontes: Anvisa • GOV.BR • DOU',
  },
  problem: {
    eyebrow: 'CONTROLE DE QUALIDADE',
    title: 'O QUE MOTIVOU A MEDIDA?',
    text: 'Falhas em etapas críticas de produção e controle de qualidade.',
    highlight: 'Possível risco de contaminação microbiológica.',
    source: 'Fonte: GOV.BR / Anvisa',
  },
  products: {
    eyebrow: 'PRODUTOS E LOTES',
    title: 'PRODUTOS CITADOS',
    cards: ['Lava-louças Ypê', 'Sabão líquido Tixan/Ypê', 'Desinfetantes Ypê, Atol e BAK'],
    highlightPrefix: 'Lotes terminados em número',
    highlightedNumber: '1',
    source: 'Fonte: Diário Oficial da União',
  },
  authorities: {
    eyebrow: 'MEDIDA OFICIAL',
    title: 'RESPOSTA DAS AUTORIDADES',
    text: 'A Anvisa determinou suspensão, recolhimento e restrição de uso dos produtos afetados.',
    note: 'A medida foi publicada oficialmente no Diário Oficial da União.',
    source: 'Fonte: Resolução RE nº 1.834/2026',
  },
  consumer: {
    eyebrow: 'ORIENTAÇÃO AO CONSUMIDOR',
    title: 'O QUE O CONSUMIDOR DEVE FAZER?',
    steps: [
      'Verifique o lote',
      'Pare de usar se estiver na lista',
      'Solicite troca ou reembolso',
      'Procure o Procon se necessário',
    ],
    source: 'Fonte: Procon-SP',
  },
  cta: {
    eyebrow: 'ANTES DE USAR',
    title: 'VERIFIQUE O LOTE ANTES DE USAR',
    subtitle: 'Consulte informações oficiais da Anvisa.',
    note: 'Informação clara evita desinformação.',
    source: 'Fontes: ANVISA • GOV.BR • DOU • PROCON-SP',
  },
};
