import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, Clock, Printer, Search, X } from 'lucide-react';
import { CalculatorsSection } from './components/CalculatorsSection';
import { CalendarSection } from './components/CalendarSection';
import { EbookPreviewModal } from './components/EbookPreviewModal';
import { GuideCard } from './components/GuideCard';
import { PrintGuideView } from './components/PrintGuideView';
import { ScriptsSection } from './components/ScriptsSection';
import {
  APP_SUBTITLE,
  APP_TITLE,
  CATEGORIES,
  FOOTER_DISCLAIMER,
  GUIDE_CARDS,
  WHATSAPP_SCRIPTS,
} from './data/guideData';
import type { CategoryId } from './types/guide';

const FAVORITES_KEY = 'mei2027_favoritos_v1';
const RECENT_KEY = 'mei2027_recentes_v1';
const MAX_RECENT = 5;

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
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'favoritos' | 'todos'>(
    'janeiro-2027'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadStringArray(FAVORITES_KEY) : []
  );
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadStringArray(RECENT_KEY) : []
  );
  const [ebookModalOpen, setEbookModalOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const contentTopRef = useRef<HTMLDivElement>(null);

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

    if (activeCategory === 'todos') return GUIDE_CARDS;
    if (activeCategory === 'favoritos') {
      return GUIDE_CARDS.filter((card) => favorites.includes(card.id));
    }
    if (
      activeCategory === 'calculadoras' ||
      activeCategory === 'scripts' ||
      activeCategory === 'calendario'
    ) {
      return [];
    }
    return GUIDE_CARDS.filter((card) => card.categories.includes(activeCategory));
  }, [activeCategory, favorites, isSearching, normalizedQuery]);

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

  const handleSelectCategory = useCallback((cat: CategoryId | 'favoritos' | 'todos') => {
    setSearchQuery('');
    setActiveCategory(cat);
    if (contentTopRef.current) {
      const top = contentTopRef.current.getBoundingClientRect().top + window.scrollY - 24;
      if (window.scrollY > top + 80) {
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }
  }, []);

  const handleOpenCard = useCallback(
    (cardId: string) => {
      const card = GUIDE_CARDS.find((c) => c.id === cardId);
      if (!card) return;
      setSearchQuery('');
      setActiveCategory(card.categories[0]);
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

  const activeCategoryLabel = useMemo(() => {
    if (activeCategory === 'todos') return 'Todas as consultas';
    if (activeCategory === 'favoritos') return 'Favoritos salvos';
    return CATEGORIES.find((c) => c.id === activeCategory)?.label ?? '';
  }, [activeCategory]);

  return (
    <>
      <div className="min-h-screen bg-[#F7FAFF] text-[#111827] print:hidden flex flex-col">
        {/* Cabeçalho principal */}
        <header className="bg-white border-b border-slate-200/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 sm:py-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 text-balance">
                  {APP_TITLE}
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

            {/* Busca grande no topo */}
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
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Busque a dúvida: DAS, desenquadramento, nota..."
                  className="w-full min-h-[54px] rounded-2xl border border-slate-300 bg-[#F7FAFF] pl-12 pr-12 text-base font-medium text-slate-900 shadow-xs transition-colors placeholder:text-slate-500 hover:border-[#1D63FF]/50 focus:border-[#1D63FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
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
        <nav
          aria-label="Categorias do guia"
          className="bg-white/90 border-b border-slate-200/70"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const isActive = !isSearching && activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleSelectCategory(category.id)}
                    aria-pressed={isActive}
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
                aria-pressed={!isSearching && activeCategory === 'favoritos'}
                className={`inline-flex min-h-[42px] items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  !isSearching && activeCategory === 'favoritos'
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
                aria-pressed={!isSearching && activeCategory === 'todos'}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  !isSearching && activeCategory === 'todos'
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
        <main ref={contentTopRef} className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-6 sm:py-8">
          {/* Últimos acessos discretos (localStorage) */}
          {!isSearching && recentCards.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 border-b border-slate-200/70 pb-3">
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

          {/* Resultados da busca em tempo real */}
          {isSearching ? (
            <div className="space-y-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  Resultados para &ldquo;{searchQuery.trim()}&rdquo;
                </h2>
                <p className="text-sm text-slate-600 tabular-nums">
                  {filteredCards.length}{' '}
                  {filteredCards.length === 1 ? 'cartão' : 'cartões'}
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
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                      {filteredCards.map((card) => (
                        <GuideCard
                          key={card.id}
                          card={card}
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
          ) : activeCategory === 'calculadoras' ? (
            <CalculatorsSection />
          ) : activeCategory === 'scripts' ? (
            <ScriptsSection />
          ) : activeCategory === 'calendario' ? (
            <CalendarSection onOpenCard={handleOpenCard} />
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {activeCategoryLabel}
                </h2>
                <p className="text-sm text-slate-500 tabular-nums">
                  {filteredCards.length}{' '}
                  {filteredCards.length === 1 ? 'consulta' : 'consultas'}
                </p>
              </div>

              {activeCategory === 'favoritos' && filteredCards.length === 0 ? (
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
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                  {filteredCards.map((card) => (
                    <GuideCard
                      key={card.id}
                      card={card}
                      isFavorite={favorites.includes(card.id)}
                      onToggleFavorite={toggleFavorite}
                      onMarkAccessed={markAccessed}
                      onNavigateCategory={(cat) => handleSelectCategory(cat)}
                    />
                  ))}
                </div>
              )}

              {/* Atalhos rápidos discretos no rodapé da lista */}
              {activeCategory === 'janeiro-2027' && (
                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
                  <span>Precisa simular um cliente ou copiar uma mensagem?</span>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectCategory('calculadoras')}
                      className="min-h-[40px] font-semibold text-[#1D63FF] hover:underline underline-offset-2 cursor-pointer"
                    >
                      Abrir Calculadoras
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory('scripts')}
                      className="min-h-[40px] font-semibold text-[#1D63FF] hover:underline underline-offset-2 cursor-pointer"
                    >
                      Ver Scripts de WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory('calendario')}
                      className="min-h-[40px] font-semibold text-[#1D63FF] hover:underline underline-offset-2 cursor-pointer"
                    >
                      Ver Calendário 2027
                    </button>
                  </div>
                </div>
              )}
            </div>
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

      {/* Modal de prévia e download do e-book em PDF */}
      <EbookPreviewModal isOpen={ebookModalOpen} onClose={() => setEbookModalOpen(false)} />

      {/* Versão limpa para impressão / PDF */}
      <PrintGuideView />
    </>
  );
}
