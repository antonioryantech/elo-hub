# ELO — Hub de Proteção: Transição para Produto Final (Limpeza de Código e Produção)

Auditoria aprofundada de resquícios de desenvolvimento, prototipagem e planejamento, acompanhada do plano de ação estruturado para transformar a base de código e a interface do **ELO — Hub de Proteção** em um produto lançado de padrão profissional, mantendo 100% intactos o comportamento, visual, rotas, regras de jogo e persistência.

---

> [!IMPORTANT]
> **MODO PLAN (SOMENTE LEITURA)**: Nenhuma alteração ou exclusão de código foi efetuada nesta rodada. A execução aguarda a aprovação explícita das diretrizes e itens incertos listados abaixo.

---

## ETAPA 1 — AUDITORIA (Inventário Classificado)

Varredura completa e somente-leitura realizada na árvore do projeto (`src/`, `public/`, arquivos de configuração e raiz).

### A) Resquícios Visíveis na Interface

| Arquivo / Localização | Linhas | Elemento / Evidência | Classificação | Confiança |
| :--- | :--- | :--- | :--- | :--- |
| `src/components/hub/SidebarNav.tsx` | 136–141 | `<span className="... font-mono ...">v1.0</span>` no rodapé da sidebar | Rótulo de versão estático | **Alta** (Remover) |
| `src/components/hub/DebugDrawer.tsx` | 1–148 | Gaveta `DebugDrawer` com simulação de estrelas, "Tudo Ouro (9★)" e persistência | Painel de depuração/testes | **Alta** (Remover) |
| `src/App.tsx` | 45–57, 345–358 | Atalho `Ctrl+Shift+D` / `Cmd+Shift+D`, estado `isDebugOpen` e montagem condicional do `DebugDrawer` | Controle de depuração em runtime | **Alta** (Remover) |
| Telas dos jogos (`QuizScreen`, `EntreLinhasScreen`, `TriagemScreen`, `BadgesScreen`, `TrailMap`) | N/A | Inspeção de textos, modais e banners | Não existem selos "beta", "alpha", "demo", "protótipo", "WIP" ou placeholders nos fluxos ativos | **N/A** (Preservar 100%) |

### B) Resquícios no Código

| Arquivo / Localização | Linhas | Elemento / Evidência | Classificação | Confiança |
| :--- | :--- | :--- | :--- | :--- |
| `src/components/games/PlaceholderGameScreen.tsx` | 1–214 | Componente mock da Etapa 1 com botões de "Simular Conclusão da Fase", status "será aprovado na Etapa 2", etc. Não é importado em lugar nenhum | Dead Code / Arquivo protótipo órfão | **Alta** (Remover arquivo) |
| `src/components/ui/ProgressRing.tsx` | 1–68 | Componente de anel de progresso SVG nunca importado por nenhum componente ativo | Dead Code / Arquivo órfão | **Alta** (Remover arquivo) |
| `src/components/ui/SectionBanner.tsx` | 1–65 | Componente antigo de banner de seção com botão "GUIA" nunca importado por nenhum componente ativo | Dead Code / Arquivo órfão | **Alta** (Remover arquivo) |
| `src/components/ui/BottomSheet.tsx` | 1–60 | Modal bottom sheet usado exclusivamente pelo `DebugDrawer.tsx` | Dead Code condicional (se o drawer for removido) | **Alta** (Remover arquivo) |
| `src/state/useProgressStore.ts` | 238–277 | Funções `debugSetStars` e `debugUnlockAllGold` expostas na store | Métodos de depuração | **Alta** (Remover métodos) |
| `src/components/hub/TrailMap.tsx` | 278 | `console.warn('SVG path animation error:', err);` | Log de console | **Alta** (Remover) |
| `src/state/useProgressStore.ts` | 121 | `console.warn('Storage schema mismatch or corrupted data. Resetting to initial state.');` | Log de console | **Alta** (Remover ou silenciar) |
| `src/state/useProgressStore.ts` | 173, 190, 232 | `console.error(...)` para falhas de leitura/escrita no localStorage | Log de erro de storage | **Média** (Decisão do usuário: manter silencioso ou manter apenas em falha crítica) |
| `src/data/quizSessionManager.ts` | 60–63 | `resetQuizSessionQueues()` com comentário `// Reinicia o estado das filas em memória (usado para testes...)` | Dead code de teste | **Alta** (Remover ou integrar) |
| `src/data/triagemSessionManager.ts` | 38–41 | `resetTriagemSessionQueues()` com comentário `// Reinicia o estado das filas em memória (usado para testes...)` | Dead code de teste | **Alta** (Remover ou integrar) |
| Múltiplos arquivos em `src/` (`App.tsx`, `useProgressStore.ts`, `TrailMap.tsx`, `HubTour.tsx`, `rules.ts`) | Várias | Comentários com referências a tickets de especificação: `TOUR-01 a TOUR-08`, `HUB-03`, `PRG-07`, `Q-14`, `Contexto v2.1`, `Critérios provisórios` | Comentários de desenvolvimento | **Alta** (Sanitizar comentários para documentação técnica limpa) |

