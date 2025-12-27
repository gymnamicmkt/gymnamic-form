# Integração de Automação de Email - Gymnamic Form

## 📋 Visão Geral

Sistema de email automatizado que envia mensagem de boas-vindas personalizada para cada lead que completa o formulário. O email é customizado baseado no desfecho calculado (DESTRAVAR, PROGRESSO, RITMO ou DOMÍNIO).

---

## ⚙️ Configuração de Variáveis de Ambiente

Adicione as seguintes variáveis no seu arquivo `.env` ou no painel de configuração do servidor:

```bash
# Resend API Configuration
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxx
FROM_EMAIL=Gymnamic <contato@gymnamic.com.br>
```

### Como Obter as Credenciais

1. **RESEND_API_KEY**:
   - Acesse https://resend.com e crie uma conta (gratuita para até 3.000 emails/mês)
   - Vá em "API Keys" e crie uma nova chave
   - Copie a chave gerada (formato: `re_xxxxx`)

2. **FROM_EMAIL**:
   - Formato: `Nome <email@dominio.com>`
   - Exemplo: `Gymnamic <contato@gymnamic.com.br>`
   - Para testes, use: `Gymnamic <onboarding@resend.dev>` (domínio de teste do Resend)
   - Para produção, verifique seu domínio no painel do Resend

---

## 📦 Payload do Formulário (Exemplo JSON)

Quando o usuário completa o formulário, o seguinte payload é enviado para o backend:

```json
{
  "name": "João Silva",
  "email": "joao.silva@email.com",
  "whatsapp": "(42) 99999-9999",
  "trainingFrequency": "Treino 1-2x por semana",
  "mainObstacle": "Perco a motivação rápido",
  "satisfaction": "Não, estou estagnado",
  "currentMethod": "Monto meu próprio treino",
  "mainProblem": "Não sei se estou evoluindo",
  "usedAppBefore": "Sim, mas parei de usar",
  "whyStoppedApp": "Não vi resultado",
  "mainGoal": "Ganhar massa muscular",
  "topPriority": "Manter a consistência",
  "awareness": "Desconfiava",
  "attractions": "Treino baseado em ciência,Acompanhamento de cargas e evolução,Sistema que me ajuda a criar hábito"
}
```

### Campos Obrigatórios
- `name` (string): Nome do lead
- `email` (string): Email válido

### Campos Opcionais
Todos os outros campos são opcionais e usados para calcular o desfecho personalizado.

---

## 🎯 Lógica de Desfechos

O sistema calcula automaticamente qual dos 4 desfechos personalizados enviar baseado nas respostas:

### 1. DESTRAVAR (Iniciante sem direção)
**Condição**: Não treina regularmente + Não sabe montar treino OU Nunca usou app

**Exemplo de respostas**:
```json
{
  "trainingFrequency": "Não treino há mais de 3 meses",
  "mainObstacle": "Não sei montar um treino",
  "usedAppBefore": "Não, nunca usei"
}
```

### 2. PROGRESSO (Estagnado/Frustrado)
**Condição**: Treina mas não vê resultado + Academia cheia OU Não vê progresso

**Exemplo de respostas**:
```json
{
  "mainObstacle": "Já tentei e não vi resultado",
  "mainProblem": "Academia cheia, perco tempo",
  "topPriority": "Ver progresso real"
}
```

### 3. RITMO (Inconsistente)
**Condição**: Perde motivação + Quer criar hábito OU Manter consistência

**Exemplo de respostas**:
```json
{
  "mainObstacle": "Perco a motivação rápido",
  "mainGoal": "Criar o hábito de treinar",
  "topPriority": "Manter a consistência"
}
```

### 4. DOMÍNIO (Praticante avançado)
**Condição**: Padrão para quem treina regularmente e não se encaixa nos anteriores

**Exemplo de respostas**:
```json
{
  "trainingFrequency": "Treino 3-4x por semana",
  "satisfaction": "Sim, estou vendo progresso",
  "currentMethod": "Tenho personal trainer"
}
```

---

## 🔧 Pseudocódigo de Integração

