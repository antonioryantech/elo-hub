# Especificação de Produto e Game Design: Hub Educacional de Proteção à Mulher

**Versão:** v2.2 (substitui a v2.1 de 08 de outubro de 2026)
**Data:** 08 de outubro de 2026
**Finalidade:** Especificação vigente para construir e evoluir o Hub no Google AI Studio (Build Mode). Fonte única de verdade para implementação e expansão.
**Status:** Atualizada por decisão do autor para permitir rever o tour pelo painel de testes/debug somente em builds de desenvolvimento. Preserva as decisões da v2.1, exceto onde esta versão as altera explicitamente.

---

# 0. Instruções para o Build Mode (leia primeiro)

Você é o construtor do Hub descrito neste documento. Siga estas regras em toda a conversa:

1. Leia o documento inteiro antes de gerar qualquer código.
2. Trabalhe **uma etapa por vez**, na ordem da Seção 9. Ao concluir cada etapa: (a) resuma o que foi construído; (b) liste os defaults `[PROVISÓRIO]` que usou; (c) liste o que ficou pendente; (d) **pare** e aguarde o autor escrever "próxima etapa".
3. Itens `[FINAL]` são restrições absolutas. Se uma limitação técnica exigir quebrar um deles, **pare e avise o autor antes de implementar**.
4. Itens `[A CONFIRMAR]` e `[EM ABERTO]`: não decida sozinho. Use o default `[PROVISÓRIO]` indicado, guarde-o em um módulo de configuração central e sinalize o uso ao fim da etapa.
5. Conteúdo (perguntas, roteiros, cenários, Guia): redija rascunhos apenas nas etapas que o pedirem, nunca os trate como validados e peça confirmação explícita do autor antes de seguir.
6. Fatos institucionais: use **somente** a Seção 3. Não invente URLs, telefones, nomes de serviços, fluxos ou aplicativos. Dado ausente vira o marcador visível `[A CONFIRMAR]` no arquivo de conteúdo.
7. Não implemente nada listado em "Fora de escopo" (Seção 4.4).
8. Todo texto da interface em português do Brasil.
9. **Nunca exiba na interface** rótulos de estilo, de decisão ou de briefing (por exemplo "Duolingo Dark", "Identidade Gamificada", "D-02", "[FINAL]").

**Legenda das tags**

| Tag | Significado |
| :---- | :---- |
| `[FINAL]` | Decidido pelo autor. Restrição absoluta. |
| `[A CONFIRMAR]` | Informação essencial ausente ou ambígua. Ver Seção 12. |
| `[PROVISÓRIO]` | Default que você pode implementar enquanto o item não é confirmado. Deve ficar em config. |
| `[EM ABERTO]` | Conteúdo ainda não escrito. |
| `[FATO DOCUMENTADO]` | Fato institucional validado pelo autor. |
| `[REQUER VALIDAÇÃO]` | Texto ou fato que o autor precisa validar antes de uso final. |

---

# 1. Contexto Mínimo

O projeto é uma plataforma web gamificada (Hub) que ensina o público a agir como rede de apoio à mulher vítima de violência, fundamentada nas diretrizes do UEPA por Elas e do SOS Mulher 190. O objetivo é educar, gerar empatia e ensinar o fluxo de encaminhamento correto, sem tom institucional burocrático.

A experiência tem três mini-jogos: **Quiz** (Selo Compreender), **Entre Linhas** (Selo Acolher) e **Triagem** (Selo Encaminhar). A estética aprovada é escura, com componentes tácteis em 3D e cores de acento vibrantes (referência interna: "Duolingo Dark"). O jogador atua como rede de apoio (colega, professor), nunca como a vítima.

Todo o desenvolvimento acontece no Google AI Studio (Build Mode), em duas fases: **(1) lógica e Hub; (2) interface.**

---

# 2. Visão, Propósito e Limites

- **Problema abordado:** desconhecimento sobre como agir, ouvir e encaminhar corretamente casos de violência de gênero ou assédio, e sobre as ferramentas de proteção estaduais e universitárias.
- **Público-alvo:** comunidade acadêmica e público geral interessado em atuar como rede de apoio primária.
- **Objetivo educacional:** capacitar o jogador a reconhecer tipos de violência, realizar escuta ativa sem julgamentos e acionar o canal correto (acolhimento acadêmico ou resgate emergencial policial).
- **Critério de sucesso:** o jogador conclui o Hub compreendendo a diferença entre atendimento emergencial e acolhimento institucional e obtém o "Guia Prático de Bolso" real (regra de liberação na Seção 5.4).
- **O que o projeto NÃO é:** não é um portal institucional de denúncias reais, não é um jogo de sobrevivência traumatizante e não substitui o atendimento oficial.

---

# 3. Contexto Institucional Documentado

- **[FATO DOCUMENTADO] UEPA por Elas:** foca na prevenção, escuta qualificada e acolhimento humano no ambiente acadêmico. Não é um órgão punitivo direto; encaminha para a Ouvidoria para instauração de processos.
- **[FATO DOCUMENTADO] SOS Mulher 190 (SEGUP/PA):** plataforma web de segurança pública, de cadastro sigiloso. Integrada ao 190 e ao CIOP, reduz em 50% o tempo de resposta. Permite o "despacho silencioso", enviando viaturas mesmo quando a vítima não pode falar ao telefone. Não requer download de aplicativo, para evitar rastreio pelo agressor.
- **[A CONFIRMAR] DEAM Virtual:** é um dos três destinos da Triagem, mas não há fatos documentados sobre ele neste documento (Q-03).
- **[REQUER VALIDAÇÃO]** O texto exato dos casos simulados dentro dos jogos deve ser validado pelo autor, para garantir que não infrinja diretrizes sensíveis de comunicação das instituições envolvidas.

---

# 4. Decisão Técnica, Fases e Escopo

## 4.1 Decisão técnica