### C) Resquícios na Estrutura

| Arquivo / Diretório | Elemento / Evidência | Classificação | Confiança |
| :--- | :--- | :--- | :--- |
| `public/assets/aistudio/` | 16 arquivos (15 imagens PNG e 1 arquivo `.zip`) carregados pelo usuário como anexos nas rodadas de chat anteriores. Não são importados em nenhum arquivo de `src/` | Arquivos de rascunho/anexos temporários | **Alta** (Remover pasta órfã) |
| `public/selos/.gitkeep` | Arquivo marcador vazio dentro de `public/selos/` (todos os 13 selos PNG reais estão presentes) | Arquivo de controle de versão desnecessário | **Alta** (Remover) |
| `package.json` | `"name": "react-example"` | Nome genérico de protótipo de template | **Alta** (Ajustar para `"elo-hub-protecao"`) |
| `package.json` | `"motion": "^12.23.24"` | Pacote não importado (animações utilizam CSS nativo e Tailwind `@keyframes`) | Dependência não utilizada | **Alta** (Remover de `package.json`) |
| `package.json` | `"@google/genai": "^2.4.0"` | SDK de IA não utilizado na interface do jogo educativo | Dependência não utilizada | **Incerto** (Confirmar com usuário, ver abaixo) |
| `package.json` | `"express": "^4.21.2"`, `"dotenv": "^17.2.3"`, `"@types/express": "^4.17.21"` | O app é um SPA estático Vite/React sem backend customizado ativo | Dependências de servidor | **Incerto** (Confirmar com usuário, ver abaixo) |
| `Contexto-do-Projeto-Hub-Mini-jogos-v2_2.md` na raiz | Documento de 43 KB contendo o briefing/especificação original das etapas de planejamento | Arquivo de documentação de planejamento | **Incerto** (Confirmar com usuário se deseja manter como doc ou deletar) |

---

## ETAPA 2 — PLANO DE EXECUÇÃO

### 1. Itens para Remoção e Limpeza Imediata (Alta Confiança)
Itens 100% seguros que não afetam a jogabilidade nem a lógica de nenhum jogo:

1. **Remover rótulo `"v1.0"` da Sidebar**:
   - Excluir o bloco do rodapé em `src/components/hub/SidebarNav.tsx`.
2. **Remover controles e componentes de Debug**:
   - Excluir o arquivo `src/components/hub/DebugDrawer.tsx`.
   - Excluir o arquivo `src/components/ui/BottomSheet.tsx` (que só existia para suportar o DebugDrawer).
   - Limpar em `src/App.tsx`: remover importação do `DebugDrawer`, o listener do atalho `Ctrl+Shift+D`, o estado `isDebugOpen`, e os callbacks `debugSetStars` / `debugUnlockAllGold`.
   - Limpar em `src/state/useProgressStore.ts`: remover as funções `debugSetStars` e `debugUnlockAllGold` e suas referências no hook de retorno.
3. **Excluir arquivos órfãos de UI e Protótipo**:
   - Excluir `src/components/games/PlaceholderGameScreen.tsx`.
   - Excluir `src/components/ui/ProgressRing.tsx`.
   - Excluir `src/components/ui/SectionBanner.tsx`.
4. **Limpeza de Logs e Dead Code em Sessões**:
   - Remover `console.warn` em `src/components/hub/TrailMap.tsx` e `src/state/useProgressStore.ts`.
   - Se o usuário reiniciar o progresso via `resetProgress()`, chamar `resetQuizSessionQueues()` e `resetTriagemSessionQueues()` para manter a consistência de jogo novo, limpando os comentários que chamavam isso de "código de teste".
