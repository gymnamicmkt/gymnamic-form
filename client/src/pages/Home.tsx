import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
// import { ProgressRing } from '@/components/ProgressRing'; // Substituído pelo logo
import { MicroCopy } from '@/components/MicroCopy';
import { OptionButton } from '@/components/OptionButton';
import { ExitIntentPopup } from '@/components/ExitIntentPopup';
import { questions } from '@/data/questions';
import { getOutcome } from '@/data/outcomes';
import { FormData, QuestionId } from '@/types/form';
import { ArrowRight, Sparkles, Smartphone, MessageCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function Home() {
  const [currentQuestionId, setCurrentQuestionId] = useState<QuestionId>('welcome');
  const [formData, setFormData] = useState<Partial<FormData>>({});
  const [currentAnswer, setCurrentAnswer] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [showMicroCopy, setShowMicroCopy] = useState(false);
  const [microCopyData, setMicroCopyData] = useState<{ icon: string; text: string } | null>(null);
  const [showTransition, setShowTransition] = useState(false);
  const [questionHistory, setQuestionHistory] = useState<QuestionId[]>(['welcome']);
  const [timeRemaining, setTimeRemaining] = useState(90);
  const [timerStarted, setTimerStarted] = useState(false);
  const [offerTimeRemaining, setOfferTimeRemaining] = useState(3 * 60); // 3 minutos
  const [spotsRemaining, setSpotsRemaining] = useState(47); // Vagas restantes
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [clicksOutsideCTA, setClicksOutsideCTA] = useState(0);
  const [scrollsToBottom, setScrollsToBottom] = useState(0);

  const currentQuestion = questions[currentQuestionId];
  const totalQuestions = 11;
  const currentProgress = questionHistory.length;

  // tRPC mutation to save lead
  const saveLeadMutation = trpc.leads.create.useMutation({
    onSuccess: () => {
      console.log('✅ Lead salvo no banco de dados com sucesso!');
    },
    onError: (error: unknown) => {
      console.error('❌ Erro ao salvar lead:', error);
      toast.error('Erro ao salvar seus dados. Tente novamente.');
    },
  });

  useEffect(() => {
    setCurrentAnswer('');
    setSelectedOptions([]);
    setShowMicroCopy(false);
    setMicroCopyData(null);
  }, [currentQuestionId]);

  // Timer effect - starts when user begins answering
  useEffect(() => {
    if (!timerStarted || currentQuestionId === 'final' || timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerStarted, currentQuestionId, timeRemaining]);

  // Start timer when user interacts with first question
  useEffect(() => {
    if (currentQuestionId === 'q1' && !timerStarted && (currentAnswer || selectedOptions.length > 0)) {
      setTimerStarted(true);
    }
  }, [currentAnswer, selectedOptions, currentQuestionId, timerStarted]);

  // Countdown timer da oferta (15 minutos)
  useEffect(() => {
    if (currentQuestionId !== 'final' || offerTimeRemaining <= 0) return;

    const interval = setInterval(() => {
      setOfferTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQuestionId, offerTimeRemaining]);

  // Exit-intent popup
  useEffect(() => {
    if (currentQuestionId !== 'final') return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !showExitPopup) {
        setShowExitPopup(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [currentQuestionId, showExitPopup]);

  // Simular decremento de vagas (a cada 30-60 segundos)
  useEffect(() => {
    if (currentQuestionId !== 'final' || spotsRemaining <= 20) return;

    const randomInterval = Math.floor(Math.random() * 30000) + 30000; // 30-60s
    const timeout = setTimeout(() => {
      setSpotsRemaining((prev) => Math.max(20, prev - 1));
    }, randomInterval);

    return () => clearTimeout(timeout);
  }, [currentQuestionId, spotsRemaining]);

  // Timeout automático: após 3 minutos na página final, avançar para vídeo
  useEffect(() => {
    if (currentQuestionId !== 'final') return;

    const timeout = setTimeout(() => {
      setCurrentQuestionId('video');
      setQuestionHistory((prev) => [...prev, 'video']);
    }, 180000); // 3 minutes (180 seconds)

    return () => clearTimeout(timeout);
  }, [currentQuestionId]);

  // Detecção de intenção de saída: cliques fora do CTA
  useEffect(() => {
    if (currentQuestionId !== 'final') return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Verificar se o clique foi fora do botão CTA
      if (!target.closest('button') || !target.closest('button')?.textContent?.includes('Gerar meu treino')) {
        setClicksOutsideCTA((prev) => {
          const newCount = prev + 1;
          if (newCount >= 5) {
            // Após 5 cliques fora do CTA, mostrar vídeo
            setCurrentQuestionId('video');
            setQuestionHistory((prev) => [...prev, 'video']);
          }
          return newCount;
        });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [currentQuestionId]);

  // Detecção de intenção de saída: scrolls até o fim
  useEffect(() => {
    if (currentQuestionId !== 'final') return;

    let lastScrollTop = 0;

    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;

      // Verificar se chegou ao fim da página (com margem de 50px)
      if (scrollTop + clientHeight >= scrollHeight - 50 && scrollTop > lastScrollTop) {
        setScrollsToBottom((prev) => {
          const newCount = prev + 1;
          if (newCount >= 3) {
            // Após 3 scrolls até o fim, mostrar vídeo
            setCurrentQuestionId('video');
            setQuestionHistory((prev) => [...prev, 'video']);
          }
          return newCount;
        });
      }

      lastScrollTop = scrollTop;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentQuestionId]);

  const handleTextInput = (value: string) => {
    setCurrentAnswer(value);
  };

  const handleSingleChoice = async (option: string) => {
    setCurrentAnswer(option);
    setShowMicroCopy(false);

    // Check for micro-copy
    if (currentQuestion.microCopies) {
      const microCopy = currentQuestion.microCopies.find(
        (mc) => mc.condition === '*' || mc.condition === option
      );
      if (microCopy) {
        // Mostrar tela de transição com micro-texto em tela cheia
        setMicroCopyData({ icon: microCopy.icon, text: microCopy.text });
        setShowTransition(true);

        // Avançar automaticamente após 2 segundos
        setTimeout(async () => {
          setShowTransition(false);
          // Salvar resposta e avançar
          const fieldMap: Record<QuestionId, keyof FormData> = {
            welcome: 'name',
            q1: 'name',
            q2: 'trainingFrequency',
            q3a: 'mainObstacle',
            q3b: 'satisfaction',
            q3c: 'currentMethod',
            q3d: 'mainProblem',
            q4: 'usedAppBefore',
            q5a: 'whyStoppedApp',
            q6: 'mainGoal',
            q7: 'topPriority',
            q8: 'awareness',
            q9: 'attractions',
            q10: 'email',
            q11: 'whatsapp',
            testimonials: 'name',
            final: 'name',
            video: 'name',
          };

          const field = fieldMap[currentQuestionId];
          let updatedFormData = formData;
          if (field) {
            updatedFormData = { ...formData, [field]: option };
            setFormData(updatedFormData);
          }

          // Navigate to next question
          if (currentQuestion.nextQuestion) {
            const nextId = currentQuestion.nextQuestion(option);
            setCurrentQuestionId(nextId);
            setQuestionHistory((prev) => [...prev, nextId]);
          }
        }, 2300); // 300ms delay inicial + 2000ms de exibição
      } else {
        // Sem micro-copy, avançar imediatamente
        setTimeout(async () => {
          const fieldMap: Record<QuestionId, keyof FormData> = {
            welcome: 'name',
            q1: 'name',
            q2: 'trainingFrequency',
            q3a: 'mainObstacle',
            q3b: 'satisfaction',
            q3c: 'currentMethod',
            q3d: 'mainProblem',
            q4: 'usedAppBefore',
            q5a: 'whyStoppedApp',
            q6: 'mainGoal',
            q7: 'topPriority',
            q8: 'awareness',
            q9: 'attractions',
            q10: 'email',
            q11: 'whatsapp',
            testimonials: 'name',
            final: 'name',
            video: 'name',
          };

          const field = fieldMap[currentQuestionId];
          let updatedFormData = formData;
          if (field) {
            updatedFormData = { ...formData, [field]: option };
            setFormData(updatedFormData);
          }

          if (currentQuestion.nextQuestion) {
            const nextId = currentQuestion.nextQuestion(option);
            setCurrentQuestionId(nextId);
            setQuestionHistory((prev) => [...prev, nextId]);
          }
        }, 500);
      }
    } else {
      // Sem micro-copies definidos, avançar imediatamente
      setTimeout(async () => {
          const fieldMap: Record<QuestionId, keyof FormData> = {
            welcome: 'name',
            q1: 'name',
          q2: 'trainingFrequency',
          q3a: 'mainObstacle',
          q3b: 'satisfaction',
          q3c: 'currentMethod',
          q3d: 'mainProblem',
          q4: 'usedAppBefore',
          q5a: 'whyStoppedApp',
          q6: 'mainGoal',
          q7: 'topPriority',
          q8: 'awareness',
          q9: 'attractions',
          q10: 'email',
          q11: 'whatsapp',
          testimonials: 'name',
          final: 'name',
          video: 'name',
        };

        const field = fieldMap[currentQuestionId];
        let updatedFormData = formData;
        if (field) {
          updatedFormData = { ...formData, [field]: option };
          setFormData(updatedFormData);
        }

        if (currentQuestion.nextQuestion) {
          const nextId = currentQuestion.nextQuestion(option);
          setCurrentQuestionId(nextId);
          setQuestionHistory((prev) => [...prev, nextId]);
        }
      }, 500);
    }
  };

  const handleMultipleChoice = (option: string) => {
    setSelectedOptions((prev) => {
      if (prev.includes(option)) {
        return prev.filter((o) => o !== option);
      }
      return [...prev, option];
    });
  };

  const handleNext = async () => {
    if (!canProceed()) return;

    const answer = currentQuestion.type === 'multiple' ? selectedOptions : currentAnswer;
    
    // Save answer
        const fieldMap: Record<QuestionId, keyof FormData> = {
          welcome: 'name',
          q1: 'name',
      q2: 'trainingFrequency',
      q3a: 'mainObstacle',
      q3b: 'satisfaction',
      q3c: 'currentMethod',
      q3d: 'mainProblem',
      q4: 'usedAppBefore',
      q5a: 'whyStoppedApp',
      q6: 'mainGoal',
      q7: 'topPriority',
      q8: 'awareness',
      q9: 'attractions',
      q10: 'email',
      q11: 'whatsapp',
      testimonials: 'name',
      final: 'name',
      video: 'name',
    };

    const field = fieldMap[currentQuestionId];
    let updatedFormData = formData;
    if (field) {
      updatedFormData = { ...formData, [field]: answer };
      setFormData(updatedFormData);
    }

    // Navigate to next question
    if (currentQuestion.nextQuestion) {
      const nextId = currentQuestion.nextQuestion(answer);
      
      // Se for a pergunta de WhatsApp (q11), salvar no banco de dados
      if (currentQuestionId === 'q11' && updatedFormData.email && updatedFormData.whatsapp) {
        try {
          await saveLeadMutation.mutateAsync({
            name: updatedFormData.name || '',
            email: updatedFormData.email,
            whatsapp: updatedFormData.whatsapp,
            trainingFrequency: updatedFormData.trainingFrequency,
            satisfaction: updatedFormData.satisfaction,
            mainObstacle: updatedFormData.mainObstacle,
            mainProblem: updatedFormData.mainProblem,
            usedAppBefore: updatedFormData.usedAppBefore,
            whyStoppedApp: updatedFormData.whyStoppedApp,
            mainGoal: updatedFormData.mainGoal,
            topPriority: updatedFormData.topPriority,
            awareness: updatedFormData.awareness,
            attractions: Array.isArray(updatedFormData.attractions) 
              ? updatedFormData.attractions.join(', ') 
              : updatedFormData.attractions || '',
          });
        } catch (error) {
          // Error already handled by onError callback
          console.error('Failed to save lead:', error);
        }
      }
      
      setCurrentQuestionId(nextId);
      setQuestionHistory((prev) => [...prev, nextId]);
    }
  };

  const canProceed = () => {
    if (currentQuestion.type === 'text' || currentQuestion.type === 'email') {
      return currentAnswer.trim().length > 0;
    }
    if (currentQuestion.type === 'multiple') {
      return selectedOptions.length > 0;
    }
    return currentAnswer !== '';
  };

  const getQuestionText = () => {
    let text = currentQuestion.text;
    if (formData.name) {
      text = text.replace('{name}', formData.name);
    }
    return text;
  };

  // Tela de Boas-Vindas (Welcome)
  if (currentQuestionId === 'welcome') {
    return (
      <div className="min-h-screen bg-background">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/10 via-background to-[#6B2D5C]/10" />
          
          <div className="container relative py-8 md:py-12 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              
              {/* Desktop: Texto à esquerda / Mobile: Texto no topo */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-1"
              >
                <div className="mb-6">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                    Descubra por que seu treino{' '}
                    <span className="bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] bg-clip-text text-transparent">
                      não está te fazendo evoluir
                    </span>
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground mb-6">
                    Se você chegou aqui, é porque sabe que seus treinos precisam evoluir. A maneira de obter resultados reais e rápidos é com o planejamento de treinos científicos! Quer apostar?
                  </p>
                </div>

                {/* CTA Button */}
                <Button
                  size="lg"
                  onClick={() => {
                    setCurrentQuestionId('q1');
                    setQuestionHistory((prev) => [...prev, 'q1']);
                  }}
                  className="w-full lg:w-auto text-lg h-14 px-8 bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF8E53] hover:to-[#FF6B35] text-white font-semibold shadow-lg"
                >
                  Iniciar
                </Button>
              </motion.div>

              {/* Desktop: Imagem à direita / Mobile: Imagem abaixo */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="order-2 lg:order-2"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/capa-inicio.jpg"
                    alt="Treinos Científicos - 2026 Começa Agora"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    );
  }

  // Página de depoimentos (testimonials)
  if (currentQuestionId === 'testimonials') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl w-full"
        >
          <div className="bg-card rounded-2xl shadow-2xl p-8 md:p-12 border border-border">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Pessoas com perfis parecidos com o seu escolheram treinar assim
              </h2>
              <p className="text-lg text-muted-foreground">
                Resultados reais de quem usa o Gymnamic
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                {
                  name: 'Sabrina Ferrari',
                  result: 'Criou hábito e transformou o corpo',
                  quote: 'Não gostava de academia. Hoje treinar é parte da minha vida. Reduzi gordura, ganhei força e resistência.',
                  instagram: 'https://www.instagram.com/saaaferrari/',
                  photo: '/images/testimonials/sabrina.jpg',
                },
                {
                  name: 'Isabela Nunes',
                  result: '-20kg em 1 ano',
                  quote: 'Rotina corrida, treino à noite. Troco exercícios quando a academia está cheia. Me sinto mais segura com as orientações.',
                  timeframe: 'em 1 ano',
                  instagram: 'https://www.instagram.com/isa.bela.nunes/',
                  photo: '/images/testimonials/isabela.jpg',
                },
                {
                  name: 'Rafael Mathias',
                  result: 'Treino controlado com hérnias de disco',
                  quote: 'Parei de repetir estímulos, evoluí, exames melhoraram. Treino essencial para qualidade de vida.',
                  instagram: 'https://www.instagram.com/rafaelmathias__/',
                  photo: '/images/testimonials/rafael.jpg',
                },
                {
                  name: 'Fernanda Berdéde',
                  result: 'Periodização trouxe constância e direção',
                  quote: 'Periodização científica trouxe constância e direção. Sei exatamente o que fazer.',
                  instagram: 'https://www.instagram.com/fernandaberdede/',
                  photo: '/images/testimonials/fernanda.jpg',
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-accent/5 rounded-xl p-6 border border-border hover:border-[#FF6B35]/30 transition-colors"
                >
                  {testimonial.photo ? (
                    <div className="mb-4">
                      <img 
                        src={testimonial.photo} 
                        alt={testimonial.name}
                        className="w-full h-64 object-cover rounded-lg border-2 border-[#FF6B35]"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FFB84D] flex items-center justify-center text-2xl">
                        {('avatar' in testimonial ? testimonial.avatar : '👤') as string}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                        <p className="text-sm text-[#FF6B35] font-medium">{testimonial.result}</p>
                      </div>
                    </div>
                  )}
                  <div className="mb-3">
                    <h3 className="font-semibold text-lg mb-1">{testimonial.name}</h3>
                    <p className="text-sm text-[#FF6B35] font-medium mb-2">{testimonial.result}</p>
                  </div>
                  <p className="text-muted-foreground italic mb-3">"{testimonial.quote}"</p>
                  {testimonial.timeframe && (
                    <p className="text-xs text-muted-foreground font-medium mb-2">{testimonial.timeframe}</p>
                  )}
                  <a 
                    href={testimonial.instagram} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-[#FF6B35] hover:text-[#FF8E53] font-medium flex items-center gap-1 transition-colors"
                  >
                    🔗 Instagram: @{testimonial.instagram.split('/').filter(Boolean).pop()}
                  </a>
                </motion.div>
              ))}
            </div>

            <Button
              size="lg"
              onClick={() => {
                setCurrentQuestionId('final');
                setQuestionHistory((prev) => [...prev, 'final']);
              }}
              className="w-full text-lg h-14 bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF8E53] hover:to-[#FF6B35] text-white font-semibold shadow-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Ver minha oferta exclusiva
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Video Tab - aparece após outcome se usuário não clicar no CTA
  if (currentQuestionId === 'video') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl w-full"
        >
          <div className="bg-card rounded-2xl shadow-2xl p-8 md:p-12 border border-border">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ainda com dúvidas? Assista ao vídeo e entenda o que o Gymnamic pode fazer pela sua evolução!
              </h2>
            </div>

            {/* Instagram Video Image - Clickable */}
            <div className="mb-8 flex justify-center">
              <a 
                href="https://www.instagram.com/p/DSxLRBHDK5a/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block cursor-pointer hover:opacity-95 transition-opacity rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src="/images/video-insta.jpg"
                  alt="Entenda como o app funciona"
                  className="w-full h-auto object-cover"
                />
              </a>
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              onClick={() => window.open('https://pagamento.gymnamic.com/pt/produto/verao-r-990', '_blank')}
              className="w-full text-lg h-14 bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF8E53] hover:to-[#FF6B35] text-white font-semibold shadow-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Assinar por 9,90/mês agora!
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (currentQuestionId === 'final') {
    const outcome = getOutcome(formData);
    
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl w-full"
        >
          <div className="bg-card rounded-2xl shadow-2xl p-8 md:p-12 border border-border">
            {/* Cabeçalho com nome do treino */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FFB84D] flex items-center justify-center"
              >
                <Sparkles className="w-12 h-12 text-white" />
              </motion.div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {outcome.trainingName}
              </h1>
              <p className="text-muted-foreground">Seu diagnóstico personalizado</p>
            </div>

            {/* Texto de encantamento */}
            <div className="space-y-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="prose prose-lg max-w-none"
              >
                <div className="text-foreground/90 leading-relaxed whitespace-pre-line">
                  {outcome.enchantment.replace('{name}', formData.name || 'Você')}
                </div>
              </motion.div>

              {/* Diagnóstico */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-accent/5 rounded-xl p-6 border-l-4 border-[#FF6B35]"
              >
                <h3 className="font-bold text-lg mb-3">🔍 O que está travando seu treino</h3>
                <div className="text-foreground/80 leading-relaxed whitespace-pre-line">
                  {outcome.diagnosis}
                </div>
              </motion.div>

              {/* Solução */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-r from-[#FF6B35]/10 to-[#FFB84D]/10 rounded-xl p-6 border border-[#FF6B35]/30"
              >
                <h3 className="font-bold text-lg mb-3">✨ Como o Gymnamic resolve isso</h3>
                <div className="text-foreground/90 leading-relaxed whitespace-pre-line">
                  {outcome.solution}
                </div>
              </motion.div>
            </div>

            {/* Bônus por responder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-center mb-6"
            >
              <p className="text-lg font-semibold text-foreground mb-3">
                Com base nas suas respostas, fica claro: você não precisa tentar mais — precisa treinar certo.
              </p>
              <p className="text-base text-foreground/90 leading-relaxed mb-3">
                Você já pode fazer seu próximo treino com base científica, adaptado ao seu corpo, rotina e objetivo.
              </p>
              <p className="text-base text-foreground/80 leading-relaxed">
                Liberamos o acesso ao Gymnamic por um investimento mínimo — muito abaixo do que um planejamento científico custa fora de um app.
              </p>
            </motion.div>

            {/* Oferta Apelativa com Countdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-r from-[#FF6B35]/10 to-[#FFB84D]/10 rounded-xl p-6 mb-6 border-2 border-[#FF6B35]/30"
            >
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">🔥 OFERTA EXCLUSIVA DE VERÃO</p>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-4xl font-bold text-[#FF6B35]">R$ 9,90/mês</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  no plano anual <span className="line-through">de R$ 49,90</span>
                </p>
                
                {/* Countdown Timer */}
                <div className="bg-[#FF6B35]/20 rounded-lg p-3 mb-3 border border-[#FF6B35]/40">
                  <p className="text-xs text-muted-foreground mb-1">⏰ Oferta expira em:</p>
                  <div className="flex items-center justify-center gap-2 text-2xl font-bold text-[#FF6B35]">
                    <span>{String(Math.floor(offerTimeRemaining / 60)).padStart(2, '0')}</span>
                    <span className="animate-pulse">:</span>
                    <span>{String(offerTimeRemaining % 60).padStart(2, '0')}</span>
                  </div>
                </div>

                {/* Contador de Vagas */}
                <div className="bg-yellow-500/10 rounded-lg p-2 mb-3 border border-yellow-500/30">
                  <p className="text-sm font-semibold text-yellow-700 dark:text-yellow-400">
                    ⚠️ Apenas <span className="text-lg">{spotsRemaining}</span> vagas restantes!
                  </p>
                </div>

              </div>
            </motion.div>

            <div className="space-y-4">
              <Button
                size="lg"
                onClick={() => window.open('https://pagamento.gymnamic.com/pt/produto/verao-r-990', '_blank')}
                className="w-full text-lg h-14 bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF8E53] hover:to-[#FF6B35] text-white font-semibold shadow-lg"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                {outcome.cta}
              </Button>


            </div>

            {/* FAQ Section */}
            <div className="bg-accent/5 rounded-xl p-6 mt-6 border border-border">
              <h3 className="font-semibold text-lg mb-4 text-center">Perguntas Frequentes</h3>
              <div className="space-y-4">
                <div className="bg-background rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-2">
                    💰 Por R$ 9,90, tenho acesso completo?
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Sim!</strong> Por R$ 9,90/mês (assinando o plano anual), você tem acesso a <strong>todas as funcionalidades</strong> do app, incluindo treinos para alunos com patologias. Essa função é uma <strong>exclusividade do Gymnamic</strong>.
                  </p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-2">
                    😐 Posso cancelar quando quiser?
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Sim.</strong> O cancelamento pode ser feito a qualquer momento, sem multa ou burocracia.
                  </p>
                </div>
                <div className="bg-background rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-2">
                    🎥 O Gymnamic tem vídeos dos exercícios?
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Sim.</strong> Todos os treinos contam com vídeos claros de execução para treinar com segurança.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-6">
              ✅ Plano anual por apenas R$ 9,90/mês (menos de R$ 120/ano)<br />
              ✅ Cancele quando quiser, sem burocracia<br />
              ✅ Acesso imediato após pagamento
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      {/* Exit Intent Popup */}
      <ExitIntentPopup
        show={showExitPopup}
        onClose={() => setShowExitPopup(false)}
        onAccept={() => {
          setShowExitPopup(false);
          window.open('https://pagamento.gymnamic.com/pt/produto/verao-r-990', '_blank');
        }}
      />

      {/* Tela de Transição com Micro-texto em Tela Cheia */}
      <AnimatePresence>
        {showTransition && microCopyData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#FF6B35]/20 via-background to-[#6B2D5C]/20 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="text-center px-8 max-w-2xl"
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-6xl mb-6"
              >
                {microCopyData.icon}
              </motion.div>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="text-2xl md:text-3xl font-semibold text-foreground leading-relaxed"
              >
                {microCopyData.text}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/10 via-background to-[#6B2D5C]/10" />
        
        <div className="container relative py-8 md:py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Mobile: Form First / Desktop: Form Right */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <div className="bg-card rounded-2xl shadow-2xl p-6 md:p-8 border border-border">
                {/* Progress */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <img 
                      src="/images/gymnamic-logo.png" 
                      alt="Gymnamic" 
                      className="w-12 h-12 object-contain"
                    />
                    <div className="text-left">
                      <p className="text-sm font-semibold text-foreground">Gymnamic</p>
                      <p className="text-xs text-muted-foreground">Treino Científico</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Pergunta {currentProgress} de {totalQuestions}</p>
                    <p className={`text-xs font-semibold mt-1 transition-colors ${
                      timeRemaining <= 20 ? 'text-destructive animate-pulse' : 
                      timeRemaining <= 45 ? 'text-[#FF8E53]' : 
                      'text-muted-foreground'
                    }`}>
                      ⏱️ {timeRemaining}s restantes
                    </p>
                  </div>
                </div>



                {/* Question */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQuestionId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">
                      {getQuestionText()}
                    </h2>
                    {currentQuestion.subtitle && (
                      <p className="text-sm md:text-base text-muted-foreground mb-6">
                        {currentQuestion.subtitle}
                      </p>
                    )}

                    {/* Text/Email Input */}
                    {(currentQuestion.type === 'text' || currentQuestion.type === 'email') && (
                      <div className="space-y-4">
                        <Input
                          type={currentQuestion.type}
                          placeholder={currentQuestion.placeholder}
                          value={currentAnswer}
                          onChange={(e) => handleTextInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && canProceed()) {
                              handleNext();
                            }
                          }}
                          className="h-14 text-lg"
                          autoFocus
                        />
                        {currentQuestion.id === 'q10' && (
                          <p className="text-sm text-muted-foreground flex items-center gap-2">
                            🔒 Seus dados estão seguros. Sem spam, só conteúdo relevante.
                          </p>
                        )}
                        {currentQuestion.id === 'q11' && (
                          <p className="text-xs text-muted-foreground/80 leading-relaxed mt-3">
                            🔒 <strong>Privacidade garantida:</strong> seu WhatsApp e e-mail serão usados apenas para comunicação e suporte do Gymnamic, em conformidade com a LGPD (Lei nº 13.709/2018). Você pode solicitar a exclusão dos dados a qualquer momento.
                          </p>
                        )}
                      </div>
                    )}

                    {/* Single Choice */}
                    {currentQuestion.type === 'single' && (
                      <div className="space-y-3">
                        {currentQuestion.options?.map((option, index) => (
                          <OptionButton
                            key={option}
                            text={option}
                            selected={currentAnswer === option}
                            onClick={() => handleSingleChoice(option)}
                            index={index}
                          />
                        ))}
                      </div>
                    )}

                    {/* Multiple Choice */}
                    {currentQuestion.type === 'multiple' && (
                      <div className="space-y-3">
                        {currentQuestion.options?.map((option, index) => (
                          <OptionButton
                            key={option}
                            text={option}
                            selected={selectedOptions.includes(option)}
                            onClick={() => handleMultipleChoice(option)}
                            index={index}
                          />
                        ))}
                      </div>
                    )}

                    {/* Micro-copy */}
                    <AnimatePresence>
                      {showMicroCopy && microCopyData && (
                        <MicroCopy icon={microCopyData.icon} text={microCopyData.text} />
                      )}
                    </AnimatePresence>

                    {/* Continue Button - Apenas para campos de texto, email e múltipla escolha */}
                    {(currentQuestion.type === 'text' || currentQuestion.type === 'email' || currentQuestion.type === 'multiple') && (
                      <Button
                        onClick={handleNext}
                        disabled={!canProceed() || saveLeadMutation.isPending}
                        size="lg"
                        className="w-full mt-6 h-14 text-lg bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF8E53] hover:to-[#FF6B35] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {saveLeadMutation.isPending ? 'Salvando...' : 'Continuar'}
                        {!saveLeadMutation.isPending && <ArrowRight className="ml-2 w-5 h-5" />}
                      </Button>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Mobile: Hidden / Desktop: Hero Left */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block order-2 lg:order-1"
            >
              <div className="mb-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                  Descubra por que seu treino{' '}
                  <span className="bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] bg-clip-text text-transparent">
                    não está te fazendo evoluir
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-4">
                  Se você chegou aqui, é porque sabe que seus treinos precisam evoluir. A maneira de obter resultados reais e rápidos é com o planejamento de treinos científicos! Quer apostar?
                </p>
              </div>

              {/* Hero Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/hero-cover.jpg"
                  alt="Gymnamic - O treino que vicia"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </div>
      </div>
    </>
  );
}