- **[FINAL] D-09:** todo o desenvolvimento acontece no Google AI Studio (Build Mode), em duas fases sequenciais: **Fase 1 — lógica e Hub**; **Fase 2 — interface**. A Fase 2 só começa depois que o autor aprovar a Fase 1.
- A decisão D-01 (Google Stitch → AI Studio) está **revogada** e não deve influenciar nenhuma escolha de código, fluxo ou dependência. Não importe, simule nem espere código gerado pelo Stitch.

## 4.2 Fronteira entre as fases `[A CONFIRMAR — Q-13]`

**Fase 1 entrega:**
- motor de progresso, desbloqueio sequencial, estrelas, selos e persistência;
- Mapa de Fases e Top Bar funcionais;
- os 3 mini-jogos jogáveis do início ao fim, com conteúdo validado pelo autor;
- painel de Selos e liberação do Guia Prático de Bolso;
- tour inicial de primeira visita integrado ao Mapa de Fases, com apresentação voluntária, persistência no `localStorage` e acesso de revisão restrito ao painel de testes/debug em desenvolvimento, conforme a Seção 5.6;
- interface **funcional e sóbria**: fundo `#111827`, cor de acento de cada jogo via tokens, tipografia legível, botões simples. Sem acabamento visual avançado (sem efeito 3D elaborado, sem animações complexas).

**Fase 2 entrega:**
- sistema de design completo e acabamento visual da Seção 8, aplicado a todas as telas;
- **sem alterar** regras de jogo, conteúdo, persistência ou qualquer lógica da Fase 1, exceto correção de bugs reportados pelo autor.

## 4.3 Requisitos técnicos

- **TEC-01** Aplicação web de página única, executada 100% no cliente, **sem backend**.
- **TEC-02** Nenhuma chamada a APIs ou a modelos de IA em tempo de execução. Todo o conteúdo é estático e embarcado.
- **TEC-03** Use o stack padrão que o Build Mode oferecer para apps web (React com componentes funcionais). Estilização com Tailwind CSS se o ambiente suportar; caso contrário, CSS com variáveis. `[A CONFIRMAR — Q-10]`
- **TEC-04** Dependências externas mínimas. Justifique em uma linha qualquer dependência nova e prefira soluções nativas (risco R-01).
- **TEC-05** **Separe lógica e apresentação**: regras e estado ficam em módulos e hooks sem JSX; componentes de interface apenas exibem o estado. É isso que permite a Fase 2 sem tocar na lógica.
- **TEC-06** Estrutura modular obrigatória (nomes livres): `config` (todas as constantes de regra), `content` (dados estáticos de perguntas, casos, cenários e Guia), `state` (progresso e persistência), `games/<jogo>` (lógica de cada mini-jogo), `ui` (componentes de apresentação).
- **TEC-07** Nenhum número de regra (vidas, tempo, limiares de estrela) fica solto no código. Todos vêm de `config`.
- **TEC-08** Persistência local: ver Seção 5.5.

## 4.4 Fora de escopo (não implementar)

Backend; contas, login ou cadastro; chamadas de rede ou de IA em tempo de execução; pontuação numérica acumulada (rejeitada, Apêndice A); cards "Mito vs Fato" (substituídos, Apêndice A); interface clara/branca; telemetria ou analytics; qualquer funcionalidade não descrita neste documento.

---

# 5. Arquitetura do Hub

## 5.1 Estrutura `[FINAL]`

Plataforma unificada com um Hub (tela inicial = Mapa de Fases), um tour inicial de primeira visita e 3 mini-jogos.

## 5.2 Mapa de Fases `[FINAL]` (D-04)

- **HUB-01** A tela inicial é o Mapa de Fases: uma **trilha vertical serpenteante** com exatamente 3 nós, nesta ordem de cima para baixo: Quiz (verde, Selo "Compreender"), Entre Linhas (roxo, Selo "Acolher"), Triagem (azul, Selo "Encaminhar").
- **HUB-02** A ordem Quiz → Entre Linhas → Triagem é a sequência pedagógica de desbloqueio. Destaque visualmente o próximo mini-jogo disponível.
- **HUB-03** **Desbloqueio progressivo:** no primeiro acesso, somente o Quiz está disponível. Concluir o Quiz libera Entre Linhas; concluir Entre Linhas libera Triagem; concluir Triagem libera o Guia Prático de Bolso. A liberação não exige desempenho perfeito: aplica-se a regra de conclusão da PRG-02.
- **HUB-04** Cada nó mostra o nome do jogo, o selo e suas 0 a 3 estrelas. Um jogo ainda bloqueado comunica esse estado e, em linguagem breve, o que falta para liberá-lo; o bloqueio não depende apenas de cor e o nó não inicia o jogo.
- **HUB-05** Tocar em um jogo disponível abre o mini-jogo correspondente. Jogos já liberados permanecem disponíveis enquanto a trilha não estiver completa `[PROVISÓRIO — Q-14]`. Depois de concluir os três mini-jogos, o jogador pode abrir e repetir qualquer um em qualquer ordem para melhorar o resultado.

## 5.3 Top Bar `[FINAL]`

- **HUB-06** Barra fixa e minimalista com: botão de retorno, contador global de estrelas (formato "X/9") e ícone de acesso rápido ao painel de Selos / Guia Prático de Bolso.
- No Mapa não há tela anterior. Padrão `[PROVISÓRIO]`: o botão de retorno não aparece no Mapa e aparece nos mini-jogos e no painel de Selos (Q-09).
- Padrão `[PROVISÓRIO]`: sair de um mini-jogo no meio de uma rodada descarta a rodada em andamento e preserva o progresso já salvo do Hub (Q-09).

## 5.4 Progressão, estrelas e selos `[FINAL]` (D-05, D-06, D-07)

