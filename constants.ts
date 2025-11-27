import { Slide } from './types';

export const INITIAL_SLIDES: Slide[] = [
  {
    id: '1',
    type: 'title',
    title: 'Título da Apresentação',
    subtitle: 'Subtítulo Descrevendo o Foco da Apresentação',
    metadata: {
      presenterName: 'Nome do Apresentador',
      department: 'Universidade, Departamento de Engenharia Elétrica',
      date: '26 de Outubro de 2023'
    }
  },
  {
    id: '2',
    type: 'agenda',
    title: 'Agenda da Apresentação',
    listItems: [
      'Introdução aos Circuitos Elétricos: Revisão de conceitos fundamentais.',
      'Análise de Circuitos CC: Malhas, nós e teoremas.',
      'Análise de Circuitos CA: Fasores e impedância.',
      'Aplicações e Simulações: Estudos de caso e SPICE.',
      'Conclusão e Perguntas: Encerramento.'
    ]
  },
  {
    id: '3',
    type: 'divider',
    title: 'Seção 03',
    subtitle: 'Circuitos Elétricos',
    body: 'Análise de circuitos em corrente contínua e alternada, teoremas fundamentais e aplicações práticas.'
  },
  {
    id: '4',
    type: 'content_image',
    title: 'Análise de Circuitos em CA',
    subtitle: 'Fundamentos de Fasores e Impedância',
    body: 'A análise de circuitos em CA utiliza fasores para simplificar a representação de senoides. A impedância (Z) estende o conceito de resistência, incorporando a reatância de indutores (XL) e capacitores (XC).',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYNjGVgv8sUzjxL4S5kImq7D8otzlyF4jnoQD0KHU6o8vl5Hzbfi5r78gdKSWDjYWxFBY0qKGeC6mQGo_0nkU0444Miu2RXcXIPuwDL4nqxIw9gSC3JdM4IBR6Qc8AxEGVHe6u7HHjlyMPHCBuKbxuyehkV0icmFRgRtdB3yxxu6kG09RzHsOaHO2B5bg83gy1-fuskPZZUnqIm0Tu1LC66Wy3iFkE3kLvFL0kQIEHit4k1xYtOw5gC1yltBlu-PWJ64E97G6iFuY',
    listItems: [
      'Transformação Fasorial: Domínio do tempo para frequência.',
      'Impedância Complexa (Z): Z = R + jX.',
      'Lei de Ohm Generalizada: V = Z * I.'
    ]
  },
  {
    id: '5',
    type: 'chart',
    title: 'Resultados Principais',
    subtitle: 'Eficiência do Inversor vs. Carga de Saída',
    body: 'Os dados demonstram uma correlação direta entre o aumento da frequência de chaveamento e a eficiência inicial do inversor, atingindo um pico em 20 kHz.',
    chartConfig: {
      type: 'area',
      xAxisKey: 'name',
      dataKey: 'value',
      color: '#2563eb'
    },
    chartData: [
      { name: '0%', value: 30 },
      { name: '20%', value: 85 },
      { name: '40%', value: 65 },
      { name: '60%', value: 90 },
      { name: '80%', value: 55 },
      { name: '100%', value: 98.2 }
    ]
  },
  {
    id: '6',
    type: 'thank_you',
    title: 'Obrigado!',
    body: 'Agradeço pela sua atenção. Fico à disposição para perguntas e futuras colaborações.',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApcHetO0wmdMRS2ySXOZSPszMk6HzYvPxvJyZwFnT3hI5TDM4dQZ_ExYaWKiuydITQrCE7mxPaDBlXXIbraUoFzLbuP4bgj2fS__0oKXmqpB3zSKF1Zed2TWFLviB7tv1URHY999MxuHU3Ofid_yt-hORK6-hiSAcGhy2ocDg7jtgxGG41mRBPXll41covfYTkjfEinmwfPx9HLj2DdTeX_SRJlQL6QWRN42zr0tpyI5eU75I8HrgJcYVABWbVgCRhawzem00JtNk',
    metadata: {
      email: 'email.academico@univ.edu',
      linkedin: 'linkedin.com/in/perfil',
      lattes: 'lattes.cnpq.br/id'
    }
  }
];