5. **Sanitização de Comentários de Desenvolvimento**:
   - Reescrever comentários que citam códigos de tickets internos (`TOUR-01`, `HUB-03`, `PRG-07`, `Q-14`, `Contexto v2.1`, `Critérios provisórios`) para comentários técnicos limpos explicando diretamente a regra de negócio do jogo.
6. **Remover anexos residuais em `public/assets/aistudio/`**:
   - Excluir a pasta `public/assets/aistudio/` (15 capturas e 1 zip) e o arquivo `public/selos/.gitkeep`.
7. **Limpar dependência não utilizada `motion`**:
   - Remover `"motion": "^12.23.24"` de `package.json` e atualizar o nome do projeto para `"elo-hub-protecao"`.

---

### 2. Itens Incertos (Aguardando Decisão do Usuário)

> [!NOTE]
> Para cada item abaixo, indique como prefere proceder:

1. **Arquivo de Especificação na Raiz (`Contexto-do-Projeto-Hub-Mini-jogos-v2_2.md`)**:
   - *Opção A (Recomendado)*: **Manter** na raiz como documentação de referência e governança pedagógica do produto.
   - *Opção B*: **Excluir** para manter a raiz do repositório estritamente enxuta (contendo apenas configs, `package.json`, `index.html` e `src/`).
2. **Dependências de Servidor e IA em `package.json` (`express`, `dotenv`, `@google/genai`)**:
   - O jogo é executado 100% no cliente (Vite SPA).
   - *Opção A (Recomendado)*: **Manter** em `package.json` para total conformidade com o ambiente base de execução do AI Studio (evitando qualquer inconsistência de build no contêiner).
   - *Opção B*: **Remover** as 3 dependências de `package.json` caso deseje o manifesto npm estritamente enxuto apenas com o que o bundle Vite empacota.
3. **Logs defensivos de falha de persistência (`console.error` em `useProgressStore.ts`)**:
   - *Opção A (Recomendado)*: **Manter** as mensagens de `console.error` estritamente nos blocos `catch` de falha do localStorage (ajuda na depuração se o navegador do usuário estiver sem espaço ou bloquear armazenamento local).
   - *Opção B*: **Silenciar** completamente (remover `console.error` deixando os blocos `catch` silenciosos).

---

### 3. Estrutura de Pastas (Antes vs. Depois Proposta)

A reorganização consolida a estrutura removendo arquivos órfãos sem mover nenhum arquivo em uso, garantindo risco ZERO de caminhos quebrados:

```
ESTRUTURA ATUAL                              ESTRUTURA LIMPA (PRODUÇÃO)
├── src/                                     ├── src/
│   ├── components/                          │   ├── components/
│   │   ├── games/                           │   │   ├── games/
│   │   │   ├── PlaceholderGameScreen.tsx [X]│   │   │   ├── quiz/ (QuizScreen, QuizOption)
│   │   │   ├── quiz/                        │   │   │   ├── entre-linhas/ (Screen, Icons, etc.)
│   │   │   ├── entre-linhas/                │   │   │   └── triagem/ (TriagemScreen)
│   │   │   └── triagem/                     │   │   ├── guide/ (GuideScreen)
│   │   ├── guide/                           │   │   ├── hub/
│   │   ├── hub/                             │   │   │   ├── BadgesScreen.tsx
│   │   │   ├── BadgesScreen.tsx             │   │   │   ├── HubTour.tsx
│   │   │   ├── DebugDrawer.tsx [X]          │   │   │   ├── SidebarNav.tsx (sem v1.0)
│   │   │   ├── HubTour.tsx                  │   │   │   ├── TopBar.tsx
│   │   │   ├── SidebarNav.tsx               │   │   │   └── TrailMap.tsx
│   │   │   ├── TopBar.tsx                   │   │   └── ui/
│   │   │   └── TrailMap.tsx                 │   │       ├── Button3D.tsx
│   │   └── ui/                              │   │       ├── Card3D.tsx
│   │       ├── BottomSheet.tsx [X]          │   │       ├── CelebrationEffect.tsx
│   │       ├── Button3D.tsx                 │   │       ├── EloLogo.tsx
│   │       ├── Card3D.tsx                   │   │       ├── Heart.tsx
│   │       ├── CelebrationEffect.tsx        │   │       ├── StarCounter.tsx
│   │       ├── EloLogo.tsx                  │   │       └── TrailNode.tsx
│   │       ├── Heart.tsx                    │   ├── config/ (rules.ts)
│   │       ├── ProgressRing.tsx [X]         │   ├── data/ (bancos pedagógicos e sessões)
│   │       ├── SectionBanner.tsx [X]        │   ├── state/ (useProgressStore.ts)
│   │       ├── StarCounter.tsx              │   ├── theme/ (tokens.ts)
│   │       └── TrailNode.tsx                │   └── types/ (progress.ts)
│   ├── config/                              ├── public/
│   ├── data/                                │   ├── selos/ (13 medalhões oficiais)
│   ├── state/                               │   └── favicon.svg
│   ├── theme/                               └── [Configurações de Produção]
│   └── types/
├── public/
│   ├── assets/aistudio/ [X] (16 arquivos órfãos)
│   └── selos/ (13 medalhões + .gitkeep [X])
```

