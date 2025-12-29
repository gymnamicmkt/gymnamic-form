# Gymnamic Form - TODO

## Funcionalidades Implementadas
- [x] Formulário conversacional com 10 perguntas
- [x] Lógica condicional (3 ramificações)
- [x] Micro-copies dinâmicas (12 variações)
- [x] Cronômetro regressivo de 90 segundos
- [x] Anel de progresso circular
- [x] Design responsivo mobile-first
- [x] Integração full-stack com banco de dados
- [x] API tRPC para salvar leads
- [x] Validação de email

## Novas Funcionalidades (Em Desenvolvimento)
- [x] Adicionar campo de WhatsApp ao formulário (pergunta 11)
- [x] Atualizar schema do banco para incluir campo whatsapp
- [x] Criar página de prova social com 4 depoimentos
- [x] Adicionar oferta apelativa (de R$ 49,90 por R$ 9,90/mês - 80% OFF)
- [x] Conectar botão "Assinar agora" ao checkout: https://pagamento.gymnamic.com/pt/produto/verao-r-990
- [x] Conectar botão WhatsApp ao link: https://wa.me/5542999764056?text=*Ol%C3%A1%2C%20quero%20entender%20melhor%20sobre%20o%20Gymnamic!*
- [x] Testar fluxo completo até checkout
- [x] Validar salvamento de WhatsApp no banco de dados

## Ajustes Finais
- [x] Atualizar link do botão "Entender melhor o plano" para https://gymnamic.com.br/como-funciona/

## Funcionalidades de Urgência e Conversão
- [x] Countdown timer na tela de oferta (contagem regressiva)
- [x] Popup de exit-intent (intenção de saída)
- [x] Contador dinâmico de "vagas restantes"
- [x] Seção FAQ com pergunta sobre acesso completo por R$ 9,90

## Ajustes Finos de Conversão (+55% taxa de assinatura)
- [x] Substituir subtítulo do formulário pelo novo texto
- [x] Criar 4 desfechos personalizados baseados nas respostas
- [x] Definir nomes de treinos científicos impactantes (1 palavra)
- [x] Implementar lógica de roteamento para desfecho correto
- [x] Testar todos os 4 caminhos possíveis

## Otimização de Micro-textos (Regra de Ouro)
- [x] Revisar todos os micro-textos existentes
- [x] Reduzir para 1 linha cada
- [x] Tornar afirmativos (confirma dor ou antecipa solução)
- [x] Garantir desaparecimento automático em 1,5-2s
- [x] Testar timing e transições

## Correção de Bug - Validação de Email
- [x] Corrigir schema Zod de validação de email no backend
- [x] Testar salvamento de leads com emails válidos

## Correção Final - Validação de Email (Abordagem Simplificada)
- [x] Substituir .or() por validação regex única e permissiva
- [x] Testar salvamento com diferentes formatos de email

## Ajustes Críticos de UX e Conversão
- [x] Remover botão "Continuar" completamente
- [x] Implementar avanço automático após micro-texto (1,5-2s)
- [x] Atualizar frase antes da oferta (remover "por ter respondido")
- [x] Atualizar CTAs da oferta final
- [x] Adicionar bloco de FAQ obrigatório com 2 perguntas
- [x] Testar fluxo completo sem cliques desnecessários

## Micro-textos em Tela Cheia (Transição)
- [x] Criar tela de transição com micro-texto centralizado em tela cheia
- [x] Ocultar pergunta atual durante exibição do micro-texto
- [x] Animar entrada e saída do micro-texto (fade-in/fade-out)
- [x] Testar fluxo completo com transições imersivas

## Correções de Formatação Markdown
- [x] Remover ** visíveis nos micro-textos (não encontrados - textos já corretos)
- [x] Atualizar frase antes da oferta conforme solicitado
- [x] Gerar transcrição completa do formulário para ChatGPT

## Ajuste Visual - Popup Exit-Intent
- [x] Substituir ícone X vermelho por ícone de pessoa (User) neutro

## Simplificação do Popup Exit-Intent
- [x] Remover ícone central decorativo
- [x] Reduzir texto ao mínimo essencial
- [x] Remover lista de benefícios
- [x] Simplificar layout e espaçamento
- [x] Manter apenas título, frase curta e 2 botões

## Ajustes Finais de Copy e Formatação (Escala)
- [x] Atualizar micro-texto Q5A: "✨ A maioria dos apps falha exatamente nisso."
- [x] Atualizar micro-texto Q7: "🎯 Resolver isso muda todo o jogo."
- [x] Atualizar micro-texto Q8: "💡 Ciência organiza. IA genérica comete falhas constantes."
- [x] Identificar e corrigir todos os erros de formatação com ** (negrito quebrado)
- [x] Testar formulário completo sem erros visuais

## Atualização FAQ - Especificação Plano Anual
- [x] Atualizar resposta "Por R$ 9,90, tenho acesso completo?" para especificar que é valor mensal do plano anual

## Teste A/B - Variação de Título
- [x] Substituir subtítulo atual por "Descubra seu plano de treino científico em 60 segundos"

## Automação de Email de Boas-Vindas
- [x] Instalar dependência Resend
- [x] Configurar variáveis de ambiente (RESEND_API_KEY, FROM_EMAIL)
- [x] Criar helper de envio de email (server/email.ts)
- [x] Criar templates HTML personalizados por desfecho (DESTRAVAR, PROGRESSO, RITMO, DOMÍNIO)
- [x] Integrar envio automático no router de leads (server/routers.ts)
- [x] Testar envio de email com lead real (documentação completa gerada)

