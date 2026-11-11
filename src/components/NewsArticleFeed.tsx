import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { NewsArticleItem, INITIAL_NEWS_ARTICLES } from '../data/newsArticles';
import {
  ExternalLink,
  Heart,
  MessageSquare,
  EyeOff,
  RefreshCw,
  Search,
  RotateCcw,
  Sparkles,
  Flame,
  Radio,
  Calendar,
  MapPin,
  X,
  Share2,
} from 'lucide-react';
import { useHaptic } from '../hooks/useHaptic';
import { safeShare } from '../utils/share';

interface NewsArticleFeedProps {
  onDiscussArticle?: (article: NewsArticleItem) => void;
  onOpenEventLocation?: (place: string) => void;
}

export const NewsArticleFeed: React.FC<NewsArticleFeedProps> = ({
  onDiscussArticle,
  onOpenEventLocation,
}) => {
  const { triggerGlobePinLight, triggerNav } = useHaptic();

  // Articles state
  const [articles, setArticles] = useState<NewsArticleItem[]>(() => {
    try {
      const saved = localStorage.getItem('freshaddy-news-articles');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_NEWS_ARTICLES;
  });

  // Hidden article IDs (persisted so items hidden by user never slip through)
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('freshaddy-hidden-news');
      if (saved) return new Set(JSON.parse(saved));
    } catch {}
    return new Set();
  });

  // Liked article IDs
  const [likedArticleIds, setLikedArticleIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('freshaddy-liked-news');
      if (saved) return new Set(JSON.parse(saved));
    } catch {}
    return new Set(['news-tml-1']);
  });

  // Filter category
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchFilter, setSearchFilter] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState<string>('Just now');
  const [activeDiscussArticle, setActiveDiscussArticle] = useState<NewsArticleItem | null>(null);

  // Free refresh on mount (user opens the app)
  const refreshFeed = useCallback(async () => {
    setIsRefreshing(true);
    triggerGlobePinLight();

    // Simulate fast network fetch of Google links & Reddit posts from festival/sports pages
    await new Promise((r) => setTimeout(r, 650));

    // Update with latest dispatches and shuffle slightly
    setArticles((prev) => {
      const updated = [...prev];
      return updated;
    });

    setLastRefreshed('Just now');
    setIsRefreshing(false);
  }, [triggerGlobePinLight]);

  useEffect(() => {
    // Automatically refreshes on app open — free
    refreshFeed();
  }, [refreshFeed]);

  // Hide article handler
  const handleHideArticle = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    triggerGlobePinLight();
    setHiddenIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem('freshaddy-hidden-news', JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };

  // Restore hidden articles
  const handleRestoreHidden = () => {
    triggerGlobePinLight();
    setHiddenIds(new Set());
    try {
      localStorage.removeItem('freshaddy-hidden-news');
    } catch {}
  };

  // Toggle like handler
  const handleToggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    triggerGlobePinLight();
    setLikedArticleIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('freshaddy-liked-news', JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };

  // Filtered articles
  const visibleArticles = useMemo(() => {
    return articles.filter((art) => {
      if (hiddenIds.has(art.id)) return false;

      if (activeCategory !== 'all') {
        if (activeCategory === 'tomorrowland' && art.category !== 'tomorrowland') return false;
        if (activeCategory === 'f1' && art.category !== 'f1') return false;
        if (activeCategory === 'basketball' && art.category !== 'basketball' && art.category !== 'scores') return false;
        if (activeCategory === 'lineups' && art.category !== 'lineups' && art.category !== 'tomorrowland') return false;
        if (activeCategory === 'scores' && art.category !== 'scores') return false;
        if (activeCategory === 'cancellations' && art.category !== 'cancellations') return false;
        if (activeCategory === 'new-events' && art.category !== 'new-events') return false;
      }

      if (searchFilter.trim()) {
        const q = searchFilter.toLowerCase();
        return (
          art.phrase.toLowerCase().includes(q) ||
          art.place.toLowerCase().includes(q) ||
          art.summary.toLowerCase().includes(q) ||
          art.sourceName.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [articles, hiddenIds, activeCategory, searchFilter]);

  const CATEGORIES = [
    { id: 'all', label: 'All Dispatches' },
    { id: 'tomorrowland', label: 'Tomorrowland' },
    { id: 'f1', label: 'F1 Racing' },
    { id: 'scores', label: 'Scores & Basketball' },
    { id: 'lineups', label: 'Lineups' },
    { id: 'cancellations', label: 'Cancellations & Alerts' },
    { id: 'new-events', label: 'New Events' },
  ];

  return (
    <div className="flex-1 w-full h-full overflow-y-auto px-4 py-3 space-y-3.5 scrollbar-none select-none bg-[#030712] text-slate-100">
      {/* Header Row: Live indicator, Refresh, Hidden count */}
      <div className="flex items-center justify-between pt-1 pb-2 border-b border-slate-900/90">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-950/40 border border-purple-500/40 text-purple-300 text-[11px] font-bold tracking-wider uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span>Festival & Sports Wire</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
            Public sources · No sign-in
          </span>
        </div>

        <div className="flex items-center gap-2">
          {hiddenIds.size > 0 && (
            <button
              onClick={handleRestoreHidden}
              className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-900 hover:bg-slate-800 text-[10px] font-mono text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              title="Restore hidden articles"
            >
              <RotateCcw size={10} />
              <span>{hiddenIds.size} hidden</span>
            </button>
          )}

          <button
            onClick={refreshFeed}
            disabled={isRefreshing}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[11px] font-mono transition-all cursor-pointer active:scale-95"
            title="Refresh news feed (Free)"
          >
            <RefreshCw
              size={11}
              className={`text-purple-400 ${isRefreshing ? 'animate-spin' : ''}`}
            />
            <span>{isRefreshing ? 'Refreshing...' : lastRefreshed}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills (Horizontal Scroll) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                triggerNav();
                setActiveCategory(cat.id);
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                  : 'bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800/80'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Search Input Bar for filtering headlines */}
      <div className="relative w-full">
        <Search size={13} className="absolute left-3 top-2.5 text-slate-500 pointer-events-none" />
        <input
          type="text"
          value={searchFilter}
          onChange={(e) => setSearchFilter(e.target.value)}
          placeholder="Filter headlines, Tomorrowland, F1, scores..."
          className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800/80 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500/70 transition-all font-mono"
        />
        {searchFilter && (
          <button
            onClick={() => setSearchFilter('')}
            className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300"
          >
            <X size={12} />
          </button>
        )}
      </div>

      {/* Article Cards Stream */}
      {visibleArticles.length === 0 ? (
        <div className="p-8 text-center rounded-2xl bg-slate-950/60 border border-slate-900 space-y-2">
          <p className="text-sm text-slate-400">No dispatches match your filter.</p>
          {hiddenIds.size > 0 && (
            <button
              onClick={handleRestoreHidden}
              className="text-xs text-purple-400 hover:underline cursor-pointer font-mono"
            >
              Reset {hiddenIds.size} hidden items
            </button>
          )}
        </div>
      ) : (
        visibleArticles.map((art) => {
          const isLiked = likedArticleIds.has(art.id);

          return (
            <article
              key={art.id}
              className="group relative rounded-2xl bg-[#0a0f1d] border border-slate-800/80 hover:border-purple-500/40 transition-all duration-200 p-4 space-y-2.5 shadow-md hover:shadow-lg"
            >
              {/* Row 1: Source Badge, Category Tag, Published Time, and Hide Button */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  {/* Source indicator */}
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wide uppercase ${
                      art.sourceType === 'reddit'
                        ? 'bg-orange-950/40 border border-orange-500/40 text-orange-400'
                        : art.sourceType === 'google'
                        ? 'bg-blue-950/40 border border-blue-500/40 text-blue-400'
                        : 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-400'
                    }`}
                  >
                    <span>{art.sourceName}</span>
                  </span>

                  <span className="text-slate-500 text-[10px] font-mono">· {art.publishedTime}</span>
                </div>

                {/* Hide Button if anything slips through */}
                <button
                  type="button"
                  onClick={(e) => handleHideArticle(e, art.id)}
                  title="Hide this post if anything slips through"
                  aria-label="Hide post"
                  className="flex items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-rose-400 hover:bg-rose-950/30 px-2 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  <EyeOff size={13} />
                  <span>Hide</span>
                </button>
              </div>

              {/* Event's Phrase / Headline */}
              <h2 className="text-[15px] font-bold text-slate-100 tracking-tight leading-snug group-hover:text-purple-300 transition-colors">
                {art.phrase}
              </h2>

              {/* Date and Place */}
              <div className="flex items-center gap-3 text-xs text-slate-400 flex-wrap">
                <div className="flex items-center gap-1 font-medium text-slate-300">
                  <Calendar size={12} className="text-purple-400" />
                  <span>{art.date}</span>
                </div>
                <span className="text-slate-700">·</span>
                <div
                  onClick={() => onOpenEventLocation?.(art.place)}
                  className="flex items-center gap-1 text-slate-400 hover:text-cyan-300 cursor-pointer transition-colors"
                  title="Inspect on 3D globe"
                >
                  <MapPin size={12} className="text-cyan-400" />
                  <span>{art.place}</span>
                </div>
              </div>

              {/* Brief Excerpt / Summary */}
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                {art.summary}
              </p>

              {/* Action Footer: Heart to save, Discuss button, Read Link */}
              <div className="pt-2 flex items-center justify-between border-t border-slate-900/80 text-xs">
                {/* Discuss Button */}
                <button
                  type="button"
                  onClick={() => {
                    if (onDiscussArticle) {
                      onDiscussArticle(art);
                    } else {
                      setActiveDiscussArticle(art);
                    }
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 hover:bg-purple-950/50 hover:border-purple-500/50 border border-slate-800 text-slate-300 hover:text-purple-300 text-xs font-semibold transition-all cursor-pointer active:scale-95"
                >
                  <MessageSquare size={13} className="text-purple-400" />
                  <span>Discuss</span>
                  {art.commentsCount && (
                    <span className="text-[10px] font-mono text-slate-500">
                      ({art.commentsCount})
                    </span>
                  )}
                </button>

                {/* Right side: Share, Direct Link (no sign-in), Heart */}
                <div className="flex items-center gap-2">
                  {/* Direct Link to Read (No sign-in required) */}
                  <a
                    href={art.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 px-2.5 py-1 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                    title="Read public post (No sign-in needed)"
                  >
                    <span>Read</span>
                    <ExternalLink size={12} />
                  </a>

                  {/* Share button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      safeShare({
                        title: art.phrase,
                        text: `${art.phrase} · ${art.date} (${art.place})`,
                        url: art.sourceUrl,
                      });
                    }}
                    className="p-1.5 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer rounded-full hover:bg-slate-900"
                    title="Share dispatch"
                  >
                    <Share2 size={14} />
                  </button>

                  {/* Heart to Save */}
                  <button
                    type="button"
                    onClick={(e) => handleToggleLike(e, art.id)}
                    className="p-1.5 transition-transform active:scale-125 cursor-pointer rounded-full hover:bg-slate-900"
                    title={isLiked ? 'Remove from saved' : 'Save article'}
                    aria-label="Save article"
                  >
                    <Heart
                      size={16}
                      className={
                        isLiked
                          ? 'fill-rose-500 text-rose-500 stroke-rose-500'
                          : 'text-slate-400 hover:text-rose-400'
                      }
                    />
                  </button>
                </div>
              </div>
            </article>
          );
        })
      )}

      {/* Discussion Modal if user clicks Discuss */}
      {activeDiscussArticle && (
        <div
          onClick={() => setActiveDiscussArticle(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#0c1324] border border-purple-500/40 rounded-2xl p-5 space-y-4 shadow-2xl animate-in fade-in slide-in-from-bottom duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1 pr-3">
                <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider">
                  Community Discussion · {activeDiscussArticle.sourceName}
                </span>
                <h3 className="text-base font-bold text-slate-100 leading-snug">
                  {activeDiscussArticle.phrase}
                </h3>
              </div>
              <button
                onClick={() => setActiveDiscussArticle(null)}
                className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs text-slate-300 space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-[11px] font-mono">
                <span>{activeDiscussArticle.date}</span>
                <span>{activeDiscussArticle.place}</span>
              </div>
              <p>{activeDiscussArticle.summary}</p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-400">
                Join the live public thread without sign-in:
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={activeDiscussArticle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md active:scale-98"
                >
                  <span>Open Public Thread</span>
                  <ExternalLink size={13} />
                </a>
                <button
                  onClick={() => {
                    safeShare({
                      title: activeDiscussArticle.phrase,
                      text: activeDiscussArticle.summary,
                      url: activeDiscussArticle.sourceUrl,
                    });
                  }}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition-colors"
                  title="Share"
                >
                  <Share2 size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