- **PRG-01** Cada mini-jogo concede de 0 a 3 estrelas. O contador global é a soma das estrelas dos 3 jogos (0 a 9).
- **PRG-02** **Progressão flexível:** concluir cada jogo, mesmo com erros, concede pelo menos 1 estrela e libera o próximo passo da sequência Quiz → Entre Linhas → Triagem. Desempenho impecável concede 3 estrelas (Ouro); 2 estrelas correspondem a um desempenho intermediário (Prata). Depois da conclusão dos três jogos, todos podem ser repetidos em qualquer ordem para melhorar o resultado. O avanço não exige três estrelas.
- **PRG-03** Critérios por jogo `[PROVISÓRIO — Q-05]`: 1★ = concluir; 3★ = concluir sem nenhuma resposta inadequada; 2★ = concluir com até 25% de respostas inadequadas (limiar em `config`). "Resposta inadequada" é resposta errada no Quiz e na Triagem e opção julgadora no Entre Linhas. O jogador mantém o **melhor** resultado de cada jogo.
- **PRG-04** Existem **4 selos**: Compreender (Quiz), Acolher (Entre Linhas), Encaminhar (Triagem) e **Agente de Apoio** (global). Cada selo tem 3 patamares: Bronze, Prata e Ouro.
- **PRG-05** Patamar dos selos dos jogos `[PROVISÓRIO — Q-05]`: 1★ = Bronze, 2★ = Prata, 3★ = Ouro.
- **PRG-06** Patamar do selo Agente de Apoio `[PROVISÓRIO — Q-07]`: é o menor patamar entre os três selos dos jogos (sem selo se algum jogo tiver 0★).
- **PRG-07** O **Guia Prático de Bolso** é liberado após a conclusão da Triagem. A liberação depende da conclusão do percurso, não da conquista de três estrelas.
- **PRG-08** O painel de Selos / Guia mostra os 4 selos com patamar atual, o progresso até o próximo patamar e o estado do Guia (bloqueado ou liberado), explicando em uma frase o que falta para liberar.

## 5.5 Persistência `[FINAL]` (D-08)

- **PER-01** O progresso é salvo no navegador via `localStorage`, em uma única chave, com campo `schemaVersion`.
- **PER-02** Salve apenas progresso e a preferência mínima necessária ao tour: estrelas por jogo, status de conclusão por jogo (e por nível no Quiz e por caso no Entre Linhas), selos e `hasSeenHubTour`. Não salve dados pessoais nem conteúdo digitado ou escolhido em casos.
- **PER-02a** Mantenha progresso, estados de desbloqueio necessários e `hasSeenHubTour` na mesma chave versionada existente; não crie uma segunda chave de `localStorage` para o tour. Sempre que possível, derive os desbloqueios dos estados de conclusão para evitar divergência entre flags.
- **PER-02b** Ao migrar dados de versões anteriores, preserve estrelas e conclusões salvas e evite bloquear jogos que a pessoa já havia acessado. Para um registro legado existente sem `hasSeenHubTour`, o default provisório é marcá-lo como visto; para um estado novo, iniciar com `false`. Confirme a compatibilidade após inspecionar o schema atual `[A CONFIRMAR — Q-15]`.
- **PER-03** Se os dados estiverem ausentes, inicie estado novo. Se estiverem corrompidos, não quebre o app e informe o fallback definido. Para versões anteriores incompatíveis, tente uma migração segura antes de reiniciar; só descarte dados se não houver recuperação viável e isso for comunicado ao autor.
- **PER-04** Persista o estado de conclusão necessário para derivar os desbloqueios. Registre fases iniciadas somente se o schema atual já usar esse dado e ele for necessário à migração; não o use para contornar a sequência de desbloqueio `[A CONFIRMAR — Q-09]`.

## 5.6 Tour inicial de primeira visita `[FINAL]`

- **TOUR-01** O tour aparece somente no primeiro acesso de um estado novo ao Hub, quando `hasSeenHubTour` é falso. Aparece sobre o Mapa de Fases, sem impedir a saída imediata nem bloquear toda a tela.
- **TOUR-02** O tour tem exatamente 3 passos curtos, com linguagem acolhedora, adulta e não burocrática: (1) a sequência Quiz → Entre Linhas → Triagem e o desbloqueio gradual; (2) estrelas e selos como indicadores de progresso e aprofundamento, sem competição; (3) o Guia de Bolso, liberado após concluir os três jogos.
- **TOUR-03** Ações visíveis desde o primeiro passo: “Pular apresentação” e navegação Anterior/Próximo; no último passo, CTA “Começar a trilha”. Pular, concluir ou fechar o tour registra `hasSeenHubTour = true`, para não reaparecer automaticamente.
- **TOUR-04** “Começar a trilha” fecha o tour e direciona o foco visível ao Quiz disponível; não inicia o jogo automaticamente.
- **TOUR-05** Não prometa conteúdo específico do Guia que ainda não tenha sido validado. Não use a expressão “ambiente seguro” como promessa absoluta. Erros fazem parte da aprendizagem e não impedem a progressão quando o jogo é concluído.
- **TOUR-06** O tour deve funcionar em desktop e mobile, respeitar teclado, foco visível e `prefers-reduced-motion`, sem overlay que esconda ações de saída. No mobile, use apresentação compacta que não exija rolagem para alcançar os controles.
- **TOUR-07** O painel de testes/debug existente deve oferecer uma ação “Rever tour” somente em builds de desenvolvimento. A ação não deve aparecer nem ser acionável em produção; use a proteção de build existente no projeto, sem depender apenas de CSS, URL secreta ou de um botão oculto.
- **TOUR-08** Abrir o tour pelo painel de testes/debug deve usar um modo de prévia temporário. Fechar ou concluir essa prévia não pode alterar `hasSeenHubTour`, estrelas, conclusões, selos ou qualquer outro dado persistido. Se ainda não houver painel de testes/debug, use a estrutura de testes de desenvolvimento já existente no projeto; não crie atalho na navegação pública.

---

# 6. Especificação por Mini-jogo

## 6.1 Mini-jogo 1: Quiz (Selo "Compreender")

- **[FINAL] Propósito pedagógico:** letramento conceitual básico sobre os 5 tipos de violência (Lei Maria da Penha) e sobre os direitos e canais de proteção.
- **[FINAL] Estrutura:** 3 níveis de proficiência: 1. Reconhecer, 2. Conhecer, 3. Mapear. Mínimo de 5 perguntas por nível (15 no total). Múltipla escolha.
  - Alinhamento temático dos níveis `[PROVISÓRIO — Q-01]`: Reconhecer = tipos de violência; Conhecer = direitos e Lei Maria da Penha; Mapear = canais de proteção.
