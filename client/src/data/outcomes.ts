import { FormData } from '@/types/form';

export interface Outcome {
  id: string;
  trainingName: string;
  enchantment: string;
  diagnosis: string;
  solution: string;
  cta: string;
}

/**
 * Determina qual desfecho mostrar baseado nas respostas do lead
 * fieldMap: { q2: trainingFrequency, q3a: mainObstacle, q3d: mainProblem, q4: usedAppBefore, q6: mainGoal, q7: topPriority }
 */
export function getOutcome(formData: Partial<FormData>): Outcome {
  const { trainingFrequency, mainObstacle, mainProblem, usedAppBefore, mainGoal, topPriority } = formData;

  // RUMO 1: INICIANTE SEM DIREÇÃO
  // Condição: Não treina regularmente + Não sabe montar treino OU Nunca usou app
  if (
    (trainingFrequency === 'Não treino há mais de 3 meses' || trainingFrequency === 'Nunca treinei regularmente') &&
    (mainObstacle === 'Não sei montar um treino' || usedAppBefore === 'Não, nunca usei')
  ) {
    return outcomes.iniciante;
  }

  // RUMO 2: ESTAGNADO/FRUSTRADO
  // Condição: Treina mas não vê resultado + Academia cheia OU Não vê progresso
  if (
    (mainObstacle === 'Já tentei e não vi resultado' ||
      mainProblem === 'Não sei se estou evoluindo' ||
      topPriority === 'Ver progresso real') &&
    (mainProblem === 'Academia cheia, perco tempo' || topPriority === 'Não perder tempo na academia')
  ) {
    return outcomes.estagnado;
  }

  // RUMO 3: INCONSISTENTE
  // Condição: Perde motivação + Quer criar hábito OU Manter consistência
  if (
    mainObstacle === 'Perco a motivação rápido' ||
    mainGoal === 'Criar o hábito de treinar' ||
    topPriority === 'Manter a consistência'
  ) {
    return outcomes.inconsistente;
  }

  // RUMO 4: PRATICANTE AVANÇADO (padrão para quem treina regularmente)
  return outcomes.avancado;
}

const outcomes: Record<string, Outcome> = {
  iniciante: {
    id: 'iniciante',
    trainingName: 'Treino Científico DESTRAVAR',
    enchantment: `{name}, você não está sozinho nessa sensação de não saber por onde começar. A verdade é que a maioria das pessoas que quer treinar sério esbarra no mesmo problema: **falta de direção clara**.

Você quer treinar, quer ver resultado, mas não tem certeza se está fazendo certo. E isso trava tudo.`,
    diagnosis: `O problema não é falta de vontade. É falta de **estrutura**.

Sem um plano científico, você fica testando exercícios aleatórios, sem saber se está evoluindo, sem saber se a carga está certa, sem saber quando mudar o treino.

E aí o que acontece? Você perde tempo, perde motivação e, pior: **não vê resultado**.`,
    solution: `O Gymnamic foi feito exatamente para isso.

Ele cria seu treino científico completo, baseado em periodização validada, com **testes de carga máxima** para calcular as cargas certas pra você, vídeos de cada exercício e um sistema que te guia passo a passo.

Não é um app genérico. É um **método estruturado** que funciona mesmo quando a academia está cheia — porque você pode trocar exercícios em 2 segundos sem perder o treino.

E o melhor: ele registra tudo. Você vê sua evolução real, treino a treino.`,
    cta: 'Ativar meu treino científico agora',
  },

  estagnado: {
    id: 'estagnado',
    trainingName: 'Treino Científico PROGRESSO',
    enchantment: `{name}, você já treina. Você já se esforça. Mas sente que está **travado no mesmo lugar**, certo?

Academia cheia, perda de tempo, treino sempre igual. E no final do mês, quando você se olha no espelho, parece que nada mudou.

Isso não é falta de dedicação. É falta de **progressão estruturada**.`,
    diagnosis: `O problema é que treinar sem periodização é como dirigir sem saber pra onde ir.

Você faz força, sua, cansa — mas não tem **progressão planejada**. Sem isso, o corpo se adapta e para de responder.

E quando a academia está cheia? Você improvisa, perde o ritmo, e o treino vira uma bagunça.`,
    solution: `O Gymnamic resolve exatamente isso.

Ele usa **periodização científica**: seu treino muda nas horas certas para garantir que você continue evoluindo. Não é treino genérico — é planejamento real.

E quando a máquina está ocupada? Você troca o exercício em 2 segundos, mantém o ritmo e não perde o treino.

Além disso, o app registra todas as suas cargas e te mostra sua evolução real. Você **vê o progresso acontecendo**, treino a treino.`,
    cta: 'Quero aplicar esse planejamento no meu treino',
  },

  inconsistente: {
    id: 'inconsistente',
    trainingName: 'Treino Científico RITMO',
    enchantment: `{name}, você já começou a treinar várias vezes. E várias vezes parou.

Não é preguiça. Não é falta de vontade. É que **motivação não sustenta hábito** — e sem hábito, não tem resultado.

O problema não é você. É o sistema que você está usando.`,
    diagnosis: `A maioria dos apps de treino te joga um monte de exercícios e espera que você se vire.

Mas quando a rotina aperta, quando a academia está cheia, quando você perde um dia… tudo desmorona.

E aí você volta pra estaca zero. De novo.

O que você precisa não é mais motivação. É um **sistema que te ajuda a manter o ritmo**, mesmo quando a vida complica.`,
    solution: `O Gymnamic foi feito pra isso.

Ele não depende de motivação. Ele **cria hábito** com treinos flexíveis, que se adaptam à sua rotina real.

Academia cheia? Troca o exercício em 2 segundos. Perdeu um dia? O treino se ajusta. Sem culpa, sem desespero.

E tem mais: ele usa **periodização científica**, então você vê resultado rápido — e resultado é o que te mantém voltando.

O app registra tudo, te mostra sua evolução e te lembra: você está progredindo. Mesmo nos dias difíceis.`,
    cta: 'Começar com esse treino',
  },

  avancado: {
    id: 'avancado',
    trainingName: 'Treino Científico DOMÍNIO',
    enchantment: `{name}, você já treina com consistência. Você já sabe o que funciona — ou pelo menos, deveria saber.

Mas tem algo te incomodando: você sente que **poderia estar evoluindo mais rápido**.

E você está certo.`,
    diagnosis: `O problema não é esforço. É **método**.

A maioria dos treinos — até os que parecem bons — são genéricos ou baseados em "feeling". Sem periodização real, sem controle de cargas, sem adaptação à realidade da academia.

Resultado? Você treina pesado, mas não tem certeza se está evoluindo. E quando a academia está cheia, você improvisa e perde o ritmo.`,
    solution: `O Gymnamic é diferente.

Ele usa **periodização científica validada**, feita por especialistas em treinamento de força. Não é IA genérica — é método estruturado.

Você tem controle total das cargas, com testes de carga máxima e cálculo automático das cargas ideais para cada fase.

E quando a máquina está ocupada? Você troca o exercício em 2 segundos, mantém a intensidade e não perde o treino.

O app registra tudo e te mostra sua evolução real. Você **domina seu treino** — não fica no escuro.`,
    cta: 'Ativar meu treino científico agora',
  },
};