```javascript
// 1. Receber payload do formulário
async function handleLeadSubmission(formData) {
  
  // 2. Salvar lead no banco de dados
  await database.leads.create(formData);
  
  // 3. Calcular desfecho personalizado
  const outcome = calculateOutcome(formData);
  // outcome = { id, trainingName, enchantment, diagnosis, solution, cta }
  
  // 4. Enviar email de boas-vindas
  try {
    await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: formData.email,
      subject: `${formData.name}, seu plano de treino científico está pronto! 🎯`,
      html: generateEmailHTML(formData.name, outcome)
    });
    
    console.log(`✅ Email enviado para ${formData.email}`);
  } catch (error) {
    // Não bloquear o fluxo se o email falhar
    console.error(`⚠️ Erro ao enviar email:`, error);
  }
  
  // 5. Retornar sucesso
  return { success: true };
}

// Função auxiliar para calcular desfecho
function calculateOutcome(formData) {
  const { trainingFrequency, mainObstacle, mainProblem, usedAppBefore, mainGoal, topPriority } = formData;
  
  // DESTRAVAR: Iniciante sem direção
  if (
    (trainingFrequency === 'Não treino há mais de 3 meses' || 
     trainingFrequency === 'Nunca treinei regularmente') &&
    (mainObstacle === 'Não sei montar um treino' || 
     usedAppBefore === 'Não, nunca usei')
  ) {
    return outcomes.iniciante;
  }
  
  // PROGRESSO: Estagnado/Frustrado
  if (
    (mainObstacle === 'Já tentei e não vi resultado' ||
     mainProblem === 'Não sei se estou evoluindo' ||
     topPriority === 'Ver progresso real') &&
    (mainProblem === 'Academia cheia, perco tempo' ||
     topPriority === 'Não perder tempo na academia')
  ) {
    return outcomes.estagnado;
  }
  
  // RITMO: Inconsistente
  if (
    mainObstacle === 'Perco a motivação rápido' ||
    mainGoal === 'Criar o hábito de treinar' ||
    topPriority === 'Manter a consistência'
  ) {
    return outcomes.inconsistente;
  }
  
  // DOMÍNIO: Praticante avançado (padrão)
  return outcomes.avancado;
}
```

---

## 📧 Template HTML do Email

O template é gerado dinamicamente com base no desfecho. Estrutura:

### Header
- Gradiente laranja/coral (#FF6B35 → #FF8E53)
- Nome do lead personalizado
- Nome do treino científico (ex: "Treino Científico DESTRAVAR")

### Conteúdo
1. **Enchantment**: Texto de conexão emocional
2. **Diagnóstico**: Box destacado com identificação do problema
3. **Solução**: Como o Gymnamic resolve
4. **CTA Principal**: Botão para checkout (R$ 9,90/mês)
5. **CTAs Secundários**: "Ver como funciona" e WhatsApp

### Footer
- Informações da marca
- Texto de opt-in

### Links Utilizados
- **Checkout**: https://pagamento.gymnamic.com/pt/produto/verao-r-990
- **Saiba Mais**: https://gymnamic.com.br/como-funciona/
- **WhatsApp**: https://wa.me/5542999764056?text=Olá,%20quero%20entender%20melhor%20sobre%20o%20Gymnamic!

---

## 📄 Exemplo Completo de Email (Desfecho RITMO)

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Seu Plano de Treino Científico - Gymnamic</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        
        <!-- Container Principal -->
        <table role="presentation" style="max-width: 600px; width: 100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          
          <!-- Header com Gradiente -->
          <tr>
            <td style="background: linear-gradient(135deg, #FF6B35 0%, #FF8E53 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; line-height: 1.3;">
                João, seu plano está pronto! 🎯
              </h1>
              <p style="margin: 12px 0 0 0; color: #ffffff; font-size: 16px; opacity: 0.95;">
                Treino Científico RITMO
              </p>
            </td>
          </tr>
          
          <!-- Conteúdo -->
          <tr>
            <td style="padding: 40px 30px;">
              
              <!-- Enchantment -->
              <div style="margin-bottom: 24px;">
                <p style="margin: 0 0 16px 0; color: #1a1a1a; font-size: 16px; line-height: 1.6;">
                  João, você já começou a treinar várias vezes. E várias vezes parou.
                </p>
                <p style="margin: 16px 0; color: #1a1a1a; font-size: 16px; line-height: 1.6;">
                  Não é preguiça. Não é falta de vontade. É que motivação não sustenta hábito — e sem hábito, não tem resultado.
                </p>
                <p style="margin: 16px 0; color: #1a1a1a; font-size: 16px; line-height: 1.6;">
                  O problema não é você. É o sistema que você está usando.
                </p>
              </div>
              
              <!-- Diagnóstico -->
              <div style="background-color: #FFF5F0; border-left: 4px solid #FF6B35; padding: 20px; margin: 24px 0; border-radius: 8px;">
                <h2 style="margin: 0 0 12px 0; color: #FF6B35; font-size: 18px; font-weight: 600;">
                  📊 O que identificamos
                </h2>
                <p style="margin: 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  A maioria dos apps de treino te joga um monte de exercícios e espera que você se vire.
                </p>
                <p style="margin: 12px 0 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  Mas quando a rotina aperta, quando a academia está cheia, quando você perde um dia… tudo desmorona.
                </p>
                <p style="margin: 12px 0 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  E aí você volta pra estaca zero. De novo.
                </p>
                <p style="margin: 12px 0 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  O que você precisa não é mais motivação. É um sistema que te ajuda a manter o ritmo, mesmo quando a vida complica.
                </p>
              </div>
              
              <!-- Solução -->
              <div style="margin: 24px 0;">
                <h2 style="margin: 0 0 12px 0; color: #1a1a1a; font-size: 18px; font-weight: 600;">
                  ✨ Como o Gymnamic resolve isso
                </h2>
                <p style="margin: 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  O Gymnamic foi feito pra isso.
                </p>
                <p style="margin: 12px 0 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  Ele não depende de motivação. Ele cria hábito com treinos flexíveis, que se adaptam à sua rotina real.
                </p>
                <p style="margin: 12px 0 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  Academia cheia? Troca o exercício em 2 segundos. Perdeu um dia? O treino se ajusta. Sem culpa, sem desespero.
                </p>
                <p style="margin: 12px 0 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  E tem mais: ele usa periodização científica, então você vê resultado rápido — e resultado é o que te mantém voltando.
                </p>
                <p style="margin: 12px 0 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.6;">
                  O app registra tudo, te mostra sua evolução e te lembra: você está progredindo. Mesmo nos dias difíceis.
                </p>
              </div>
              
              <!-- CTA Principal -->
              <div style="text-align: center; margin: 32px 0;">
                <a href="https://pagamento.gymnamic.com/pt/produto/verao-r-990" style="display: inline-block; background: linear-gradient(135deg, #FF6B35 0%, #FF8E53 100%); color: #ffffff; text-decoration: none; padding: 16px 32px; border-radius: 8px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);">
                  Começar com esse treino
                </a>
                <p style="margin: 16px 0 0 0; color: #666666; font-size: 14px;">
                  ⏰ <strong>Oferta de lançamento:</strong> R$ 9,90/mês no plano anual
                </p>
              </div>
              
              <!-- Divider -->
              <div style="border-top: 1px solid #e5e5e5; margin: 32px 0;"></div>
              
              <!-- CTAs Secundários -->
              <div style="text-align: center;">
                <p style="margin: 0 0 16px 0; color: #4a4a4a; font-size: 15px;">
                  Quer entender melhor como funciona?
                </p>
                <div style="margin-bottom: 12px;">
                  <a href="https://gymnamic.com.br/como-funciona/" style="display: inline-block; color: #FF6B35; text-decoration: none; font-size: 15px; font-weight: 500; padding: 8px 16px; border: 2px solid #FF6B35; border-radius: 6px;">
                    📱 Ver como funciona
                  </a>
                </div>
                <div>
                  <a href="https://wa.me/5542999764056?text=Olá,%20quero%20entender%20melhor%20sobre%20o%20Gymnamic!" style="display: inline-block; color: #25D366; text-decoration: none; font-size: 15px; font-weight: 500; padding: 8px 16px; border: 2px solid #25D366; border-radius: 6px;">
                    💬 Tirar dúvidas no WhatsApp
                  </a>
                </div>
              </div>
              
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 24px 30px; text-align: center; border-top: 1px solid #e5e5e5;">
              <p style="margin: 0 0 8px 0; color: #666666; font-size: 13px;">
                <strong>Gymnamic</strong> - Treino científico que se adapta à sua rotina
              </p>
              <p style="margin: 0; color: #999999; font-size: 12px;">
                Você recebeu este email porque completou nosso diagnóstico de treino.
              </p>
            </td>
          </tr>
          
        </table>
        
      </td>
    </tr>
  </table>
</body>
</html>
```

---

## 🚀 Implementação no Projeto

### Arquivos Criados

1. **`server/email.ts`**: Helper de envio de email com Resend
2. **`server/_core/env.ts`**: Configuração das variáveis de ambiente (RESEND_API_KEY, FROM_EMAIL)
3. **`server/routers.ts`**: Integração automática no fluxo de captura de leads

### Fluxo Completo

```
Lead completa formulário
    ↓
Frontend envia payload para backend (tRPC)
    ↓
Backend salva lead no banco de dados
    ↓
Backend calcula desfecho personalizado (getOutcome)
    ↓
Backend gera HTML do email (generateEmailHTML)
    ↓
Backend envia email via Resend API
    ↓
Lead recebe email personalizado em até 2 segundos
```

### Tratamento de Erros

O sistema **não bloqueia** o fluxo se o email falhar. O lead é sempre salvo no banco, e o erro de email é apenas logado:

```javascript
try {
  await sendWelcomeEmail({ to, name, outcome });
  console.log(`✅ Email enviado para ${email}`);
} catch (error) {
  // Não bloquear o fluxo se o email falhar
  console.error(`⚠️ Erro ao enviar email para ${email}:`, error);
}
```

---

## 📊 Métricas e Monitoramento

### Logs Importantes

- `✅ Email enviado para {email}`: Email enviado com sucesso
- `⚠️ Erro ao enviar email para {email}`: Falha no envio (verificar API key, domínio verificado, limite de emails)

### Dashboard do Resend

Acesse https://resend.com/emails para monitorar:
- Emails enviados
- Taxa de entrega
- Emails abertos (se configurar tracking)
- Erros e bounces

---

## 🧪 Testando a Integração

### 1. Teste Local (Sem API Key)

O código já está implementado. Sem a API key, você verá o erro no console:
```
Error: Missing API key. Pass it to the constructor `new Resend("re_123")`
```

Isso é esperado e **não afeta** o salvamento de leads.

### 2. Teste com API Key de Desenvolvimento

1. Crie conta no Resend (gratuita)
2. Adicione as env vars:
   ```bash
   RESEND_API_KEY=re_xxxxx
   FROM_EMAIL=Gymnamic <onboarding@resend.dev>
   ```
3. Reinicie o servidor
4. Complete o formulário com seu email
5. Verifique sua caixa de entrada

### 3. Teste de Produção

1. Verifique seu domínio no Resend
2. Atualize `FROM_EMAIL` para seu domínio verificado:
   ```bash
   FROM_EMAIL=Gymnamic <contato@gymnamic.com.br>
   ```
3. Monitore taxa de entrega no dashboard

---

## ✅ Checklist de Deploy

- [ ] Criar conta no Resend (https://resend.com)
- [ ] Gerar API key no painel do Resend
- [ ] Verificar domínio de envio (ou usar onboarding@resend.dev para testes)
- [ ] Adicionar `RESEND_API_KEY` nas variáveis de ambiente do servidor
- [ ] Adicionar `FROM_EMAIL` nas variáveis de ambiente do servidor
- [ ] Reiniciar servidor para carregar novas env vars
- [ ] Testar envio de email completando o formulário
- [ ] Verificar logs do servidor para confirmar envio
- [ ] Monitorar dashboard do Resend para métricas de entrega

---

## 📞 Suporte

**Resend**:
- Documentação: https://resend.com/docs
- Suporte: https://resend.com/support

**Gymnamic Form**:
- Código-fonte: `/home/ubuntu/gymnamic-form/`
- Helper de email: `server/email.ts`
- Router de leads: `server/routers.ts`