- **[FINAL] Mecânica principal:** sistema de **vidas** representadas por corações. Quantidade `[PROVISÓRIO]`: 3 vidas por nível (Q-06).
- **[FINAL] Feedback in-line:** ao responder, o próprio cartão clicado expande com uma nota explicativa curta, indicando se a resposta está certa ou errada. **Sem modais.**
- **[FINAL] Consequência de falha:** ao zerar as vidas, aciona-se a **Revisão por Pistas**: o jogo ensina o conceito violado (a regra teórica, sem entregar o gabarito direto), restaura as vidas e reinicia o nível atual com as alternativas embaralhadas. `[PROVISÓRIO]` o reinício é do nível atual (Q-06).
- **[FINAL] O que NÃO deve ser:** um teste punitivo com "Game Over" seco. Nunca exiba a expressão "Game Over".
- **Requisitos**
  - **QZ-01** 3 níveis com no mínimo 5 perguntas cada.
  - **QZ-02** O feedback é sempre in-line, nunca em modal.
  - **QZ-03** A Revisão por Pistas mostra o conceito violado sem revelar diretamente qual alternativa era a correta.
  - **QZ-04** As alternativas são embaralhadas a cada reinício.
- **Esquema de conteúdo (`content/quiz`):** `id`, `nivel`, `enunciado`, `alternativas[]` (padrão `[PROVISÓRIO]`: 4), `correta`, `notaExplicativa` (curta), `conceito` (a regra teórica usada na Revisão por Pistas).
- **[EM ABERTO] Pendências:** texto das 15 perguntas e alternativas (Q-01).
- **Prontidão:** parcialmente pronto (mecânicas definidas, conteúdo pendente).

## 6.2 Mini-jogo 2: Entre Linhas (Selo "Acolher")

- **[FINAL] Propósito pedagógico:** treinar empatia, não culpabilização da vítima e identificação de sinais de risco ocultos no discurso.
- **[FINAL] Estrutura:** simulador de conversação com 2 casos confirmados:
  - **Caso 1:** assédio no campus (encaminhamento ao UEPA por Elas).
  - **Caso 2:** situação doméstica (orientação segura sobre a plataforma web do SOS Mulher 190 e o despacho silencioso).
- **[FINAL] Mecânica principal:**
  - **Medidor de Confiança:** varia conforme as opções de diálogo escolhidas (empáticas elevam, julgadoras reduzem).
  - **Caderno de Escuta:** o jogador clica em trechos pontilhados ou implícitos da fala da vítima para registrar sinais de vulnerabilidade.
- **[FINAL] O que NÃO deve ser:** um interrogatório frio ou uma cena de exposição de violência gráfica.
- **[FINAL] Guardrails:** o jogador é sempre um **terceiro** (rede de apoio). As opções erradas não podem incentivar atitudes que coloquem a vítima em risco físico.
- **Requisitos**
  - **EL-01** Os 2 casos são jogáveis do início ao fim.
  - **EL-02** Cada turno tem a fala da vítima e opções de resposta classificadas como empáticas ou julgadoras.
  - **EL-03** O Medidor de Confiança é atualizado a cada escolha, e as regras numéricas ficam em `config` (Q-02).
  - **EL-04** Os trechos implícitos são clicáveis, e cada clique é registrado no Caderno de Escuta.
  - **EL-05** Nenhuma opção ou texto sugere culpa da vítima, e nenhuma cena descreve violência de forma gráfica.
  - **EL-06** O Caso 2 não menciona aplicativo móvel do SOS Mulher (a Seção 3 diz que não há).
- **Esquema de conteúdo (`content/entreLinhas`):** por caso, `turnos[]` com `falaVitima`, `trechosImplicitos[]`, `opcoes[]` (`texto`, `tipo`: empática | julgadora, `efeitoMedidor`).
- **[EM ABERTO] Pendências:** árvores de diálogo e opções de cada turno (Q-02). Efeito do Caderno de Escuta no resultado e critérios de conclusão `[A CONFIRMAR — Q-05]`.
- **Prontidão:** parcialmente pronto (regras definidas, roteiros pendentes).

## 6.3 Mini-jogo 3: Triagem (Selo "Encaminhar")

- **[FINAL] Propósito pedagógico:** condicionar a agilidade na escolha do canal institucional adequado em situações de crise.
- **[FINAL] Estrutura e mecânica:** o jogador lê um relato curto (cartão de cenário) e o arrasta ou desliza (swipe) para uma de 3 caixas de destino: **UEPA por Elas**, **DEAM Virtual** ou **SOS Mulher 190**.
- **[FINAL] Dinâmica de tensão:** temporizador regressivo curto por caso, para simular a urgência real. Duração `[PROVISÓRIO]`: 15 segundos (Q-06).
- **[FINAL] O que NÃO deve ser:** uma leitura densa e acadêmica. Descrições rápidas e diretas.
- **Requisitos**
  - **TR-01** De 8 a 10 cenários, cada um com um único destino correto.
  - **TR-02** As 3 caixas ficam sempre visíveis. O arrasto ou swipe é a interação principal, com **equivalente por toque ou clique direto na caixa** (acessibilidade).
  - **TR-03** Cada caso tem temporizador regressivo visível.
  - **TR-04** `[PROVISÓRIO — Q-06]` Resposta errada ou tempo esgotado conta como resposta inadequada, mostra em uma ou duas linhas curtas qual era o destino correto e segue para o próximo cenário, sem "Game Over".
- **Esquema de conteúdo (`content/triagem`):** `id`, `relato` (curto), `destinoCorreto`, `justificativaCurta`.
- **[EM ABERTO] Pendências:** textos dos cenários e destinos corretos (Q-03). Não redija cenários cujo destino correto seja a DEAM Virtual sem fatos documentados.
- **Prontidão:** parcialmente pronto (mecânicas definidas, conteúdo pendente).

