import React, { useState, useMemo } from 'react';
import {
  GUIDE_VIOLENCE_TYPES,
  GUIDE_DOS,
  GUIDE_DONTS,
  GUIDE_CHANNELS,
  GUIDE_MEASURES,
} from '../../data/guideContent';
import { Button3D } from '../ui/Button3D';
import { Card3D } from '../ui/Card3D';
import { THEME } from '../../theme/tokens';
import { HubProgressState } from '../../types/progress';
import {
  Phone,
  ShieldAlert,
  Search,
  Check,
  X,
  Download,
  Lock,
  ArrowLeft,
  ExternalLink,
  Clock,
  MapPin,
  ShieldCheck,
  Scale,
  Sparkles,
  Info,
  GraduationCap,
  Building2,
  Headphones,
  PhoneCall,
} from 'lucide-react';

export interface GuideScreenProps {
  progress: HubProgressState;
  onBack: () => void;
}

type GuideTab = 'violencias' | 'postura' | 'canais' | 'medidas';

// Silhueta monocromática do Guia de Bolso com formato natural do medalhão
const GuideSilhouette: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => {
  const maskUrl = '/selos/Guia-de-Bolso.png';
  const maskStyle: React.CSSProperties = {
    WebkitMaskImage: `url(${maskUrl})`,
    maskImage: `url(${maskUrl})`,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  };

  return (
    <div
      className={`relative ${className} flex items-center justify-center shrink-0 select-none`}
      aria-hidden="true"
    >
      {/* Camada inferior discretamente deslocada para relevo sutil da base */}
      <div
        className="absolute inset-0 translate-y-[1.5px] pointer-events-none"
        style={{
          ...maskStyle,
          backgroundColor: '#1E2530',
        }}
      />
      {/* Camada principal monocromática da silhueta em tom neutro escuro */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          ...maskStyle,
          backgroundColor: '#374151',
        }}
      />
    </div>
  );
};

// Ícone semântico próprio para cada serviço oficial
const getChannelIcon = (channelId: string) => {
  switch (channelId) {
    case 'sos-mulher':
      return <ShieldAlert size={16} strokeWidth={2} />;
    case 'uepa-elas':
      return <GraduationCap size={16} strokeWidth={2} />;
    case 'ouvidoria-uepa':
      return <Building2 size={16} strokeWidth={2} />;
    case 'ciop-190':
      return <PhoneCall size={16} strokeWidth={2} />;
    default:
      return <Info size={16} strokeWidth={2} />;
  }
};

// Destaque apenas em termos introdutórios nas listas de medidas protetivas
const renderDetailText = (text: string) => {
  const colonIndex = text.indexOf(':');
  if (colonIndex > 0 && colonIndex < 35) {
    const prefix = text.slice(0, colonIndex + 1);
    const rest = text.slice(colonIndex + 1);
    return (
      <>
        <strong className="font-semibold text-[#F9FAFB]">{prefix}</strong>
        {rest}
      </>
    );
  }
  return text;
};

