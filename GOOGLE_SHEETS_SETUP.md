# 📊 Integração Google Sheets - Guia Completo

## Passo 1: Criar a Planilha

1. Acesse [Google Sheets](https://sheets.google.com)
2. Crie uma nova planilha
3. Nomeie como **"Gymnamic - Leads"**
4. Na primeira linha (cabeçalhos), adicione as seguintes colunas:

| A | B | C | D | E | F | G | H | I | J | K | L |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Data/Hora** | **Nome** | **Email** | **Frequência de Treino** | **Satisfação com Resultados** | **Obstáculo Principal** | **Problema Atual** | **Usou App Antes** | **Por que Parou** | **Objetivo Principal** | **Prioridade** | **Consciência** | **Atrativos** |

---

## Passo 2: Criar o Google Apps Script

1. Na planilha, clique em **Extensões → Apps Script**
2. Apague o código padrão
3. Cole o código abaixo:

```javascript
function doPost(e) {
  try {
    // Obter a planilha ativa
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Parse dos dados recebidos
    const data = JSON.parse(e.postData.contents);
    
    // Preparar linha de dados
    const row = [
      new Date(), // Data/Hora
      data.name || '',
      data.email || '',
      data.trainingFrequency || '',
      data.satisfaction || '',
      data.mainObstacle || '',
      data.mainProblem || '',
      data.usedAppBefore || '',
      data.whyStoppedApp || '',
      data.mainGoal || '',
      data.topPriority || '',
      data.awareness || '',
      Array.isArray(data.attractions) ? data.attractions.join(', ') : data.attractions || ''
    ];
    
    // Adicionar linha na planilha
    sheet.appendRow(row);
    
    // Retornar sucesso
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'Lead salvo com sucesso!' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Retornar erro
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Clique em **Salvar** (ícone de disquete)
5. Nomeie o projeto como **"Gymnamic Webhook"**

---

## Passo 3: Implantar como Web App

1. Clique em **Implantar → Nova implantação**
2. Clique no ícone de engrenagem ⚙️ ao lado de "Selecionar tipo"
3. Escolha **"Aplicativo da Web"**
4. Configure:
   - **Descrição:** "Webhook Gymnamic Leads"
   - **Executar como:** "Eu (seu email)"
   - **Quem tem acesso:** "Qualquer pessoa"
5. Clique em **Implantar**
6. **Autorize o acesso** quando solicitado:
   - Clique em "Autorizar acesso"
   - Escolha sua conta Google
   - Clique em "Avançado"
   - Clique em "Ir para Gymnamic Webhook (não seguro)"
   - Clique em "Permitir"
7. **COPIE A URL** que aparece (algo como `https://script.google.com/macros/s/ABC123.../exec`)

---

## Passo 4: Configurar no Site

Você receberá uma solicitação para adicionar a URL do webhook como variável de ambiente. Cole a URL copiada no passo anterior.

---

## 📋 Estrutura dos Dados Salvos

Cada lead que completar o formulário será salvo com:

| Campo | Descrição | Exemplo |
|-------|-----------|---------|
| **Data/Hora** | Timestamp automático | 26/12/2024 15:30:45 |
| **Nome** | Primeiro nome do lead | "João" |
| **Email** | Email para contato | "joao@email.com" |
| **Frequência de Treino** | Quantas vezes treina por semana | "Treino 3-4x por semana" |
| **Satisfação com Resultados** | Se está satisfeito com resultados | "Não, estou estagnado" |
| **Obstáculo Principal** | Principal dificuldade na academia | "Academia cheia, perco tempo" |
| **Problema Atual** | Problema com método atual | "Treino sem método claro" |
| **Usou App Antes** | Se já usou app de treino | "Sim, mas parei de usar" |
| **Por que Parou** | Motivo de ter parado | "App genérico, sem personalização" |
| **Objetivo Principal** | Meta de treino | "Ganhar massa muscular" |
| **Prioridade** | O que mais valoriza | "Ver progresso real" |
| **Consciência** | Conhecimento sobre periodização | "Desconfiava" |
| **Atrativos** | Recursos que mais interessam | "Treino baseado em ciência, Acompanhamento de cargas" |

---

## 🔒 Segurança e Privacidade

- ✅ Dados armazenados na sua conta Google (você tem controle total)
- ✅ Webhook público mas sem dados sensíveis expostos
- ✅ HTTPS obrigatório (Google Apps Script)
- ✅ Logs automáticos no Apps Script para auditoria

---

## 🧪 Testando a Integração

Após configurar:

1. Acesse o formulário
2. Preencha com dados de teste
3. Complete até o final
4. Verifique se uma nova linha apareceu na planilha

Se não funcionar, verifique:
- URL do webhook está correta
- Permissões foram concedidas no Apps Script
- Planilha tem os cabeçalhos corretos

---

## 📊 Próximos Passos (Opcional)

### Automatizar Respostas por Email
Use Google Apps Script para enviar email automático de boas-vindas quando um novo lead for adicionado.

### Integrar com CRM
Use Zapier ou Make para enviar dados da planilha para seu CRM (RD Station, HubSpot, etc).

### Dashboard de Conversão
Crie gráficos na própria planilha para visualizar:
- Taxa de conversão por dia
- Objetivos mais comuns
- Obstáculos mais citados
- Atrativos mais selecionados

---

## ❓ Troubleshooting

**Erro: "Script function not found: doPost"**
→ Certifique-se de que o código foi colado corretamente e salvo.

**Erro: "Authorization required"**
→ Refaça o processo de autorização no passo 3.

**Dados não aparecem na planilha**
→ Verifique se a URL do webhook está correta e se a planilha está aberta.

**Erro: "Exception: Service invoked too many times"**
→ Google Sheets tem limite de requisições. Para alto volume, considere usar Google Cloud Functions.