## 6.4 Guia Prático de Bolso (recompensa)

- **[FINAL] D-07:** recurso utilitário real fora do jogo, com links oficiais e telefones de emergência, liberado conforme PRG-07.
- **GUIA-01** Antes da liberação, o painel mostra o estado bloqueado e o que falta (PRG-08).
- **GUIA-02** Depois da liberação, o Guia mostra e permite **baixar** o conteúdo. Formato do arquivo baixado `[A CONFIRMAR — Q-04]`.
- **GUIA-03** O conteúdo (canais, links, telefones) vem exclusivamente das fontes do autor. Dado ausente fica como `[A CONFIRMAR]`.
- **[EM ABERTO]** Texto do Guia (Q-04).

---

# 7. Invariantes do Projeto (Regras Inegociáveis)

1. **[FINAL] Zero culpabilização:** nenhuma mecânica ou texto pode sugerir que a vítima é culpada pela violência sofrida.
2. **[FINAL] Jogador como apoio:** o jogador assume o papel social de ouvinte e orientador (Agente de Apoio), nunca o da vítima.
3. **[FINAL] Design visual escuro:** o fundo é grafite/chumbo escuro `#111827`, no padrão "Duolingo Dark". É proibido reverter para interfaces brancas ou institucionais burocráticas.
4. **[FINAL] Regra 60-30-10:** cerca de 60% da tela em neutros escuros de fundo, 30% em superfícies secundárias e **no máximo 10% na cor de acento do jogo** (Verde no Quiz, Roxo no Entre Linhas, Azul na Triagem).
5. **[FINAL] Fidelidade operacional:** qualquer menção ao SOS Mulher 190 ou ao UEPA por Elas deve espelhar os fluxos da Seção 3. Exemplo: não inventar aplicativo móvel para o SOS Mulher, pois o cadastro é via web, por sigilo.

---

# 8. Identidade Visual (aplicação plena na Fase 2)

Valores marcados como "referência" são ajustáveis. Apenas `#111827` é `[FINAL]`.

- **Fundo:** `#111827` `[FINAL]`. Superfícies secundárias (cartões, barras): um cinza-azulado levemente mais claro que o fundo, com borda fina (referência: `#1F2937`).
- **Acentos (referência):** Quiz verde `#10B981`; Entre Linhas roxo `#9333EA`; Triagem azul `#2563EB`. Neon e brilho apenas nos botões e destaques.
- **Botões tácteis:** face lisa com uma borda inferior sólida, da mesma matiz e mais escura, simulando profundidade. Mesma construção, raios de borda e direção de luz em todos os botões, pílulas e nós.
- **Nós do mapa:** círculos perfeitos de mesma espessura de borda inferior, com ícone próprio de cada jogo no mesmo estilo de traço. Rótulos abaixo de cada nó, sem sobrepor a trilha.
- **Estrelas, corações e Medidor de Confiança:** mesmo estilo visual, estados vazio e cheio claramente distintos.
- **Tipografia:** sans-serif arredondada em negrito, com fallback de sistema. Prefira fonte já disponível ou embutida, sem depender de rede em tempo de execução.
- **Estados** de todo componente interativo: padrão, foco visível, pressionado, desabilitado/bloqueado, sucesso e erro.
- **Tom visual:** institucional, humano e minimalista. Sem cara de template genérico.
- **Proibido:** logotipo, mascote ou texto de marcas de terceiros; qualquer rótulo de estilo ou briefing visível ao usuário.

**Qualidade de layout (Fase 2)**
- Uma única arquitetura responsiva, com a mesma navegação em qualquer largura. Não misture padrões de mobile e desktop na mesma tela. Prioridade de design: mobile em retrato, com adaptação funcional para desktop `[PROVISÓRIO — Q-11]`.
- O conteúdo nunca aparece cortado. O Mapa ocupa a altura útil da tela sem grandes áreas vazias.
- Contraste de texto de no mínimo 4,5:1, alvos de toque de no mínimo 44 px e foco de teclado visível.
- Guia Prático de Bolso sem aparência genérica: ícones próprios para cada canal (sem placeholders), hierarquia clara, regra de desbloqueio visível e telefones e links acionáveis (`tel:` e link externo).

---

# 9. Plano de Construção

Execute uma etapa por vez e siga a regra 2 da Seção 0.

## Fase 1 — Lógica e Hub

| Etapa | Entrega | Pausa para o autor |
| :---- | :---- | :---- |
| 1.0 | Estrutura de módulos (TEC-06), tokens de cor, `config` com os defaults `[PROVISÓRIO]` e roteamento interno entre telas. | Aprovar estrutura |
| 1.1 | Motor de progresso: estrelas, desbloqueio sequencial, selos, patamares, liberação do Guia (PRG-01 a PRG-08) e persistência (PER-01 a PER-04), incluindo migração sem perda de dados. | Aprovar regras |
| 1.2 | Hub funcional: Mapa de Fases, tour de primeira visita, Top Bar e painel de Selos/Guia (HUB-01 a HUB-06, TOUR-01 a TOUR-08, PRG-08), com revisão do tour restrita ao painel de testes/debug em desenvolvimento. | Aprovar Hub |
| 1.3 | **Quiz:** (a) rascunho das 15 perguntas (Q-01); **pare para validação**; (b) motor do Quiz (QZ-01 a QZ-04). | Validar conteúdo; aprovar jogo |
| 1.4 | **Entre Linhas:** (a) rascunho dos roteiros e métricas dos 2 casos (Q-02), mantendo o vocabulário do Quiz; **pare para validação**; (b) motor (EL-01 a EL-06). | Validar roteiros; aprovar jogo |
| 1.5 | **Triagem:** (a) rascunho dos cenários (Q-03); **pare para validação**; (b) motor (TR-01 a TR-04). | Validar cenários; aprovar jogo |
| 1.6 | **Guia Prático de Bolso:** conteúdo e download, com o texto e o formato fornecidos pelo autor (Q-04). | Aprovar Guia |
| 1.7 | Verificação final da Fase 1 contra a Seção 10 (A). Relatório de conformidade e lista de pendências. | **Aprovar Fase 1** |

