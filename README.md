[README.md](https://github.com/user-attachments/files/36469685/README.md)
# ELO — Hub de Proteção

[![Demo Online](https://img.shields.io/badge/Demo-elo--hub.netlify.app-58CC02?style=for-the-badge&logo=netlify&logoColor=white)](https://elo-hub.netlify.app/)
[![React](https://img.shields.io/badge/React-19-1CB0F6?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Apache--2.0-CE82FF?style=for-the-badge)](https://www.apache.org/licenses/LICENSE-2.0)

Plataforma web educacional gamificada voltada à formação da comunidade acadêmica e do público geral como **rede de apoio primária** a mulheres em situação de violência doméstica ou assédio no ambiente universitário.

**[Acessar aplicação ao vivo](https://elo-hub.netlify.app/)**

> **Aviso de escopo:** O **ELO — Hub de Proteção** é uma ferramenta pedagógica de conscientização e simulação. Ele **não** é um canal oficial de denúncias e **não** substitui o atendimento institucional ou policial. Em caso de risco imediato à integridade física, acione o **190 (CIOP / Polícia Militar)** ou o **SOS Mulher 190**.

---

## Sobre o projeto

O projeto foi concebido para transformar diretrizes de proteção e acolhimento em uma jornada prática, acessível e livre de tom burocrático. Ao longo da trilha, quem joga atua no papel de colega ou membro da comunidade que precisa reconhecer sinais de violência, praticar escuta ativa sem julgamentos e encaminhar cada situação ao canal adequado — diferenciando **acolhimento institucional** (como o programa **UEPA por Elas** e a **Ouvidoria Geral da UEPA**) de **resposta policial de emergência** (como o **SOS Mulher 190** e o **CIOP / 190**).

Todo o conteúdo é fundamentado na **Lei Maria da Penha (Lei nº 11.340/2006)** e nos fluxos institucionais documentados no projeto.

---

## Jornada formativa e mecânicas

A navegação do Hub segue uma **trilha vertical com desbloqueio progressivo**:

1. **Tour de boas-vindas:** Apresentação curta em 3 passos exibida no primeiro acesso.
2. **Trilha sequencial:**
   - **Quiz** (Selo *Compreender*) — disponível desde o início.
   - **Entre Linhas** (Selo *Acolher*) — liberado após concluir o Quiz.
   - **Triagem** (Selo *Encaminhar*) — liberado após concluir o Entre Linhas.
   - **Guia de Bolso** — liberado após concluir a Triagem, independentemente da pontuação obtida.
3. **Progressão flexível (0 a 9 estrelas):**
   - Concluir um mini-jogo já garante no mínimo **1 estrela (Bronze)** e libera a próxima etapa — errar faz parte do aprendizado.
   - Até **25%** de respostas inadequadas concedem **2 estrelas (Prata)**; concluir sem respostas inadequadas concede **3 estrelas (Ouro)**.
   - Após completar os jogos, qualquer etapa pode ser repetida livremente para melhorar o resultado, mantendo sempre a melhor marca.
4. **Sistema de 4 Selos:**
   - **Compreender** (Quiz), **Acolher** (Entre Linhas), **Encaminhar** (Triagem) e o selo global **Agente de Apoio** (definido pelo menor patamar conquistado entre os três mini-jogos).

---

## Mini-jogos e Guia de Bolso

### 1. Quiz — *Selo Compreender*
- **Banco de 90 questões** organizadas em **3 níveis** (*Reconhecer*, *Conhecer* e *Mapear*), com 5 grupos temáticos por nível e 6 variantes por grupo.
- Cada partida sorteia **15 perguntas** (5 por nível) com rotação sem repetição imediata e embaralhamento Fisher-Yates das alternativas.
- **Sistema de 3 vidas** por nível e **feedback explicativo in-line** (sem modais).
- **Revisão por Pistas:** ao zerar as vidas, em vez de um "Game Over" punitivo, o jogo apresenta o conceito teórico violado (sem entregar o gabarito), restaura as vidas e reinicia o nível atual com as alternativas reembaralhadas.

### 2. Entre Linhas — *Selo Acolher*
- **Simulador de conversação** com **2 casos completos**:
  - **Caso 1 — Camila** (estudante de graduação): assédio e coerção hierárquica no campus.
  - **Caso 2 — Mariana** (colega de trabalho): violência patrimonial, vigilância digital e violência doméstica.
- **Medidor de Vínculo de Confiança** (`0%` a `100%`, iniciando em `50%`) que reage a escolhas ideais, parciais ou inadequadas, acompanhado de justificativa pedagógica.
- **Identificação ativa de sinais e Caderno de Escuta:** permite destacar trechos críticos das falas para registrar insights ocultos "entre as linhas" (como *Coerção Hierárquica*, *Controle Patrimonial* e *Risco de Escalada*).

### 3. Triagem — *Selo Encaminhar*
- **Banco de 32 cenários** divididos em **8 famílias pedagógicas** (4 voltadas ao **UEPA por Elas** e 4 ao **SOS Mulher 190**).
- Cada partida sorteia **8 cenários** (1 de cada família), com **cronômetro regressivo de 15 segundos** por caso.
- Suporte a **arrastar e soltar (drag-and-drop)**, clique/toque direto e navegação por teclado.

### 4. Guia Prático de Bolso
- Material de consulta rápida com **busca local em tempo real** dividido em 4 blocos:
  - **Os 5 Tipos de Violência** (Art. 7º da Lei nº 11.340/2006: Física, Psicológica, Sexual, Patrimonial e Moral).
  - **Postura de Apoio** (o que fazer e o que evitar ao acolher um relato).
  - **Canais Oficiais** (UEPA por Elas, Ouvidoria Geral da UEPA, SOS Mulher 190 e Polícia Militar / CIOP 190).
  - **Medidas Protetivas de Urgência** (Arts. 22 e 24-A da Lei Maria da Penha).
- Opção de **download offline** completo em arquivo `.txt` (`Guia_de_Bolso_Rede_de_Protecao.txt`).

---

## Tecnologias e arquitetura

- **Frontend:** [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) e [Vite 8](https://vite.dev/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/), tipografia local com [`@fontsource/nunito`](https://fontsource.org/fonts/nunito) e ícones [`lucide-react`](https://lucide.dev/)
- **Execução 100% Client-Side:** SPA sem backend e sem chamadas a APIs externas ou modelos de IA em tempo de execução; todo o conteúdo pedagógico é estático e embarcado.
- **Persistência local:** progresso, estrelas, selos, desbloqueio do Guia e estado do tour inicial armazenados no `localStorage` do navegador sob chave versionada (`hub_educacional_protecao_mulher_progress_v1`).

---

## Estrutura do projeto

```text
elo-hub/
├── public/
│   └── selos/                  # Artes dos selos (Bronze, Prata, Ouro) e medalhão do Guia
├── src/
│   ├── components/
│   │   ├── games/
│   │   │   ├── entre-linhas/   # Simulador de diálogo, medidor de confiança e caderno de escuta
│   │   │   ├── quiz/           # Tela do Quiz e opções com feedback in-line
│   │   │   └── triagem/        # Tela da Triagem com timer e drag-and-drop
│   │   ├── guide/              # Guia Prático de Bolso com busca e exportação .txt
│   │   ├── hub/                # Trilha, TopBar, SidebarNav, Selos e Tour inicial
│   │   └── ui/                 # Componentes base táteis 3D (Button3D, Card3D, TrailNode, etc.)
│   ├── config/
│   │   └── rules.ts            # Regras centralizadas (estrelas, vidas, timers, schema)
│   ├── data/                   # Bancos estáticos e gerenciadores de sessão/embaralhamento
│   ├── state/
│   │   └── useProgressStore.ts # Store de progresso e persistência no localStorage
│   ├── theme/
│   │   └── tokens.ts           # Tokens visuais e variantes de cor por módulo
│   ├── types/
│   │   └── progress.ts         # Tipagens de progresso, selos e nós da trilha
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Como executar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v20+ recomendado) ou [Bun](https://bun.sh/)

### Instalação e execução

```bash
# 1. Clone o repositório
git clone https://github.com/antonioryantech/elo-hub.git
cd elo-hub

# 2. Instale as dependências (com bun ou npm)
bun install
# ou: npm install

# 3. Inicie o servidor de desenvolvimento (porta 3000)
bun run dev
# ou: npm run dev
```

Acesse `http://localhost:3000` no navegador.

### Scripts disponíveis

| Comando | Descrição |
| :--- | :--- |
| `dev` | Inicia o servidor de desenvolvimento Vite na porta `3000` |
| `build` | Gera o bundle de produção em `dist/` |
| `preview` | Visualiza localmente o build de produção |
| `lint` | Executa a checagem de tipos TypeScript (`tsc --noEmit`) |
| `clean` | Remove a pasta `dist` e artefatos temporários de build |

---

## Licença

Os arquivos-fonte deste projeto utilizam a licença **Apache-2.0** (`SPDX-License-Identifier: Apache-2.0`).
