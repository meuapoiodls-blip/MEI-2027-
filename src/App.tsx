import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Calculator,
  Calendar,
  Clock,
  MessageSquare,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { CalculatorsSection } from './components/CalculatorsSection';
import { CalendarSection } from './components/CalendarSection';
import { EbookPreviewModal } from './components/EbookPreviewModal';
import { GuideCard } from './components/GuideCard';
import { PrintGuideView } from './components/PrintGuideView';
import { ScriptsSection } from './components/ScriptsSection';
import {
  APP_SUBTITLE,
  APP_TITLE_FULL,
  CATEGORIES,
  FOOTER_DISCLAIMER,
  GUIDE_CARDS,
  WHATSAPP_SCRIPTS,
} from './data/guideData';
import type { CategoryId, GuideCardCategoryId } from './types/guide';

const FAVORITES_KEY = 'mei2027_favoritos_v1';
const RECENT_KEY = 'mei2027_recentes_v1';
const MAX_RECENT = 5;

type ConsultationFilter = GuideCardCategoryId | 'favoritos' | 'todos';
type MobileTabId = 'consultas' | 'calculadoras' | 'scripts' | 'calendario';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function loadStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ConsultationFilter>('janeiro-2027');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadStringArray(FAVORITES_KEY) : []
  );
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadStringArray(RECENT_KEY) : []
  );
  const [ebookModalOpen, setEbookModalOpen] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState<MobileTabId>('consultas');

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds));
    } catch {
      // ignore storage errors
    }
  }, [recentIds]);

  const toggleFavorite = useCallback((cardId: string) => {
    setFavorites((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [cardId, ...prev]
    );
  }, []);

  const markAccessed = useCallback((cardId: string) => {
    setRecentIds((prev) => {
      const next = [cardId, ...prev.filter((id) => id !== cardId)].slice(0, MAX_RECENT);
      return next;
    });
  }, []);

  const handleToggleExpand = useCallback(
    (cardId: string) => {
      setExpandedCardId((prev) => {
        const next = prev === cardId ? null : cardId;
        if (next) markAccessed(next);
        return next;
      });
    },
    [markAccessed]
  );

  const normalizedQuery = useMemo(() => normalizeText(searchQuery), [searchQuery]);
  const isSearching = normalizedQuery.length > 0;

  const filteredCards = useMemo(() => {
    if (isSearching) {
      const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
      return GUIDE_CARDS.filter((card) => {
        const haystack = normalizeText(
          [
            card.title,
            card.shortAnswer,
            card.categoryLabel,
            card.deadline ?? '',
            card.warning ?? '',
            ...card.steps,
            ...card.keywords,
          ].join(' ')
        );
        return tokens.every((token) => haystack.includes(token));
      });
    }

    if (activeFilter === 'todos') return GUIDE_CARDS;
    if (activeFilter === 'favoritos') {
      return GUIDE_CARDS.filter((card) => favorites.includes(card.id));
    }
    return GUIDE_CARDS.filter((card) => card.categories.includes(activeFilter));
  }, [activeFilter, favorites, isSearching, normalizedQuery]);

  const matchingScripts = useMemo(() => {
    if (!isSearching) return [];
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return WHATSAPP_SCRIPTS.filter((script) => {
      const haystack = normalizeText(
        [script.title, script.summary, script.message, ...script.keywords].join(' ')
      );
      return tokens.every((token) => haystack.includes(token));
    });
  }, [isSearching, normalizedQuery]);

  const recentCards = useMemo(
    () =>
      recentIds
        .map((id) => GUIDE_CARDS.find((card) => card.id === id))
        .filter((card): card is (typeof GUIDE_CARDS)[number] => Boolean(card)),
    [recentIds]
  );

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCategory = useCallback(
    (cat: CategoryId | 'favoritos' | 'todos') => {
      setSearchQuery('');
      if (cat === 'calculadoras') {
        setActiveMobileTab('calculadoras');
        scrollToSection('secao-calculadoras');
        return;
      }
      if (cat === 'scripts') {
        setActiveMobileTab('scripts');
        scrollToSection('secao-scripts');
        return;
      }
      if (cat === 'calendario') {
        setActiveMobileTab('calendario');
        scrollToSection('secao-calendario');
        return;
      }
      setActiveFilter(cat);
      setExpandedCardId(null);
      setActiveMobileTab('consultas');
      scrollToSection('secao-consultas');
    },
    [scrollToSection]
  );

  const handleOpenCard = useCallback(
    (cardId: string) => {
      const card = GUIDE_CARDS.find((c) => c.id === cardId);
      if (!card) return;
      setSearchQuery('');
      setActiveFilter(card.categories[0]);
      setExpandedCardId(card.id);
      setActiveMobileTab('consultas');
      markAccessed(card.id);
      window.setTimeout(() => {
        const el = document.getElementById(`card-${card.id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    },
    [markAccessed]
  );

  const handleMobileNav = useCallback(
    (tab: MobileTabId) => {
      setActiveMobileTab(tab);
      const map: Record<MobileTabId, string> = {
        consultas: 'secao-consultas',
        calculadoras: 'secao-calculadoras',
        scripts: 'secao-scripts',
        calendario: 'secao-calendario',
      };
      scrollToSection(map[tab]);
    },
    [scrollToSection]
  );

  const sectionHeading = useMemo(() => {
    if (activeFilter === 'janeiro-2027') return 'Comece por janeiro';
    if (activeFilter === 'todos') return 'Todas as consultas';
    if (activeFilter === 'favoritos') return 'Favoritos salvos';
    return CATEGORIES.find((c) => c.id === activeFilter)?.label ?? 'Consultas';
  }, [activeFilter]);

  return (
    <>
      <div className="min-h-screen bg-[#F7FAFF] text-[#111827] print:hidden flex flex-col pb-20 md:pb-0">
        {/* Cabeçalho principal */}
        <header className="bg-white border-b border-slate-200/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 sm:py-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 text-balance">
                  {APP_TITLE_FULL}
                </h1>
                <p className="mt-1 text-sm sm:text-[15px] text-slate-600">{APP_SUBTITLE}</p>
              </div>

              <button
                type="button"
                onClick={() => setEbookModalOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1D63FF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#154FD1] shadow-[0_2px_8px_rgba(29,99,255,0.22)] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Imprimir / salvar em PDF</span>
              </button>
            </div>

            {/* Busca grande no topo (somente um botão de limpar) */}
            <div className="mt-4">
              <label htmlFor="guide-search" className="sr-only">
                Buscar dúvida no guia MEI 2027
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-4 h-5 w-5 text-[#1D63FF]"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  id="guide-search"
                  type="text"
                  role="searchbox"
                  autoComplete="off"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setExpandedCardId(null);
                  }}
                  placeholder="Busque a dúvida: DAS, desenquadramento, nota..."
                  className="w-full min-h-[54px] rounded-2xl border border-slate-300 bg-[#F7FAFF] pl-12 pr-12 text-base font-medium text-slate-900 shadow-xs transition-colors placeholder:text-slate-500 hover:border-[#1D63FF]/50 focus:border-[#1D63FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setExpandedCardId(null);
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Limpar busca"
                    className="absolute right-2 flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Menu de categorias */}
        <nav aria-label="Categorias do guia" className="bg-white/90 border-b border-slate-200/70">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const isJump =
                  category.id === 'calculadoras' ||
                  category.id === 'scripts' ||
                  category.id === 'calendario';
                const isActive = !isSearching && !isJump && activeFilter === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleSelectCategory(category.id)}
                    aria-pressed={isJump ? undefined : isActive}
                    className={`min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1D63FF] text-white shadow-[0_2px_8px_rgba(29,99,255,0.28)]'
                        : 'bg-[#F7FAFF] text-slate-700 border border-slate-200/90 hover:border-[#1D63FF]/40 hover:text-[#1D63FF]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleSelectCategory('favoritos')}
                aria-pressed={!isSearching && activeFilter === 'favoritos'}
                className={`inline-flex min-h-[42px] items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  !isSearching && activeFilter === 'favoritos'
                    ? 'bg-[#1D63FF] text-white shadow-[0_2px_8px_rgba(29,99,255,0.28)]'
                    : 'bg-[#F7FAFF] text-slate-700 border border-slate-200/90 hover:border-[#1D63FF]/40 hover:text-[#1D63FF]'
                }`}
              >
                <Bookmark
                  className="h-4 w-4 shrink-0"
                  fill={favorites.length > 0 ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>Favoritos</span>
                {favorites.length > 0 && (
                  <span className="tabular-nums opacity-85">({favorites.length})</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSelectCategory('todos')}
                aria-pressed={!isSearching && activeFilter === 'todos'}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  !isSearching && activeFilter === 'todos'
                    ? 'bg-[#1D63FF] text-white shadow-[0_2px_8px_rgba(29,99,255,0.28)]'
                    : 'bg-[#F7FAFF] text-slate-700 border border-slate-200/90 hover:border-[#1D63FF]/40 hover:text-[#1D63FF]'
                }`}
              >
                Todas
              </button>
            </div>
          </div>
        </nav>

        {/* Conteúdo principal */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-6 sm:py-8 space-y-12">
          {/* Seção 1: Consultas */}
          <section id="secao-consultas" className="scroll-mt-6 space-y-5">
            {/* Últimos acessos discretos (localStorage) */}
            {!isSearching && recentCards.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 border-b border-slate-200/70 pb-3">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Últimos acessos:
                </span>
                {recentCards.map((card, idx) => (
                  <span key={card.id} className="inline-flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenCard(card.id)}
                      className="font-medium text-slate-700 hover:text-[#1D63FF] hover:underline underline-offset-2 transition-colors cursor-pointer text-left"
                    >
                      {card.title}
                    </button>
                    {idx < recentCards.length - 1 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            )}

            {isSearching ? (
              <div className="space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    Resultados para &ldquo;{searchQuery.trim()}&rdquo;
                  </h2>
                  <p className="text-sm text-slate-600 tabular-nums">
                    {filteredCards.length} {filteredCards.length === 1 ? 'cartão' : 'cartões'}
                    {matchingScripts.length > 0 && (
                      <>
                        {' · '}
                        {matchingScripts.length}{' '}
                        {matchingScripts.length === 1 ? 'script' : 'scripts'}
                      </>
                    )}
                  </p>
                </div>

                {filteredCards.length === 0 && matchingScripts.length === 0 ? (
                  <div className="rounded-2xl bg-white p-8 text-center shadow-[0_2px_12px_rgba(15,23,42,0.05)] border border-slate-200/70">
                    <p className="text-base font-semibold text-slate-900">
                      Nenhuma dúvida encontrada para &ldquo;{searchQuery.trim()}&rdquo;.
                    </p>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Tente termos como DAS, teto, desenquadramento, reenquadramento, dívida, 1573,
                      Regularize, nota fiscal, nanoempreendedor ou empregados.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1D63FF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#154FD1] transition-colors cursor-pointer"
                    >
                      Limpar busca
                    </button>
                  </div>
                ) : (
                  <>
                    {filteredCards.length > 0 && (
                      <div className="space-y-3.5">
                        {filteredCards.map((card) => (
                          <GuideCard
                            key={card.id}
                            card={card}
                            isExpanded={expandedCardId === card.id}
                            onToggleExpand={handleToggleExpand}
                            isFavorite={favorites.includes(card.id)}
                            onToggleFavorite={toggleFavorite}
                            onMarkAccessed={markAccessed}
                            onNavigateCategory={(cat) => handleSelectCategory(cat)}
                          />
                        ))}
                      </div>
                    )}

                    {matchingScripts.length > 0 && (
                      <div className="pt-2">
                        <ScriptsSection scripts={matchingScripts} />
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                      {sectionHeading}
                    </h2>
                    {activeFilter === 'janeiro-2027' && (
                      <p className="mt-0.5 text-sm text-slate-600">
                        Toque em um cartão para abrir o passo a passo e o texto pronto para o
                        cliente.
                      </p>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 tabular-nums">
                    {filteredCards.length} {filteredCards.length === 1 ? 'consulta' : 'consultas'}
                  </p>
                </div>

                {activeFilter === 'favoritos' && filteredCards.length === 0 ? (
                  <div className="rounded-2xl bg-white p-8 text-center shadow-[0_2px_12px_rgba(15,23,42,0.05)] border border-slate-200/70">
                    <p className="text-base font-semibold text-slate-900">
                      Você ainda não salvou favoritos.
                    </p>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Toque no ícone de marcador no canto superior direito de qualquer cartão para
                      deixá-lo salvo neste navegador.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory('janeiro-2027')}
                      className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1D63FF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#154FD1] transition-colors cursor-pointer"
                    >
                      Ver Janeiro 2027
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {filteredCards.map((card) => (
                      <GuideCard
                        key={card.id}
                        card={card}
                        isExpanded={expandedCardId === card.id}
                        onToggleExpand={handleToggleExpand}
                        isFavorite={favorites.includes(card.id)}
                        onToggleFavorite={toggleFavorite}
                        onMarkAccessed={markAccessed}
                        onNavigateCategory={(cat) => handleSelectCategory(cat)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Seção 2: Calculadoras */}
          {!isSearching && (
            <section
              id="secao-calculadoras"
              className="scroll-mt-6 border-t border-slate-200/80 pt-10"
            >
              <CalculatorsSection />
            </section>
          )}

          {/* Seção 3: Scripts de WhatsApp */}
          {!isSearching && (
            <section
              id="secao-scripts"
              className="scroll-mt-6 border-t border-slate-200/80 pt-10"
            >
              <ScriptsSection />
            </section>
          )}

          {/* Seção 4: Calendário 2027 completo */}
          {!isSearching && (
            <section
              id="secao-calendario"
              className="scroll-mt-6 border-t border-slate-200/80 pt-10"
            >
              <CalendarSection onOpenCard={handleOpenCard} />
            </section>
          )}
        </main>

        {/* Rodapé discreto */}
        <footer className="mt-10 border-t border-slate-200/80 bg-white/70">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5">
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {FOOTER_DISCLAIMER}
            </p>
          </div>
        </footer>
      </div>

      {/* Barra de navegação inferior fixa no celular */}
      <nav
        aria-label="Navegação rápida"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md print:hidden"
      >
        <div className="grid grid-cols-4 h-16">
          {(
            [
              { id: 'consultas', label: 'Consultas', Icon: BookOpen },
              { id: 'calculadoras', label: 'Calculadoras', Icon: Calculator },
              { id: 'scripts', label: 'Scripts', Icon: MessageSquare },
              { id: 'calendario', label: 'Calendário', Icon: Calendar },
            ] as const
          ).map(({ id, label, Icon }) => {
            const isActive = activeMobileTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleMobileNav(id)}
                aria-current={isActive ? 'location' : undefined}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  isActive ? 'text-[#1D63FF]' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modal de prévia e download do e-book em PDF */}
      <EbookPreviewModal isOpen={ebookModalOpen} onClose={() => setEbookModalOpen(false)} />

      {/* Versão limpa para impressão / PDF */}
      <PrintGuideView />
    </>
  );
}