Regras de redação de conteúdo (etapas 1.3 a 1.6): tom educacional, humano e direto; zero culpabilização; sem violência gráfica; fatos apenas da Seção 3; os 5 tipos de violência estão no Glossário; marque tudo como rascunho até o autor validar.

## Fase 2 — Interface (somente após a aprovação da Fase 1)

| Etapa | Entrega |
| :---- | :---- |
| 2.1 | Sistema de design (Seção 8): tokens, tipografia e componentes base (botão táctil, cartão, pílula, estrela, coração, medidor, caixa de destino). |
| 2.2 | Mapa de Fases e Top Bar com o acabamento final. |
| 2.3 | Telas do Quiz. |
| 2.4 | Telas do Entre Linhas. |
| 2.5 | Telas da Triagem. |
| 2.6 | Painel de Selos e Guia Prático de Bolso. |
| 2.7 | Polimento transversal (estados, microinterações discretas, responsividade, acessibilidade) e verificação final contra a Seção 10 (B). |

Regra da Fase 2: altere apenas a camada de apresentação. Qualquer mudança de lógica, regra ou conteúdo exige autorização expressa do autor.

---

# 10. Critérios de Aceite

## (A) Fase 1

- **AC-01** O app abre no Mapa, com 3 nós na ordem Quiz, Entre Linhas e Triagem, nas cores correspondentes.
- **AC-02** Em um estado novo, Quiz começa liberado; concluir Quiz libera Entre Linhas; concluir Entre Linhas libera Triagem; concluir Triagem libera o Guia. Um erro ou resultado abaixo de três estrelas não bloqueia a próxima etapa após a conclusão do jogo. Depois de concluir os três jogos, todos podem ser repetidos em qualquer ordem.
- **AC-03** O contador global é igual à soma das estrelas dos 3 jogos.
- **AC-04** Ao recarregar a página, estrelas, conclusões, selos e estado do tour permanecem; desbloqueios continuam coerentes com as conclusões. Dados corrompidos no `localStorage` não quebram o app.
- **AC-05** Quiz: 3 níveis com 5 ou mais perguntas; feedback in-line sem modal; zerar as vidas aciona a Revisão por Pistas, que não entrega o gabarito direto, restaura as vidas e reinicia o nível com alternativas embaralhadas; a expressão "Game Over" não aparece.
- **AC-06** Entre Linhas: 2 casos jogáveis; o medidor reage às escolhas; trechos implícitos clicáveis alimentam o Caderno de Escuta; nenhuma opção induz risco à vítima; nenhuma violência gráfica; o jogador é sempre um terceiro.
- **AC-07** Triagem: 8 a 10 cenários; 3 caixas; interação por arrasto/swipe e por toque; temporizador por caso; feedback curto.
- **AC-08** Painel de Selos: 4 selos com patamar; Guia bloqueado até a conclusão da Triagem e liberado em seguida, conforme PRG-07.
- **AC-09** Todo texto institucional é compatível com a Seção 3, sem URL, telefone ou aplicativo inventado.
- **AC-10** Sem backend e sem chamadas de rede ou de IA em tempo de execução.
- **AC-11** Lógica separada da apresentação; constantes de regra apenas em `config`.
- **AC-12** Fundo `#111827` em todas as telas e cor de acento correta em cada jogo.
- **AC-13** Nenhum rótulo de estilo, decisão ou briefing visível na interface.
- **AC-14** Nada implementado fora do escopo (Seção 4.4).
- **AC-15** O tour aparece somente na primeira visita com estado novo, pode ser pulado ou concluído, e não reaparece após a decisão; o estado é salvo na chave versionada existente.
- **AC-16** O tour explica corretamente a progressão sequencial e a liberação do Guia após Triagem, sem alegar que todos os jogos estão abertos desde o início.
- **AC-17** A migração do progresso legado não apaga estrelas ou conclusões nem causa bloqueio surpresa de conteúdo já acessado.
- **AC-18** Em build de desenvolvimento, o painel de testes/debug permite rever o tour sem alterar `hasSeenHubTour` nem o progresso salvo. Em build de produção, essa ação não está presente nem pode ser acionada.

## (B) Fase 2

- **AC-P1** Todos os critérios de (A) continuam válidos (sem regressão de lógica ou conteúdo).
- **AC-P2** Botões, pílulas e nós seguem a mesma construção táctil, com raios, sombras e direção de luz consistentes.
- **AC-P3** Um único layout responsivo; nenhum conteúdo cortado; rótulos sem sobrepor a trilha.
- **AC-P4** Contraste, alvos de toque e foco conforme a Seção 8.
- **AC-P5** Guia Prático de Bolso com ícones próprios, hierarquia clara, regra de desbloqueio visível e ações `tel:`/link.
- **AC-P6** Nenhum logotipo, mascote ou texto de marca de terceiros.

## (C) Checklist de consistência (antes de criar ou modificar código)

- [ ] A tela usa o fundo `#111827` e respeita a cor de acento do mini-jogo?
- [ ] O erro é punido de forma construtiva (Revisão por Pistas), sem "Game Over" seco?
- [ ] As informações institucionais são idênticas às da Seção 3?
- [ ] O jogador continua na posição de rede de apoio?
- [ ] A progressão segue a sequência de desbloqueio e o replay respeita a trilha completa?
- [ ] O código roda no cliente com `localStorage`, sem backend e sem chamadas de rede em tempo de execução?
- [ ] Algum item `[FINAL]` está sendo contrariado? Se sim, pare e avise o autor.

---

# 11. Registro de Decisões Vigentes

