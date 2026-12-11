// Dados da Estética Nathália Oliveira (catálogo oficial + Google Maps).
export const salao = {
  nome: 'Nathália Oliveira',
  subtitulo: 'Estética e Tricologia',
  nomeCompleto: 'Dra. Nathália Oliveira',
  instagramUser: '@estetica.nathaliaoliveira',
  // REAL (catálogo da Dra. Nathália + Google Maps)
  anos: '5',
  endereco: 'R. Uva Natal, 476',
  bairro: 'Vila Natal · São Paulo, SP · 04863-020',
  referencia: 'Na Vila Natal, Zona Sul de São Paulo',
  telefones: [{ rotulo: '(11) 95848-7302', link: 'tel:+5511958487302' }],
  horario: 'Seg 14h–20h · Ter a Sex 10h–20h · Sáb 8h–18h',
  pagamento: 'Dinheiro, Pix ou cartão',
  nota: '5,0',
  // REAL: distribuição das notas no Google Maps (5★ a 1★)
  distribuicao: [15, 0, 0, 0, 0],
  avaliacoes: 15,
  instagram: 'https://www.instagram.com/estetica.nathaliaoliveira/',
  mapa: 'https://www.google.com/maps/dir/?api=1&destination=R.+Uva+Natal,+476+-+Vila+Natal,+S%C3%A3o+Paulo+-+SP,+04863-020',
  mapaEmbed:
    'https://maps.google.com/maps?q=Est%C3%A9tica+Nathalia+Oliveira,+R.+Uva+Natal,+476+-+Vila+Natal,+S%C3%A3o+Paulo+-+SP,+04863-020&z=16&hl=pt-BR&output=embed',
  // WhatsApp real da clínica. Para o pedido ir direto ao WhatsApp, troque null por '5511958487302'.
  whatsapp: null,
};

// REAL: avaliações do Google Maps (com nome) e depoimentos de pacientes publicados no catálogo da Dra. Nathália
export const depoimentos = [
  {
    texto:
      'Tudo nessa clínica é perfeito: atendimento super atencioso, responde rápido, explicação super clara, procedimentos (limpeza de pele, hidratação, botox) e o espaço lindo e confortável. Simplesmente perfeito!!',
    autor: 'Thais S.',
    quando: 'Google',
    estrelas: 5,
  },
  {
    texto:
      'A melhor esteticista da região, totalmente atenciosa, protocolo personalizado. A Dra. Nathalia sabe o que faz e tem amor no que faz!!',
    autor: 'Isabella F.',
    quando: 'Google',
    estrelas: 5,
  },
  {
    texto:
      'Fiz limpeza de pele e sinceramente eu amei. Recepção aconchegante, não senti incômodo, todas as dúvidas foram esclarecidas e o suporte pós-procedimento no WhatsApp é surreal!',
    autor: 'Estephany C.',
    quando: 'Google',
    estrelas: 5,
  },
  {
    texto:
      'Cheguei desesperada com queda capilar, a Natália me explicou as causas e como funcionaria o tratamento. Em 15 dias já tinha diminuição da queda e fios novos nascendo.',
    autor: null,
    quando: 'Tratamento capilar',
    estrelas: 5,
  },
  {
    texto:
      'Sempre achei que era normal sentir dor na limpeza de pele. Com a Nathalia foi diferente: limpeza sem dores e o pós super tranquilo. Uma pele sem machucados e com um viço bonito.',
    autor: null,
    quando: 'Limpeza de pele',
    estrelas: 5,
  },
  {
    texto:
      'Depois da terceira sessão comecei a sentir diferença, a queda cada vez menos presente e os buracos foram se preenchendo. Hoje não preciso mais usar boné!',
    autor: null,
    quando: 'Tratamento capilar',
    estrelas: 5,
  },
];
export const linkAvaliacoes =
  'https://www.google.com/maps/search/?api=1&query=Est%C3%A9tica+Nathalia+Oliveira+R.+Uva+Natal+476+S%C3%A3o+Paulo';

// REAL: valores do catálogo da Dra. Nathália. 'consulta' = valor definido na avaliação.
export const categorias = [
  {
    id: 'facial',
    nome: 'Estética facial',
    itens: [
      ['Avaliação facial', 'anamnese + skincare personalizado', 'R$ 50'],
      ['Limpeza de pele', 'sem cravos, macia e hidratada', 'R$ 150'],
      ['Hidratação facial', 'pele seca e descamação', 'R$ 100'],
      ['Skin Gold · Pele de Ouro', 'hidratação, manchas e viço', 'R$ 130'],
      ['Microagulhamento', 'poros, linhas e cicatrizes de acne', 'R$ 350'],
      ['Peeling químico', 'oleosidade, manchas e poros', 'R$ 150'],
      ['Peeling secativo', 'pele acneica e inflamada', 'R$ 100'],
      ['Peeling de olheiras', 'clareamento e bolsas', 'R$ 110'],
    ],
  },
  {
    id: 'injetaveis',
    nome: 'Injetáveis e lábios',
    itens: [
      ['Toxina botulínica (Botox)', 'rugas e linhas · retoque incluso', 'R$ 900'],
      ['Harmonização facial', 'ácido hialurônico · por 1 ml', 'R$ 800'],
      ['Hydragloss Lips', 'hidratação e volume sutil', 'R$ 100'],
    ],
  },
  {
    id: 'capilar',
    nome: 'Tricologia',
    itens: [
      ['Avaliação capilar', 'tricoscopia + diagnóstico', 'R$ 100'],
      ['Mesoterapia capilar', 'ativos para crescimento', 'consulta'],
      ['Microagulhamento capilar', 'estímulo do couro cabeludo', 'consulta'],
      ['Ozonioterapia', 'alta frequência no couro cabeludo', 'consulta'],
      ['Fototerapia (LED)', 'queda, oleosidade e fortalecimento', 'consulta'],
    ],
  },
];

// Paleta: creme, dourado do logo e marrom café para textos
export const cores = {
  preto: '#3A2D22', // texto principal (café)
  grafite: '#5C4836',
  cinza: '#8A7663',
  linha: '#EADFCC',
  off: '#F6EEE2', // creme
  madeira: '#A8834F', // dourado do logo
  madeiraClara: '#E2C996', // dourado claro
  madeiraEscura: '#2E2319',
  branco: '#FFFCF7', // marfim
  ouro: '#B8925A',
  ouroClaro: '#D9BC85',
  creme: '#FAF4EA',
  ouroBotao: '#9C7843',
  ouroEscuro: '#7E5F33',
};

// REAL: horários de funcionamento do Google Maps.
// Índice = dia da semana (0 = domingo ... 6 = sábado). null = fechado.
export const agenda = {
  funcionamento: {
    0: null,
    1: ['14:00', '20:00'],
    2: ['10:00', '20:00'],
    3: ['10:00', '20:00'],
    4: ['10:00', '20:00'],
    5: ['10:00', '20:00'],
    6: ['08:00', '18:00'],
  },
  intervalo: 60, // minutos entre horários
  antecedenciaMin: 60, // não deixa marcar com menos de 1h de antecedência
  diasAFrente: 30, // até quantos dias à frente o calendário deixa marcar
};
