# Design Philosophy: Gymnamic Form

## Design Movement
**Brutalismo Digital Suave + Minimalismo Funcional Energético**

## Core Principles
1. **Energia Direcional**: Cada elemento visual guia o usuário para a próxima ação
2. **Profundidade Sutil**: Cards flutuantes com sombras suaves criam hierarquia sem peso
3. **Progressão Visível**: Indicadores visuais claros de avanço no formulário
4. **Resposta Imediata**: Micro-animações confirmam cada interação

## Color Philosophy
- **Primary Gradient**: Laranja vibrante (#FF6B35) → Coral elétrico (#FF8E53)
  - Representa energia, ação, força física, motivação
- **Accent Dark**: Roxo profundo (#6B2D5C)
  - Representa ciência, confiabilidade, método
- **Neutrals**: Cinza escuro (#1A1A1A) para texto, branco puro para fundos de card
- **Success**: Dourado (#FFB84D) para celebração final

## Layout Paradigm
- **Estrutura Assimétrica com Âncora Central**: Hero section com imagem dinâmica à esquerda, formulário em card flutuante à direita
- **Progressão Vertical Guiada**: Cada pergunta aparece em sequência com animação de entrada
- **Whitespace Generoso**: Respiração entre elementos para reduzir fricção cognitiva
- **Mobile-First Responsivo**: Stack vertical em mobile, lado a lado em desktop

## Signature Elements
1. **Progress Ring Animado**: Anel circular que preenche conforme o usuário avança
2. **Micro-copies Flutuantes**: Aparecem com fade-in suave após cada resposta
3. **Gradient Borders**: Bordas com gradiente sutil nos cards ativos

## Interaction Philosophy
- **Transições Suaves**: 300ms ease-out para todas as mudanças de estado
- **Feedback Tátil Visual**: Escala leve (1.02) em hover, pulso sutil em seleção
- **Animações de Entrada**: Slide-up + fade para novas perguntas
- **Celebração Final**: Confetti effect na tela de conversão

## Animation Guidelines
- **Entrada de Perguntas**: translateY(20px) → translateY(0) com opacity 0 → 1
- **Seleção de Opções**: Scale 1 → 1.02 + border glow
- **Progress Indicator**: Stroke-dashoffset animation circular
- **Micro-copy Reveal**: Fade-in + slight slide-up (10px)

## Typography System
- **Display (Headlines)**: Space Grotesk Bold (700) - geométrica, moderna, impactante
- **Body (Perguntas/Opções)**: Inter Regular (400) e Medium (500) - legível, neutra
- **Micro-copies**: Inter Medium (500) - destaque sutil
- **Hierarchy**:
  - H1: 3.5rem (56px) desktop / 2.5rem (40px) mobile
  - H2: 2rem (32px) desktop / 1.75rem (28px) mobile
  - Question: 1.5rem (24px)
  - Options: 1.125rem (18px)
  - Micro-copy: 0.875rem (14px)