| ID | Decisão | Maturidade | Justificativa essencial | Dependências |
| :---- | :---- | :---- | :---- | :---- |
| **D-01** | ~~Stack técnica: Google Stitch (React/Tailwind) → Google AI Studio~~ | **REVOGADA** em 02/10/2026 | Os resultados do Stitch não atenderam e havia o prazo de entrega. Substituída pela D-09. | — |
| **D-02** | Identidade visual "Duolingo Dark" | FINAL | Afasta o tom burocrático e engaja pelo visual nativo de games mobile, reduzindo a carga cognitiva. | UI geral |
| **D-03** | Matriz de cores por jogo (Verde, Roxo, Azul) | FINAL | Facilita a orientação cognitiva entre as fases, respeitando o tema escuro base. | D-02 |
| **D-04** | Trilha vertical de fases (Mapa) | FINAL | Cria sensação de jornada e avanço visual em vez de painéis estáticos. | UI geral |
| **D-05** | Progressão flexível (1 a 3 estrelas) | FINAL | Garante a todos o acesso ao final educativo (1 estrela) e premia a repetição e a maestria (3 estrelas). | Mecânicas dos 3 jogos |
| **D-06** | Sistema de 4 selos (Compreender, Acolher, Encaminhar, Agente de Apoio) com 3 patamares (Bronze, Prata, Ouro) | FINAL | Materializa o aprendizado em papel social. Regras de patamar em PRG-05 e PRG-06 `[A CONFIRMAR]`. | D-05 |
| **D-07** | Recompensa: Guia Prático de Bolso digital, com links oficiais e telefones de emergência, liberado após concluir Triagem | FINAL | Entrega um recurso utilitário real fora do jogo ao concluir a sequência pedagógica. | D-05, D-06, D-10 |
| **D-08** | Persistência local (`localStorage`) | FINAL | Baixa complexidade técnica com alta retenção; evita a frustração de recomeçar. | D-09 |
| **D-09** | Todo o desenvolvimento no Google AI Studio (Build Mode), em duas fases: (1) lógica e Hub; (2) interface | FINAL | Elimina a dependência do Stitch, prioriza a lógica e respeita o prazo. | — |
| **D-10** | Desbloqueio progressivo Quiz → Entre Linhas → Triagem → Guia de Bolso; depois de concluir os três jogos, replay livre em qualquer ordem | FINAL | Dá ritmo de avanço sem condicionar a progressão a resultados perfeitos; replay permite buscar maestria. | HUB-03 a HUB-05, PRG-02 e PRG-07 |
| **D-11** | Tour de primeira visita, curto, opcional, pulável e exibido automaticamente uma única vez | FINAL | Apresenta a sequência de aprendizagem e a navegação sem interromper a autonomia. | TOUR-01 a TOUR-08, PER-02 |
| **D-12** | Revisão manual do tour disponível apenas no painel de testes/debug em builds de desenvolvimento, sem efeitos sobre o progresso persistido | FINAL | Permite revisar e fiscalizar o tour durante a construção sem expor um controle de desenvolvimento no produto público. | TOUR-07, TOUR-08 |

---

# 12. Questões em Aberto e Itens a Confirmar

Enquanto não forem confirmados, implemente o default `[PROVISÓRIO]` em `config` e sinalize o uso.

| ID | Questão | Default provisório | Bloqueia |
| :---- | :---- | :---- | :---- |
| **Q-01** | Conteúdo do Quiz: 15 perguntas, número de alternativas e tema de cada nível. O autor delegou a redação à IA. | Rascunho baseado apenas na Seção 3 e nos 5 tipos de violência do Glossário; 4 alternativas; níveis Reconhecer = tipos, Conhecer = direitos/Lei, Mapear = canais. Autor valida. | Etapa 1.3 |
| **Q-02** | Roteiros do Entre Linhas: diálogos, opções e métricas numéricas do Medidor de Confiança. | Rascunho após o Q-01, para manter o vocabulário. Autor valida. | Etapa 1.4 |
| **Q-03** | Cenários da Triagem (8 a 10) e destinos corretos. Não há fatos documentados da DEAM Virtual. | Rascunho apenas com cenários cujo destino é sustentado pela Seção 3. O autor fornece os fatos da DEAM Virtual. | Etapa 1.5 |
| **Q-04** | Texto do Guia: conteúdo, links e telefones oficiais, formato do download. As fontes citadas na v1.0 (seção 14 da fonte do SOS Mulher; seção 3 da fonte do UEPA por Elas) não estão neste documento. | Sem default. O autor fornece o texto e o formato. Use `[A CONFIRMAR]` onde faltar dado. | Etapa 1.6 |
| **Q-05** | Critérios de 1, 2 e 3 estrelas por jogo; relação entre os 3 níveis do Quiz e as estrelas; se o Caderno de Escuta influencia o resultado; se o melhor resultado é mantido. | PRG-03: 1★ concluir; 2★ até 25% de respostas inadequadas; 3★ zero; mantém o melhor resultado. | Etapa 1.1 |
| **Q-06** | Parâmetros de mecânica: vidas, escopo do reinício, duração do temporizador, tratamento de erro e timeout na Triagem, e se "Alerta" (Triagem) implica cor adicional. | 3 vidas por nível; reinicia o nível atual; 15 s; erro e timeout contam como inadequados com explicação curta; sem cor adicional. | Etapas 1.3, 1.5 |
| **Q-07** | Regra de cálculo do patamar do selo Agente de Apoio. A liberação do Guia foi decidida na PRG-07. | Patamar = menor entre os 3 jogos. | Etapa 1.1 |
| **Q-08** | Informação de emergência (por exemplo, o 190) fica acessível antes de liberar o Guia? | Seguir a D-07: o conteúdo do Guia só aparece após concluir Triagem. Não criar outro canal ou material sem conteúdo validado pelo autor. | Etapa 1.2 |
| **Q-09** | Top Bar no Mapa, saída no meio da rodada e tratamento de registros de fases iniciadas em versões anteriores. | Sem botão de retorno no Mapa; sair descarta a rodada e preserva o progresso; persistir início somente se necessário para a migração do schema atual. | Etapa 1.2 |
| **Q-10** | Stack exata do Build Mode e suporte a Tailwind. | React padrão; Tailwind se disponível, senão CSS com variáveis. | Etapa 1.0 |
| **Q-11** | Prioridade de dispositivo. | Mobile em retrato, com adaptação funcional para desktop. | Fase 2 |
| **Q-12** | Neutralidade do rastro local: título da aba, nome da chave de `localStorage` e do arquivo do Guia podem revelar o tema a quem usa o mesmo aparelho. | Nomes descritivos. Recomenda-se considerar nomes neutros. | Etapa 1.1 |
| **Q-13** | Fronteira entre a Fase 1 e a Fase 2 (Seção 4.2). | Como descrito na Seção 4.2. | Etapa 1.0 |
| **Q-14** | Enquanto a trilha ainda não foi totalmente concluída, a pessoa pode repetir jogos já liberados para melhorar estrelas? | Sim; jogos liberados permanecem acessíveis e repetíveis, mas os ainda bloqueados exigem a conclusão do passo anterior. | Hub / progressão |
| **Q-15** | Compatibilidade do desbloqueio sequencial e do tour com registros salvos por versões anteriores. | Preservar o progresso e o acesso anterior; se o registro legado não tiver `hasSeenHubTour`, considerar o tour visto. Estado novo começa com tour não visto. Confirmar após inspecionar o schema atual. | Etapa 1.1 |

