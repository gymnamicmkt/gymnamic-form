export interface Testimonial {
  id: number;
  name: string;
  age: number;
  result: string;
  quote: string;
  timeframe: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Rafael Costa',
    age: 28,
    result: '+8kg de massa muscular',
    quote: 'Finalmente consegui sair do platô. O sistema de progressão de cargas é muito inteligente e os treinos se adaptam quando a academia está lotada. Melhor investimento que fiz!',
    timeframe: 'em 4 meses',
    avatar: '💪',
  },
  {
    id: 2,
    name: 'Mariana Silva',
    age: 32,
    result: '-12kg e definição visível',
    quote: 'Treino há anos mas nunca tinha visto resultado tão rápido. A periodização científica faz TODA diferença. Agora sei exatamente o que fazer em cada treino.',
    timeframe: 'em 5 meses',
    avatar: '🔥',
  },
  {
    id: 3,
    name: 'Lucas Mendes',
    age: 25,
    result: 'Criou hábito de treinar 4x/semana',
    quote: 'Sempre desistia depois de 2 meses. Com o Gymnamic consegui manter a consistência porque o app torna tudo mais simples e motivador. Já são 6 meses sem falhar!',
    timeframe: 'em 6 meses',
    avatar: '🎯',
  },
  {
    id: 4,
    name: 'Juliana Oliveira',
    age: 29,
    result: '+40% de força em todos os exercícios',
    quote: 'Os testes de carga máxima e o acompanhamento automático me fizeram evoluir muito mais rápido. Agora treino com confiança e vejo progresso real a cada semana.',
    timeframe: 'em 3 meses',
    avatar: '⚡',
  },
];