---

### 4. Ordem de Execução Passo a Passo da Limpeza

1. **Passo 1 — Exclusão dos arquivos órfãos e de depuração**:
   - Deletar `PlaceholderGameScreen.tsx`, `ProgressRing.tsx`, `SectionBanner.tsx`, `BottomSheet.tsx`, `DebugDrawer.tsx`.
   - Deletar a pasta `public/assets/aistudio/` e `public/selos/.gitkeep`.
2. **Passo 2 — Limpeza em `src/App.tsx` e `src/components/hub/SidebarNav.tsx`**:
   - Remover rótulo `"v1.0"`.
   - Desacoplar estado `isDebugOpen`, hook de atalho `Ctrl+Shift+D` e o elemento `<DebugDrawer />`.
3. **Passo 3 — Limpeza em `src/state/useProgressStore.ts`**:
   - Remover `debugSetStars` e `debugUnlockAllGold`.
   - Limpar `console.warn`.
   - Conectar limpeza de filas das sessões (`resetQuizSessionQueues`, `resetTriagemSessionQueues`) na ação oficial de reinício `resetProgress`.
4. **Passo 4 — Sanitização de comentários e logs restantes**:
   - Remover `console.warn` em `TrailMap.tsx`.
   - Substituir comentários que citavam tickets e sprints por comentários profissionais de documentação.
5. **Passo 5 — Atualização de `package.json`**:
   - Atualizar `name` para `"elo-hub-protecao"`.
   - Remover dependência não utilizada `motion` (e as demais conforme decisão do usuário no item 2).
6. **Passo 6 — Compilação e Verificação Integral**:
   - Executar `tsc --noEmit` para validação de tipos estritos.
   - Executar `compile_applet` (build Vite de produção completo).
   - Validar navegação e funcionamento sem erros no dev server.

---

### 5. Plano de Verificação e Validação

- **Validação Estática**: `npm run lint` (`tsc --noEmit`) para garantir que nenhum import, tipo ou interface ficou quebrado.
- **Validação de Build**: `npm run build` para garantir que o bundle final de produção é gerado perfeitamente sem referências faltantes.
- **Validação Funcional Manual**:
  - Trilha do Hub abre com os 3 nós e conector SVG animado intacto.
  - O Quiz inicia normalmente, valida respostas, corações e estrelas.
  - Entre Linhas abre, avança casos com diálogo, confiança e destaques no caderno.
  - Triagem realiza o sorteio dos cenários, valida destinos e cronômetro.
  - Tela de Selos exibe todos os patamares e medalhões de alta resolução.
  - O Guia de Bolso abre, exibe as 4 abas pedagógicas e permite impressão/download.
  - Nenhum erro ou aviso no console durante a navegação.

---

### 6. Matriz de Riscos e Mitigações

| Risco Identificado | Impacto | Mitigação Proposta |
| :--- | :--- | :--- |
| Remoção acidental de estilos compartilhados ao excluir componentes órfãos | Médio | Inspeção minuciosa confirmou que `ProgressRing`, `SectionBanner` e `PlaceholderGameScreen` são 100% autocontidos em Tailwind e não exportam CSS global. |
| Quebra de tipagem na remoção de `DebugDrawer` e métodos debug do store | Baixo | `tsc --noEmit` garante verificação estrita em tempo de compilação antes de finalizar. |
| Quebra do Tour Inicial (`HubTour`) | Baixo | O modo normal do `HubTour` (primeira visita) é preservado integralmente. Apenas o botão de desenvolvedor "Rever Tour no Debug" será removido junto com o painel de debug. |
| Perda de dados no localStorage do usuário | Crítico | O `storageKey` (`hub_educacional_protecao_mulher_progress_v1`) e o formato do estado permanecem rigorosamente idênticos. Usuários existentes manterão seu progresso. |
