import { Question, QuestionId } from '@/types/form';

export const questions: Record<QuestionId, Question> = {
  q1: {
    id: 'q1',
    text: 'Primeiro, como podemos te chamar?',
    type: 'text',
    placeholder: 'Seu primeiro nome',
    nextQuestion: () => 'q2',
  },
  
  q2: {
    id: 'q2',
    text: 'E qual é a sua situação com treino hoje, {name}?',
    type: 'single',
    options: [
      'Não treino há mais de 3 meses',
      'Treino 1-2x por semana',
      'Treino 3-4x por semana',
      'Treino 5x ou mais por semana',
      'Nunca treinei regularmente',
    ],
    nextQuestion: (answer) => {
      if (answer === 'Não treino há mais de 3 meses' || answer === 'Nunca treinei regularmente') {
        return 'q3a';
      }
      return 'q3b';
    },
  },
  
  q3a: {
    id: 'q3a',
    text: 'O que mais te impede de treinar com consistência?',
    type: 'single',
    options: [
      'Não sei montar um treino',
      'Falta de tempo/rotina bagunçada',
      'Perco a motivação rápido',
      'Academia muito cheia',
      'Já tentei e não vi resultado',
    ],
    microCopies: [
      {
        condition: 'Não sei montar um treino',
        text: 'O Gymnamic cria seu treino periodizado automaticamente, baseado em ciência.',
        icon: '💡',
      },
      {
        condition: 'Perco a motivação rápido',
        text: 'Nosso sistema é feito pra criar hábito, não depender de motivação.',
        icon: '🔥',
      },
      {
        condition: 'Academia muito cheia',
        text: 'Máquina ocupada? Troque o exercício em 2 segundos sem perder o treino.',
        icon: '⚡',
      },
      {
        condition: 'Já tentei e não vi resultado',
        text: 'Progressão científica + testes de carga = resultados reais e mensuráveis.',
        icon: '📊',
      },
      {
        condition: 'Falta de tempo/rotina bagunçada',
        text: 'Treinos flexíveis que se adaptam à sua rotina real.',
        icon: '⏱️',
      },
    ],
    nextQuestion: () => 'q4',
  },
  
  q3b: {
    id: 'q3b',
    text: 'Você está satisfeito com os resultados que vem tendo?',
    type: 'single',
    options: [
      'Sim, estou vendo progresso',
      'Mais ou menos, poderia ser melhor',
      'Não, estou estagnado',
      'Não sei avaliar direito',
    ],
    nextQuestion: (answer) => {
      if (answer === 'Sim, estou vendo progresso') {
        return 'q3c';
      }
      return 'q3d';
    },
  },
  
  q3c: {
    id: 'q3c',
    text: 'Como você organiza seu treino hoje?',
    type: 'single',
    options: [
      'Sigo um app de treino',
      'Tenho personal trainer',
      'Monto meu próprio treino',
      'Uso planilha/caderno',
      'Peço ajuda na academia',
    ],
    microCopies: [
      {
        condition: 'Sigo um app de treino',
        text: 'Diferente de apps genéricos, o Gymnamic usa periodização científica e se adapta à realidade da academia.',
        icon: '💡',
      },
      {
        condition: 'Tenho personal trainer',
        text: 'O Gymnamic complementa seu treino com flexibilidade e controle total das cargas.',
        icon: '🎯',
      },
      {
        condition: 'Monto meu próprio treino',
        text: 'Imagine ter um treino científico que se adapta quando a máquina está ocupada.',
        icon: '📱',
      },
      {
        condition: 'Uso planilha/caderno',
        text: 'Imagine ter um treino científico que se adapta quando a máquina está ocupada.',
        icon: '📱',
      },
      {
        condition: 'Peço ajuda na academia',
        text: 'Imagine ter um treino científico que se adapta quando a máquina está ocupada.',
        icon: '📱',
      },
    ],
    nextQuestion: () => 'q4',
  },
  
  q3d: {
    id: 'q3d',
    text: 'Qual é o maior problema que você enfrenta no treino?',
    type: 'single',
    options: [
      'Não sei se estou evoluindo',
      'Treino sempre a mesma coisa',
      'Academia cheia, perco tempo',
      'Não sei ajustar as cargas',
      'Falta de orientação clara',
    ],
    microCopies: [
      {
        condition: 'Não sei se estou evoluindo',
        text: 'O Gymnamic registra todas as cargas e mostra sua evolução real a cada treino.',
        icon: '📊',
      },
      {
        condition: 'Treino sempre a mesma coisa',
        text: 'Periodização científica: seu treino muda nas horas certas pra garantir progresso.',
        icon: '🔄',
      },
      {
        condition: 'Academia cheia, perco tempo',
        text: 'Troque exercícios instantaneamente quando a máquina estiver ocupada.',
        icon: '⚡',
      },
      {
        condition: 'Não sei ajustar as cargas',
        text: 'Teste de carga máxima + cálculo automático das cargas ideais pra cada fase.',
        icon: '💪',
      },
      {
        condition: 'Falta de orientação clara',
        text: 'Vídeos, instruções e treino completo na palma da mão.',
        icon: '🎯',
      },
    ],
    nextQuestion: () => 'q4',
  },
  
  q4: {
    id: 'q4',
    text: 'Você já usou algum app de treino antes?',
    type: 'single',
    options: [
      'Sim, e ainda uso',
      'Sim, mas parei de usar',
      'Não, nunca usei',
    ],
    nextQuestion: (answer) => {
      if (answer === 'Sim, mas parei de usar') {
        return 'q5a';
      }
      return 'q6';
    },
  },
  
  q5a: {
    id: 'q5a',
    text: 'Por que você parou de usar?',
    type: 'single',
    options: [
      'Era muito genérico',
      'Não se adaptava à academia',
      'Interface confusa',
      'Não vi resultado',
      'Ficou monótono',
    ],
    microCopies: [
      {
        condition: '*',
        text: 'O Gymnamic resolve exatamente isso: treino científico + flexibilidade real + progressão visível.',
        icon: '✨',
      },
    ],
    nextQuestion: () => 'q6',
  },
  
  q6: {
    id: 'q6',
    text: 'Qual é o seu principal objetivo com o treino?',
    type: 'single',
    options: [
      'Ganhar massa muscular',
      'Perder gordura/definir',
      'Ficar mais forte',
      'Melhorar saúde e disposição',
      'Criar o hábito de treinar',
    ],
    nextQuestion: () => 'q7',
  },
  
  q7: {
    id: 'q7',
    text: 'Se você pudesse resolver UMA coisa no seu treino hoje, seria:',
    type: 'single',
    options: [
      'Ter um plano claro e científico',
      'Não perder tempo na academia',
      'Ver progresso real',
      'Manter a consistência',
      'Treinar com mais confiança',
    ],
    microCopies: [
      {
        condition: '*',
        text: 'É exatamente pra isso que o Gymnamic existe.',
        icon: '🎯',
      },
    ],
    nextQuestion: () => 'q8',
  },
  
  q8: {
    id: 'q8',
    text: 'Você sabia que a maioria dos apps de treino usa treinos genéricos ou gerados por IA sem base científica?',
    type: 'single',
    options: [
      'Não sabia disso',
      'Desconfiava',
      'Sim, e por isso não uso',
    ],
    microCopies: [
      {
        condition: '*',
        text: 'O Gymnamic é diferente: periodização validada por ciência, feita por especialistas em treinamento de força.',
        icon: '💡',
      },
    ],
    nextQuestion: () => 'q9',
  },
  
  q9: {
    id: 'q9',
    text: 'O que mais te atrai em um app de treino?',
    type: 'multiple',
    options: [
      'Treino baseado em ciência',
      'Flexibilidade pra trocar exercícios',
      'Acompanhamento de cargas e evolução',
      'Vídeos e instruções claras',
      'Sistema que me ajuda a criar hábito',
      'Preço acessível',
    ],
    nextQuestion: () => 'q10',
  },
  
  q10: {
    id: 'q10',
    text: 'Por último: qual seu melhor email?',
    type: 'email',
    placeholder: 'seu@email.com',
    nextQuestion: () => 'q11',
  },
  
  q11: {
    id: 'q11',
    text: 'E qual o seu WhatsApp? (para enviarmos o acesso)',
    type: 'text',
    placeholder: '(42) 99999-9999',
    nextQuestion: () => 'testimonials',
  },
  
  testimonials: {
    id: 'testimonials',
    text: '',
    type: 'single',
    nextQuestion: () => 'final',
  },
  
  final: {
    id: 'final',
    text: '',
    type: 'single',
  },
};