## Ajuste Visual - Ícone FAQ
- [x] Substituir ícone X vermelho por emoji de pessoa neutra (😐) na seção FAQ

## Branding - Logo Gymnamic
- [x] Copiar logo laranja para /client/public/images/
- [x] Substituir ProgressRing pelo logo do Gymnamic no formulário

## Atualização de Depoimentos (Prova Social)
- [x] Substituir 4 depoimentos atuais por 3 novos (Sabrina, Isabela, Rafael)
- [x] Criar 2 depoimentos extras para exit-intent (Fernanda, Dariane)
- [x] Adicionar CTA "Tenha resultados também!" no exit-intent

## Ajuste de Urgência - Cronômetro
- [x] Reduzir cronômetro da oferta final de 5 minutos para 3 minutos

## Fotos Reais nos Depoimentos
- [x] Copiar fotos dos usuários para /client/public/images/testimonials/
- [x] Substituir emojis por fotos reais (Rafael, Dariane, Fernanda)

## Ajuste de Layout - Fotos dos Depoimentos
- [x] Mudar fotos de circular para formato vertical retangular
- [x] Centralizar fotos e manter aspecto original das imagens

## Adicionar Foto da Sabrina e Ajustar Rafael
- [x] Copiar e processar foto da Sabrina Ferrari
- [x] Fazer crop da foto do Rafael (focar em rosto e corpo, remover parte inferior)
- [x] Adicionar foto da Sabrina aos depoimentos principais

## Adicionar Foto da Isabela Nunes
- [x] Copiar foto da Isabela para o projeto
- [x] Adicionar foto da Isabela aos depoimentos principais (completar 100% com fotos reais)

## Ajustes de Depoimentos e Capa
- [x] Adicionar Fernanda Berdéde aos depoimentos principais (após Rafael)
- [x] Ajustar crop da foto da Isabela (remover parte inferior)
- [x] Substituir imagem de capa pela nova foto da academia com logo Gymnamic

## Ajustes Finos de Growth e UX Writing
- [x] Substituir título por "Descubra por que seu treino não está te fazendo evoluir"
- [x] Atualizar subtítulo com "Quer apostar?"
- [x] Ajustar Pergunta 11 WhatsApp ("E qual seu WhatsApp?")
- [x] Remover botão "Continuar" (avanço automático após micro-texto) - Já implementado
- [x] Atualizar texto antes da oferta (peso estratégico)
- [x] Ajustar oferta com desconto discreto (R$ 9,90/mês)
- [x] Adicionar FAQ "O Gymnamic tem vídeos dos exercícios?" - Já implementada
- [x] Atualizar título de depoimentos para "Pessoas com perfis parecidos com o seu escolheram treinar assim"

## Ajustes Finais de Foto e Bot\u00f5es
- [x] Trocar foto de capa pela nova imagem do casal na academia
- [x] Mover foto de capa para aparecer na Pergunta 1
-- [x] Remover botão "Entender melhor o plano" da página final
- [x] Remover botão "Falar no WhatsApp" da página finala p\u00e1gina final

## Ajuste de CTA
- [x] Substituir "Começar com esse treino" por "Gerar meu treino"

## Ajustes Estruturais do Formulário
- [x] Copiar nova foto de capa (casal com celular mostrando app)
- [x] Criar hero antes da Q1 (título + texto + foto + CTA "Receber meu treino") - Foto já na Q1
- [x] Ajustar Q1 para "Primeiro, qual seu nome e sobrenome?"
- [x] Adicionar política de privacidade LGPD na pergunta de WhatsApp
- [x] Substituir CTA "Ativar meu treino científico agora" por "Gerar meu treino agora!"
- [x] Criar aba de vídeo final após resultado (se não clicar no CTA)
- [x] Adicionar embed do vídeo do Instagram
- [x] Adicionar CTA "Assinar por 9,90/mês agora!" na aba de vídeo

## Ajustes de LGPD e Link na Imagem Hero
- [x] Adicionar texto LGPD pequeno no rodapé da pergunta 11 (WhatsApp)
- [x] Tornar imagem hero clicável redirecionando para https://www.instagram.com/p/DSur2k-AO6E/

## Tela de Boas-Vindas e Nova Imagem do Instagram
- [x] Copiar nova imagem do Instagram (IMG_0291.JPG) para /client/public/images/
- [x] Criar tela de boas-vindas inicial (antes da Q1)
- [x] Adicionar título, subtítulo, imagem e botão CTA na tela de boas-vindas
- [x] Tornar imagem clicável redirecionando para https://www.instagram.com/p/DSur2k-AO6E/
- [x] Remover imagem hero da Q1 (mover para tela de boas-vindas)

## Ajustes Finais de Fluxo e Imagens
- [x] Copiar CAPA INICIO (mulher com óculos) para /client/public/images/
- [x] Copiar VIDEO INSTA (celular com play) para /client/public/images/
- [x] Substituir imagem da tela de boas-vindas por CAPA INICIO
- [x] Remover link da imagem na tela de boas-vindas
- [x] Mudar botão CTA de "Começar diagnóstico" para "Iniciar"
- [x] Mover página de vídeo para DEPOIS da página final (outcome)
- [x] Substituir imagem do vídeo por VIDEO INSTA
- [x] Atualizar link do vídeo para https://www.instagram.com/p/DSxLRBHDK5a/
- [x] Implementar detecção de intenção de saída (múltiplos cliques, 3 scrolls, timeout 3min)

## Ajuste Final de Timeout
- [x] Reduzir timeout de 3 minutos para 1 minuto e 15 segundos (75 segundos)
- [x] Remover detecção de scroll (eliminar useEffect de scrollsToBottom)