export const GuideScreen: React.FC<GuideScreenProps> = ({ progress, onBack }) => {
  const isUnlocked = progress.guideUnlocked;
  const [activeTab, setActiveTab] = useState<GuideTab>('violencias');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Busca local em tempo real nos 4 blocos
  const query = searchQuery.trim().toLowerCase();

  const filteredViolence = useMemo(() => {
    if (!query) return GUIDE_VIOLENCE_TYPES;
    return GUIDE_VIOLENCE_TYPES.filter(
      (v) =>
        v.nome.toLowerCase().includes(query) ||
        v.definicao.toLowerCase().includes(query) ||
        v.exemplos.some((ex) => ex.toLowerCase().includes(query))
    );
  }, [query]);

  const filteredDos = useMemo(() => {
    if (!query) return GUIDE_DOS;
    return GUIDE_DOS.filter(
      (d) =>
        d.titulo.toLowerCase().includes(query) ||
        d.descricao.toLowerCase().includes(query)
    );
  }, [query]);

  const filteredDonts = useMemo(() => {
    if (!query) return GUIDE_DONTS;
    return GUIDE_DONTS.filter(
      (d) =>
        d.titulo.toLowerCase().includes(query) ||
        d.descricao.toLowerCase().includes(query)
    );
  }, [query]);

  const filteredChannels = useMemo(() => {
    if (!query) return GUIDE_CHANNELS;
    return GUIDE_CHANNELS.filter(
      (c) =>
        c.nome.toLowerCase().includes(query) ||
        c.orgao.toLowerCase().includes(query) ||
        c.funcaoPrincipal.toLowerCase().includes(query) ||
        c.fluxoAcesso.toLowerCase().includes(query)
    );
  }, [query]);

  const filteredMeasures = useMemo(() => {
    if (!query) return GUIDE_MEASURES;
    return GUIDE_MEASURES.filter(
      (m) =>
        m.titulo.toLowerCase().includes(query) ||
        m.subtitulo.toLowerCase().includes(query) ||
        m.detalhes.some((dt) => dt.toLowerCase().includes(query))
    );
  }, [query]);

  // Função para download offline do Guia (bloqueado se o Guia não estiver liberado)
  const handleDownloadFullGuide = () => {
    if (!isUnlocked) return;

    const textContent = `ELO — HUB DE PROTEÇÃO · GUIA DE BOLSO
============================================================
Uso: Offline-first / Consulta da Rede de Apoio e Proteção

[ATALHOS DE EMERGÊNCIA POLICIAL]
- Polícia Militar / CIOP (190): Resposta policial de emergência diante de perigo imediato à integridade física.
- SOS Mulher 190: Plataforma web de segurança pública integrada ao 190 e ao CIOP (despacho silencioso de viatura quando a mulher não pode falar ao telefone).

------------------------------------------------------------
BLOCO 1: OS 5 TIPOS DE VIOLÊNCIA (Lei nº 11.340/2006 · Art. 7º)
------------------------------------------------------------
1. FÍSICA: Conduta que ofende a integridade ou a saúde corporal da mulher (tapas, socos, empurrões, sufocamento).
2. PSICOLÓGICA: Dano emocional, diminuição da autoestima, manipulação, vigilância constante, isolamento forçado ou ameaças.
3. SEXUAL: Constrangimento a presenciar, manter ou participar de relação sexual não desejada mediante intimidação, coação ou chantagem.
4. PATRIMONIAL: Retenção, subtração ou destruição de objetos, instrumentos de trabalho, documentos pessoais, bens ou valores.
5. MORAL: Conduta que configure calúnia, difamação ou injúria contra a honra da mulher.

------------------------------------------------------------
BLOCO 2: O QUE FAZER / O QUE EVITAR (POSTURA DE APOIO)
------------------------------------------------------------
O QUE FAZER:
- Validar e acreditar de imediato no relato ("Eu acredito em você").
- Deixar claro que a responsabilidade pela agressão é exclusivamente de quem a praticou.
- Respeitar o tempo e as decisões da mulher sem impor pressa para denúncias antes de ela se sentir segura.
- Preservar a privacidade e não compartilhar o relato sem a autorização da mulher.
- Oferecer apoio prático seguro (guardar cópias de documentos de forma discreta, acompanhar aos serviços quando solicitado).

O QUE EVITAR:
- Nunca duvidar ou minimizar o relato ("Tem certeza?", "Ele não estava apenas estressado?").
- Nunca questionar comportamento, roupas, horários ou postura da vítima.
- Nunca perguntar "Por que você não sai logo de casa?".
- Nunca procurar a pessoa agressora para tomar satisfações ou confrontá-la (risco de retaliação).
- Nunca forçar decisões precipitadas ou impor medidas formais contra a vontade dela.

------------------------------------------------------------
BLOCO 3: CANAIS OFICIAIS DOCUMENTADOS (SEÇÃO 3)
------------------------------------------------------------
- UEPA por Elas: Prevenção, escuta qualificada e acolhimento humano no ambiente acadêmico da universidade. Encaminha demandas e relatos à Ouvidoria Geral da UEPA para instauração de processos.
- Ouvidoria Geral da UEPA: Instância institucional responsável pelo recebimento de demandas e manifestações para instauração de processos.
- SOS Mulher 190: Plataforma web integrada ao 190 e ao CIOP, voltada à resposta policial de emergência, com despacho silencioso de viatura quando a mulher não pode falar ao telefone. Opera via web para dispensar aplicativo instalado que possa ser percebido no aparelho.
- Polícia Militar / CIOP (190): Resposta policial de emergência acionada por telefone diante de risco físico imediato ou ameaça corporal em andamento.

------------------------------------------------------------
BLOCO 4: MEDIDAS PROTETIVAS DE URGÊNCIA (Lei nº 11.340/2006)
------------------------------------------------------------
- Previsão legal: Providências legais de urgência estabelecidas na Lei Maria da Penha para resguardar a integridade física, psicológica e patrimonial da mulher.
- Tipos previstos (Art. 22): Afastamento do agressor do lar comum; proibição de aproximação física e fixação de limite de distância; proibição de contato por qualquer meio de comunicação; restrição de frequentar lugares determinados; suspensão da posse ou restrição do porte de armas; proteção de bens e documentos.
- Descumprimento: O descumprimento de decisão judicial que defere medida protetiva de urgência configura crime autônomo (Art. 24-A da Lei nº 11.340/2006).
- Encaminhamento: As medidas protetivas são requeridas perante as autoridades competentes e concedidas pelo Poder Judiciário. A rede de apoio comunitária e acadêmica atua no acolhimento e na orientação segura, priorizando o socorro policial (190 / SOS Mulher 190) em situações de perigo físico iminente.
`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Guia_de_Bolso_Rede_de_Protecao.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  // Contagem de jogos concluídos para exibição pedagógica
  const completedGamesCount = [
    progress.games.quiz.completed || progress.games.quiz.stars >= 1,
    progress.games['entre-linhas'].completed || progress.games['entre-linhas'].stars >= 1,
    progress.games.triagem.completed || progress.games.triagem.stars >= 1,
  ].filter(Boolean).length;

  // Estado Bloqueado: renderiza a apresentação protegida reutilizando os textos do Hub
  if (!isUnlocked) {
    return (
      <div className="w-full max-w-xl mx-auto px-0 md:px-4 pt-1 pb-4 md:py-6 flex flex-col items-center">
        <div className="w-full rounded-2xl md:rounded-3xl p-6 md:p-8 bg-[#1F2937] border border-[#374151] flex flex-col text-left space-y-4">
          <div className="flex items-center gap-3.5">
            <GuideSilhouette className="w-12 h-12" />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-[#F9FAFB] tracking-tight">
                Guia de Bolso
              </h1>
              <span className="text-sm font-semibold text-[#9CA3AF]">
                Disponível após concluir os 3 jogos
              </span>
            </div>
          </div>

          <p className="text-[14px] md:text-[15px] leading-[22px] text-[#9CA3AF] font-normal">
            Conclua os três mini-jogos para liberar o Guia para consulta e download. Você pode cometer erros: não precisa obter três estrelas.
          </p>

          <div className="pt-3 border-t border-[#374151] flex items-center justify-between">
            <span className="text-[14px] leading-[21px] font-semibold text-[#1CB0F6]">
              {completedGamesCount} de 3 jogos concluídos
            </span>
          </div>

          <div className="pt-2">
            <Button3D variant="neutral" fullWidth size="lg" onClick={onBack}>
              <span className="flex items-center justify-center gap-2">
                <ArrowLeft size={18} />
                <span>Voltar para a Trilha</span>
              </span>
            </Button3D>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-0 md:px-4 pt-1 pb-4 md:py-6 flex flex-col items-center">
      {/* ================= 1. BLOCO DE EMERGÊNCIA ================= */}
      <div className="w-full mb-3 md:mb-5 p-3.5 md:p-4 rounded-2xl bg-[#2A0E12] border border-[#FF4B4B]/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FF4B4B] text-[#111827] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
            <ShieldAlert size={20} strokeWidth={2.5} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF4B4B]">
                Emergência
              </span>
              <span className="text-xs text-[#FCA5A5]/80">
                · Resposta Policial
              </span>
            </div>
            <p className="text-xs md:text-sm font-normal text-[#F9FAFB] leading-snug mt-0.5">
              Em caso de perigo imediato à integridade física, acione a resposta de emergência.
            </p>
          </div>
        </div>

        {/* Botão de ligação com contraste corrigido e identificação informativa discreta */}
        <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0 pt-1 md:pt-0">
          <a
            href="tel:190"
            aria-label="Ligar para emergência policial no número 190"
            className="flex-1 md:flex-none min-h-[44px] px-4.5 py-2.5 rounded-xl bg-[#FF5555] hover:bg-[#FF7070] text-[#111827] font-extrabold text-sm flex items-center justify-center gap-2 active:translate-y-[1px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white select-none shadow-[0_2px_0_#D93838]"
          >
            <Phone size={16} strokeWidth={2.5} className="text-[#111827]" />
            <span>Ligar 190</span>
          </a>

          <div className="px-3 py-1.5 rounded-lg bg-[#111827]/70 border border-[#374151] text-xs text-[#9CA3AF] flex items-center justify-center text-center self-center md:self-auto select-text">
            <span>SOS Mulher 190 (Web)</span>
          </div>
        </div>
      </div>

      {/* ================= 2. CABEÇALHO DO GUIA ================= */}
      <div className="w-full p-0 md:p-6 bg-transparent md:bg-[#1F2937] border-0 md:border md:border-[#374151] rounded-none md:rounded-3xl flex flex-col gap-3 md:gap-4 text-left">
        {/* Topo do cabeçalho: Título + Descrição à esquerda; Download à direita */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 md:w-12 md:h-12 shrink-0 flex items-center justify-center select-none">
              <img
                src="/selos/Guia-de-Bolso.png"
                alt=""
                draggable={false}
                loading="eager"
                decoding="async"
                className="w-full h-full object-contain pointer-events-none"
              />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-[#F9FAFB] tracking-tight">
                Guia de Bolso
              </h1>
              <p className="text-xs md:text-sm text-[#9CA3AF] font-normal leading-relaxed mt-0.5">
                Consulte orientações e canais da rede de proteção.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto shrink-0 select-none">
            <button
              type="button"
              onClick={handleDownloadFullGuide}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#1F2937] md:bg-[#111827] hover:bg-[#162132] border border-[#374151] hover:border-[#FFC800] text-xs font-bold text-[#F9FAFB] flex items-center gap-2 cursor-pointer transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#FFC800]"
            >
              <Download size={15} className="text-[#FFC800]" />
              <span>Baixar Guia</span>
              <span className="text-xs font-normal text-[#9CA3AF]">
                · Arquivo TXT
              </span>
            </button>
          </div>
        </div>

        {/* Barra de Busca */}
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Buscar no Guia"
            placeholder="Buscar no Guia"
            className="w-full min-h-[44px] pl-10 pr-16 py-2.5 rounded-xl bg-[#1F2937] md:bg-[#111827] border border-[#374151] focus:border-[#FFC800] text-sm text-[#F9FAFB] placeholder-[#9CA3AF] outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpar busca"
              className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-xs font-bold text-[#9CA3AF] hover:text-white transition-colors cursor-pointer select-none"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* ================= 3. SELETOR DE ABAS DOS 4 BLOCOS ================= */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 my-3 md:my-4 select-none">
        {[
          { id: 'violencias' as GuideTab, label: '1. Os 5 Tipos', accentColor: '#58CC02' },
          { id: 'postura' as GuideTab, label: '2. O Que Fazer', accentColor: '#CE82FF' },
          { id: 'canais' as GuideTab, label: '3. Canais Oficiais', accentColor: '#1CB0F6' },
          { id: 'medidas' as GuideTab, label: '4. Medidas Protetivas', accentColor: '#FFC800' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-selected={isActive}
              role="tab"
              className={`min-h-[44px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-center outline-none focus-visible:ring-2 focus-visible:ring-[#FFC800] ${
                isActive
                  ? 'bg-[#1F2937] border-2 text-white'
                  : 'bg-[#111827] border border-[#374151] text-[#9CA3AF] hover:text-[#F9FAFB]'
              }`}
              style={{
                borderColor: isActive ? tab.accentColor : undefined,
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ================= 4. CONTEÚDO DINÂMICO DOS 4 BLOCOS ================= */}
      <div className="w-full space-y-4">
        {/* ABA 1: OS 5 TIPOS DE VIOLÊNCIA */}
        {activeTab === 'violencias' && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <div className="flex flex-wrap sm:flex-nowrap items-baseline justify-between gap-2 text-xs text-[#9CA3AF]">
              <span className="font-semibold text-[#58CC02] min-w-0 flex-1">
                Lei Maria da Penha (Lei nº 11.340/2006 · Art. 7º)
              </span>
              <span className="whitespace-nowrap shrink-0">
                {filteredViolence.length} {filteredViolence.length === 1 ? 'forma' : 'formas'}
              </span>
            </div>

            {filteredViolence.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#1F2937] border border-[#374151] text-center text-sm text-[#9CA3AF]">
                Nenhum tipo de violência correspondeu à sua busca "{searchQuery}".
              </div>
            ) : (
              filteredViolence.map((v) => (
                <article
                  key={v.id}
                  className="p-4 md:p-5 rounded-2xl bg-[#1F2937] border border-[#374151] text-left space-y-3"
                >
                  {/* Título e Referência Legal em linhas separadas (sem disputa de coluna) */}
                  <div>
                    <h3 className="text-lg font-bold text-[#F9FAFB] tracking-tight">
                      {v.nome}
                    </h3>
                    <span className="text-xs font-medium text-[#58CC02] block mt-0.5">
                      {v.artigo}
                    </span>
                  </div>

                  {/* Definição com peso regular e entrelinha confortável */}
                  <p className="text-[15px] md:text-[16px] leading-[24px] text-[#D1D5DB] font-normal">
                    {v.definicao}
                  </p>

                  {/* Exemplos cotidianos */}
                  <div className="pt-2.5 border-t border-[#374151]/60">
                    <span className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider block mb-2">
                      Exemplos cotidianos
                    </span>
                    <ul className="space-y-1.5">
                      {v.exemplos.map((ex, i) => (
                        <li
                          key={i}
                          className="text-[14px] md:text-[15px] leading-[22px] text-[#9CA3AF] font-normal flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#58CC02] mt-2 shrink-0" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {/* ABA 2: O QUE FAZER / O QUE EVITAR */}
        {activeTab === 'postura' && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
              <span className="font-semibold text-[#CE82FF]">
                Diretrizes de Acolhimento Humanizado & Escuta Ativa
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Coluna: O QUE FAZER */}
              <div className="p-4 md:p-5 rounded-2xl bg-[#1F2937] border border-[#58CC02]/30 text-left space-y-3.5">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#58CC02] pb-2 border-b border-[#374151]">
                  <Check size={16} strokeWidth={3} />
                  <span>O que fazer</span>
                </div>

                <div className="space-y-4">
                  {filteredDos.map((d) => (
                    <div key={d.id} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#58CC02]/15 text-[#58CC02] flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={13} strokeWidth={3} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#F9FAFB] leading-snug">
                          {d.titulo}
                        </h4>
                        <p className="text-[14px] md:text-[15px] leading-[22px] font-normal text-[#D1D5DB] mt-1">
                          {d.descricao}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coluna: O QUE EVITAR */}
              <div className="p-4 md:p-5 rounded-2xl bg-[#1F2937] border border-[#FF4B4B]/30 text-left space-y-3.5">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#FF4B4B] pb-2 border-b border-[#374151]">
                  <X size={16} strokeWidth={3} />
                  <span>O que evitar</span>
                </div>

                <div className="space-y-4">
                  {filteredDonts.map((d) => (
                    <div key={d.id} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#FF4B4B]/15 text-[#FF4B4B] flex items-center justify-center shrink-0 mt-0.5">
                        <X size={13} strokeWidth={3} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#F9FAFB] leading-snug">
                          {d.titulo}
                        </h4>
                        <p className="text-[14px] md:text-[15px] leading-[22px] font-normal text-[#D1D5DB] mt-1">
                          {d.descricao}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABA 3: CANAIS OFICIAIS */}
        {activeTab === 'canais' && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <div className="flex flex-wrap sm:flex-nowrap items-baseline justify-between gap-2 text-xs text-[#9CA3AF]">
              <span className="font-semibold text-[#1CB0F6] min-w-0 flex-1">
                Canais Oficiais de Proteção e Acolhimento (Seção 3)
              </span>
              <span className="whitespace-nowrap shrink-0">
                {filteredChannels.length} {filteredChannels.length === 1 ? 'canal' : 'canais'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredChannels.map((c) => (
                <div
                  key={c.id}
                  className="p-4 md:p-5 rounded-2xl bg-[#1F2937] border border-[#374151] flex flex-col justify-between text-left gap-4"
                >
                  <div className="space-y-3">
                    {/* 1. Ícone próprio e nome + telefone rápido */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#111827] border border-[#374151] flex items-center justify-center text-[#1CB0F6] shrink-0 mt-0.5">
                          {getChannelIcon(c.id)}
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-[#F9FAFB] leading-snug">
                            {c.nome}
                          </h3>
                          {/* 2. Identificação institucional */}
                          {c.orgao && (
                            <span className="text-xs text-[#9CA3AF] block mt-0.5">
                              {c.orgao}
                            </span>
                          )}
                        </div>
                      </div>

                      {c.telefone && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-[#1CB0F6]/15 border border-[#1CB0F6]/40 text-[#1CB0F6] shrink-0">
                          {c.telefone}
                        </span>
                      )}
                    </div>

                    {/* 3. Finalidade */}
                    <p className="text-[14px] md:text-[15px] leading-[22px] font-normal text-[#D1D5DB]">
                      {c.funcaoPrincipal}
                    </p>

                    {/* 4. Informações de atendimento */}
                    <div className="pt-2 border-t border-[#374151]/50 space-y-1.5 text-xs text-[#9CA3AF]">
                      {c.horario && (
                        <div className="flex items-center gap-1.5 font-medium text-[#1CB0F6]">
                          <Clock size={13} className="shrink-0" />
                          <span>{c.horario}</span>
                        </div>
                      )}
                      <p className="font-normal text-[#9CA3AF] leading-relaxed">
                        {c.fluxoAcesso}
                      </p>
                    </div>

                    {/* 5. Orientações ou alertas existentes */}
                    {c.destaqueSeguranca && (
                      <div
                        className={`p-2.5 rounded-xl text-xs leading-relaxed flex items-start gap-2 ${
                          c.id === 'sos-mulher' || c.id === 'ciop-190'
                            ? 'bg-[#2A1515] border border-[#FF4B4B]/30 text-[#FCA5A5]'
                            : 'bg-[#111827] border border-[#374151] text-[#D1D5DB]'
                        }`}
                      >
                        {c.id === 'sos-mulher' || c.id === 'ciop-190' ? (
                          <ShieldAlert size={14} className="shrink-0 text-[#FF4B4B] mt-0.5" />
                        ) : (
                          <Info size={14} className="shrink-0 text-[#1CB0F6] mt-0.5" />
                        )}
                        <span className="font-normal">{c.destaqueSeguranca}</span>
                      </div>
                    )}
                  </div>

                  {/* 6. Ação disponível (quando houver telefone) */}
                  {c.telefone && (
                    <div className="pt-2 border-t border-[#374151]/40">
                      <a
                        href={`tel:${c.telefone}`}
                        className="w-full min-h-[44px] px-4 rounded-xl bg-[#111827] hover:bg-[#162132] border border-[#1CB0F6] text-[#1CB0F6] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors active:translate-y-0.5 outline-none focus-visible:ring-2 focus-visible:ring-[#1CB0F6]"
                      >
                        <Phone size={14} />
                        <span>Ligar para {c.telefone}</span>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA 4: MEDIDAS PROTETIVAS DE URGÊNCIA */}
        {activeTab === 'medidas' && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
              <span className="font-semibold text-[#FFC800]">
                Medidas Protetivas de Urgência (Lei nº 11.340/2006 · Art. 22 e 24-A)
              </span>
            </div>

            {filteredMeasures.map((m) => (
              <div
                key={m.id}
                className="p-4 md:p-6 rounded-2xl bg-[#1F2937] border border-[#374151] text-left space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#111827] border border-[#374151] flex items-center justify-center text-[#FFC800] shrink-0 mt-0.5">
                    <Scale size={16} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-bold text-[#F9FAFB] tracking-tight">
                      {m.titulo}
                    </h3>
                    <span className="text-xs font-medium text-[#FFC800] block mt-0.5">
                      {m.subtitulo}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-[#374151]/50">
                  {m.detalhes.map((dt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-[14px] md:text-[15px] leading-[22px] font-normal text-[#D1D5DB]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800] mt-2 shrink-0" />
                      <div className="leading-relaxed">{renderDetailText(dt)}</div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= 5. BOTÃO VOLTAR PARA A TRILHA ================= */}
      <div className="w-full mt-8 pt-4 border-t border-[#374151]/50">
        <Button3D variant="neutral" fullWidth size="lg" onClick={onBack}>
          <span className="flex items-center justify-center gap-2">
            <ArrowLeft size={18} />
            <span>Voltar para a Trilha</span>
          </span>
        </Button3D>
      </div>
    </div>
  );
};
