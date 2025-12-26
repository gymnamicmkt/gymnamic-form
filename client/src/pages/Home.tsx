import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProgressRing } from '@/components/ProgressRing';
import { MicroCopy } from '@/components/MicroCopy';
import { OptionButton } from '@/components/OptionButton';
import { questions } from '@/data/questions';
import { FormData, QuestionId } from '@/types/form';
import { ArrowRight, Sparkles, Smartphone, MessageCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function Home() {
  const [currentQuestionId, setCurrentQuestionId] = useState<QuestionId>('q1');
  const [formData, setFormData] = useState<Partial<FormData>>({});
  const [currentAnswer, setCurrentAnswer] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [showMicroCopy, setShowMicroCopy] = useState(false);
  const [microCopyData, setMicroCopyData] = useState<{ icon: string; text: string } | null>(null);
  const [questionHistory, setQuestionHistory] = useState<QuestionId[]>(['q1']);
  const [timeRemaining, setTimeRemaining] = useState(90);
  const [timerStarted, setTimerStarted] = useState(false);

  const currentQuestion = questions[currentQuestionId];
  const totalQuestions = 10;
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

  const handleTextInput = (value: string) => {
    setCurrentAnswer(value);
  };

  const handleSingleChoice = (option: string) => {
    setCurrentAnswer(option);
    setShowMicroCopy(false);

    // Check for micro-copy
    if (currentQuestion.microCopies) {
      const microCopy = currentQuestion.microCopies.find(
        (mc) => mc.condition === '*' || mc.condition === option
      );
      if (microCopy) {
        setTimeout(() => {
          setMicroCopyData({ icon: microCopy.icon, text: microCopy.text });
          setShowMicroCopy(true);
        }, 300);
      }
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
      final: 'name',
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
      
      // Se for a última pergunta (email), salvar no banco de dados
      if (currentQuestionId === 'q10' && updatedFormData.email) {
        try {
          await saveLeadMutation.mutateAsync({
            name: updatedFormData.name || '',
            email: updatedFormData.email,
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

  if (currentQuestionId === 'final') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl w-full"
        >
          <div className="bg-card rounded-2xl shadow-2xl p-8 md:p-12 border border-border">
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FFB84D] flex items-center justify-center"
              >
                <Sparkles className="w-12 h-12 text-white" />
              </motion.div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Pronto, {formData.name}! Aqui está o que você precisa:
              </h1>
            </div>

            <div className="space-y-4 mb-8">
              <p className="text-lg text-foreground/90 leading-relaxed">
                Com base nas suas respostas, o <strong>Gymnamic</strong> é exatamente o que você precisa pra treinar com:
              </p>
              
              <div className="space-y-3">
                {[
                  { icon: '🔬', text: 'Método científico (periodização real, não treino genérico)' },
                  { icon: '⚡', text: 'Flexibilidade total (troca exercícios quando a máquina está ocupada)' },
                  { icon: '📈', text: 'Progressão visível (teste de carga + acompanhamento automático)' },
                  { icon: '🎯', text: 'Sistema de hábito (feito pra você não desistir)' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-3 p-3 bg-accent/5 rounded-lg"
                  >
                    <span className="text-2xl flex-shrink-0">{item.icon}</span>
                    <p className="text-foreground font-medium">{item.text}</p>
                  </motion.div>
                ))}
              </div>

              <p className="text-center text-lg font-semibold mt-6">
                Milhares de pessoas já estão treinando melhor.<br />
                <span className="text-accent">Você pode ser a próxima.</span>
              </p>
            </div>

            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full text-lg h-14 bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF8E53] hover:to-[#FF6B35] text-white font-semibold shadow-lg"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Quero começar agora por R$ 9,90/mês
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full text-lg h-14 border-2"
              >
                <Smartphone className="w-5 h-5 mr-2" />
                Ver como funciona
              </Button>

              <button
                className="w-full text-center text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-2 py-2"
              >
                <MessageCircle className="w-4 h-4" />
                Prefiro tirar dúvidas no WhatsApp
              </button>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-6">
              ⏰ <strong>Oferta de lançamento:</strong> Plano anual por apenas R$ 9,90/mês (menos de R$ 120/ano).<br />
              Cancele quando quiser, sem burocracia.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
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
                  <ProgressRing progress={currentProgress} total={totalQuestions} />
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
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
                      {getQuestionText()}
                    </h2>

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

                    {/* Continue Button */}
                    <Button
                      onClick={handleNext}
                      disabled={!canProceed() || saveLeadMutation.isPending}
                      size="lg"
                      className="w-full mt-6 h-14 text-lg bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF8E53] hover:to-[#FF6B35] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {saveLeadMutation.isPending ? 'Salvando...' : 'Continuar'}
                      {!saveLeadMutation.isPending && <ArrowRight className="ml-2 w-5 h-5" />}
                    </Button>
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
                  Descubra seu plano de treino{' '}
                  <span className="bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] bg-clip-text text-transparent">
                    científico
                  </span>{' '}
                  em 60 segundos
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground">
                  Responda 11 perguntas rápidas e descubra como treinar com método, flexibilidade e resultados consistentes — mesmo com a academia lotada.
                </p>
              </div>

              {/* Hero Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/gymnamic-hero-bg.png"
                  alt="Gymnamic - Treino Científico"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}