---

# 13. Trade-offs Assumidos e Riscos Ativos

- **[R-01] Risco tecnológico (Build Mode):** componentes complexos ou dependências externas podem causar problemas de compilação em um ambiente de script simples. Mitigação: TEC-04 e TEC-05.
- **[R-02] Sensibilidade narrativa:** delegar à IA a redação de roteiros sobre violência de gênero pode gerar tons artificiais ou inadequados. O autor deve revisar minuciosamente cada texto antes de acoplá-lo à interface (etapas 1.3 a 1.5).
- **[R-03] Dificuldade:** a progressão flexível permite avançar após concluir cada etapa, mesmo com resultado parcial. Isso prioriza o letramento; o replay após a trilha completa oferece espaço para buscar maestria.
- **[R-04] Separação em duas fases:** a Fase 1 entrega uma interface sóbria. Há risco de a Fase 2 gerar retrabalho se a lógica estiver acoplada à apresentação. Mitigação: TEC-05.
- **[R-05] Rastro local:** o progresso em `localStorage` e o arquivo baixado do Guia deixam vestígios no aparelho, o que contrasta com o cuidado do SOS Mulher em evitar rastreio. Mitigação parcial: PER-02 (só progresso, sem dados pessoais). Ver Q-12.

---

# 14. Glossário

- **Agente de Apoio:** papel do jogador e nome do selo global do Hub.
- **Caderno de Escuta:** componente do Entre Linhas onde o jogador destaca trechos de risco ocultos nas mensagens.
- **Despacho Silencioso:** funcionalidade real do SOS Mulher 190 em que o CIOP envia viatura com base no número cadastrado, mesmo se a vítima não falar durante a ligação.
- **Hub:** a plataforma como um todo. **Mapa de Fases:** a tela inicial do Hub.
- **Medidor de Confiança:** barra do Entre Linhas que reflete se a escuta do jogador está acolhedora ou julgadora.
- **Desbloqueio progressivo:** Quiz → Entre Linhas → Triagem → Guia de Bolso; cada etapa seguinte é liberada quando a anterior é concluída. Depois de concluir os três jogos, é possível repetir qualquer um em qualquer ordem.
- **Nível:** etapa de proficiência do Quiz (Reconhecer, Conhecer, Mapear). **Patamar:** grau de um selo (Bronze, Prata, Ouro). Os dois termos não se misturam.
- **Progressão Flexível:** concluir o jogo, mesmo com erros, concede pelo menos 1 estrela e libera a próxima etapa. Desempenho impecável concede 3 estrelas (Ouro); depois da trilha completa, os jogos podem ser repetidos em qualquer ordem.
- **Revisão por Pistas:** recuperação do Quiz em que o jogador recebe a regra teórica violada, sem o gabarito direto, e reinicia o nível com as alternativas embaralhadas.
- **5 tipos de violência da Lei Maria da Penha** `[REQUER VALIDAÇÃO]`: física, psicológica, sexual, patrimonial e moral.

---

# 15. Protocolo de Atualização

Quando o autor resolver questões em aberto ou tomar novas decisões:
1. Substituir `[EM ABERTO]`, `[A CONFIRMAR]` ou `[PROVISÓRIO]` por `[FINAL]`.
2. Remover o item da Seção 12 e atualizar o valor em `config`.
3. Se a nova decisão alterar uma estrutura existente, mover a versão antiga para o Apêndice A.
4. Incrementar a versão do arquivo e registrar a data.
5. Nunca manter estados contraditórios ativos.

---

# 16. Apêndice A: Decisões Superadas e Rejeitadas

- **Google Stitch como etapa de interface (D-01):** revogada em 02/10/2026. Resultados insatisfatórios e prazo de entrega. Substituída por AI Studio em duas fases (D-09).
- **Menu Livre (HUB-03, AC-02 e Glossário da v2.0):** superado em 08/10/2026 pela D-10. O fluxo passa a usar desbloqueio progressivo; o replay em qualquer ordem fica disponível depois que os três jogos forem concluídos.
- **Revisão do tour no painel de testes/debug (D-12):** adicionada em 08/10/2026 pela v2.2; disponível apenas em desenvolvimento e sem alterar o estado persistido.
- **Game Over seco no Quiz:** rejeitado. Substituído pela Revisão por Pistas, para garantir o aprendizado com o erro.
- **Pontuação numérica acumulada (score):** rejeitada. Substituída por 4 selos com 3 patamares e 1 a 3 estrelas, por ser mais alinhada à proposta lúdica.
- **Interface branca ou clara institucional:** rejeitada. O autor exigiu a estética de game comercial moderno em tema escuro.
- **Cards interativos "Mito vs Fato" no Quiz:** substituídos pela múltipla escolha com feedback in-line e vidas, para melhor gamificação.
