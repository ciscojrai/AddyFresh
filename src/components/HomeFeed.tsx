import React, { useState, useRef, useCallback, useMemo } from 'react';
import { EventItem, FestivalVideo, StreetViewTarget } from '../types';
import {
  Share2,
  Heart,
  Menu,
  Compass,
  RefreshCw,
  Radio,
  CheckCircle2,
  Sparkles,
  Play,
  Pause,
  SkipForward,
  Film,
  Camera,
  Layers,
  X,
  Volume2,
} from 'lucide-react';
import { FESTIVAL_VIDEOS } from '../data/festivalVideos';
import { safeShare } from '../utils/share';
import { useHaptic } from '../hooks/useHaptic';

interface HomeFeedProps {
  events: EventItem[];
  videos?: FestivalVideo[];
  selectedEvent: EventItem | null;
  likedEventIds: Set<string>;
  onSelectEvent: (event: EventItem) => void;
  onToggleLike: (e: React.MouseEvent, event: EventItem) => void;
  onOpenStreetView: (target: StreetViewTarget) => void;
  onRefresh?: () => Promise<{ count: number; events: EventItem[] } | void>;
}

const PULL_THRESHOLD = 52;
const MAX_PULL = 82;

export const HomeFeed: React.FC<HomeFeedProps> = ({
  events,
  videos = FESTIVAL_VIDEOS,
  selectedEvent,
  likedEventIds,
  onSelectEvent,
  onToggleLike,
  onOpenStreetView,
  onRefresh,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    checkPullThresholdHaptic,
    resetPullHaptic,
    triggerPullRefresh,
    triggerPullSuccess,
    triggerGlobePinLight,
    triggerNav,
  } = useHaptic();

  // Pull-to-refresh state
  const [pullDistance, setPullDistance] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshSuccess, setRefreshSuccess] = useState(false);

  // Stream filter: 'all' | 'videos' | 'photos' | 'live'
  const [streamFilter, setStreamFilter] = useState<'all' | 'videos' | 'photos' | 'live'>('all');

  // Video playback & "Play Through" state
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [isPlayThroughActive, setIsPlayThroughActive] = useState<boolean>(false);
  const [likedVideoIds, setLikedVideoIds] = useState<Set<string>>(new Set(['vid-1']));

  // Tracking refs for pull-to-refresh
  const startYRef = useRef<number | null>(null);
  const canPullRef = useRef(false);
  const isPointerDownRef = useRef(false);

  // Trigger server fetch and update state
  const executeRefresh = useCallback(async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setPullDistance(52);
    triggerPullRefresh();

    try {
      if (onRefresh) {
        await onRefresh();
      } else {
        await new Promise((r) => setTimeout(r, 800));
      }

      setRefreshSuccess(true);
      triggerPullSuccess();
      setTimeout(() => {
        setRefreshSuccess(false);
        setIsRefreshing(false);
        setPullDistance(0);
      }, 1000);
    } catch (err) {
      console.warn('Pull-to-refresh execution error:', err);
      setIsRefreshing(false);
      setPullDistance(0);
    }
  }, [isRefreshing, onRefresh, triggerPullRefresh, triggerPullSuccess]);

  // Touch handlers for pull to refresh
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isRefreshing) return;
    const scrollPos = containerRef.current?.scrollTop ?? 0;
    if (scrollPos <= 2) {
      canPullRef.current = true;
      startYRef.current = e.touches[0].clientY;
    } else {
      canPullRef.current = false;
      startYRef.current = null;
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canPullRef.current || startYRef.current === null || isRefreshing) return;
    const currentY = e.touches[0].clientY;
    const deltaY = currentY - startYRef.current;

    if (deltaY > 0) {
      const distance = Math.min(deltaY * 0.44, MAX_PULL);
      setPullDistance(distance);
      setIsPulling(true);

      if (distance >= PULL_THRESHOLD) {
        checkPullThresholdHaptic(distance, PULL_THRESHOLD);
      } else {
        resetPullHaptic();
      }

      if (e.cancelable && distance > 10) {
        e.preventDefault();
      }
    }
  };

  const handleTouchEnd = () => {
    if (!canPullRef.current || startYRef.current === null || isRefreshing) {
      startYRef.current = null;
      canPullRef.current = false;
      return;
    }

    if (pullDistance >= PULL_THRESHOLD) {
      executeRefresh();
    } else {
      setPullDistance(0);
      setIsPulling(false);
    }

    startYRef.current = null;
    canPullRef.current = false;
    resetPullHaptic();
  };

  // Mouse handlers for desktop pull-to-refresh
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isRefreshing) return;
    const scrollPos = containerRef.current?.scrollTop ?? 0;
    if (scrollPos <= 2) {
      isPointerDownRef.current = true;
      startYRef.current = e.clientY;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current || startYRef.current === null || isRefreshing) return;
    const deltaY = e.clientY - startYRef.current;
    if (deltaY > 0) {
      const distance = Math.min(deltaY * 0.38, MAX_PULL);
      setPullDistance(distance);
      setIsPulling(true);
      if (distance >= PULL_THRESHOLD) {
        checkPullThresholdHaptic(distance, PULL_THRESHOLD);
      } else {
        resetPullHaptic();
      }
    }
  };

  const handleMouseUp = () => {
    if (!isPointerDownRef.current || startYRef.current === null) return;
    isPointerDownRef.current = false;
    if (pullDistance >= PULL_THRESHOLD && !isRefreshing) {
      executeRefresh();
    } else {
      setPullDistance(0);
      setIsPulling(false);
    }
    startYRef.current = null;
    resetPullHaptic();
  };

  // Combined stream: Still photos and videos together in one continuous stream
  const combinedStream = useMemo(() => {
    type StreamEntry =
      | { kind: 'photo'; item: EventItem }
      | { kind: 'video'; item: FestivalVideo };

    const entries: StreamEntry[] = [];
    let videoIndex = 0;

    events.forEach((ev, i) => {
      entries.push({ kind: 'photo', item: ev });

      // Interleave a festival video after every 2 photos
      if ((i + 1) % 2 === 0 && videoIndex < videos.length) {
        entries.push({ kind: 'video', item: videos[videoIndex] });
        videoIndex++;
      }
    });

    // Append remaining videos if any
    while (videoIndex < videos.length) {
      entries.push({ kind: 'video', item: videos[videoIndex] });
      videoIndex++;
    }

    // Filter according to active tab
    return entries.filter((entry) => {
      if (streamFilter === 'videos') return entry.kind === 'video';
      if (streamFilter === 'photos') return entry.kind === 'photo';
      if (streamFilter === 'live') {
        if (entry.kind === 'photo') {
          return entry.item.tags?.includes('#LiveNow') || entry.item.date.toLowerCase().includes('live');
        }
        return true;
      }
      return true;
    });
  }, [events, videos, streamFilter]);

  // Handle Play Through advancing
  const handlePlayNextVideo = () => {
    triggerGlobePinLight();
    const currentIndex = videos.findIndex((v) => v.id === playingVideoId);
    const nextIndex = (currentIndex + 1) % videos.length;
    setPlayingVideoId(videos[nextIndex].id);
  };

  const togglePlayThrough = () => {
    triggerGlobePinLight();
    if (!isPlayThroughActive) {
      setIsPlayThroughActive(true);
      if (!playingVideoId && videos.length > 0) {
        setPlayingVideoId(videos[0].id);
      }
    } else {
      setIsPlayThroughActive(false);
    }
  };

  const handleToggleVideoLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    triggerGlobePinLight();
    setLikedVideoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className="flex-1 w-full h-full overflow-y-auto px-4 py-3 space-y-4 scrollbar-none select-none bg-[#030712]"
    >
      {/* 1. PULL-TO-REFRESH VISUAL INDICATOR */}
      <div
        className="w-full flex items-center justify-center overflow-hidden transition-all duration-200 pointer-events-none"
        style={{
          height: `${pullDistance}px`,
          opacity: pullDistance > 0 ? Math.min(pullDistance / 35, 1) : 0,
        }}
      >
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-yellow-500/40 text-yellow-300 text-xs font-mono font-medium shadow-lg backdrop-blur-md">
          {refreshSuccess ? (
            <>
              <CheckCircle2 size={13} className="text-emerald-400 animate-bounce" />
              <span className="text-emerald-300">Updated stream</span>
            </>
          ) : isRefreshing ? (
            <>
              <RefreshCw size={13} className="animate-spin text-yellow-400" />
              <span>Fetching live photos & clips...</span>
            </>
          ) : pullDistance >= PULL_THRESHOLD ? (
            <>
              <Sparkles size={13} className="text-yellow-400 animate-pulse" />
              <span>Release to refresh</span>
            </>
          ) : (
            <>
              <RefreshCw size={13} className="text-slate-400" />
              <span>Pull to sync feed</span>
            </>
          )}
        </div>
      </div>

      {/* 2. UNIFIED STREAM CONTROLS: Filter tabs + Play-Through toggle */}
      <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-900">
        {/* Stream Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <button
            onClick={() => {
              triggerNav();
              setStreamFilter('all');
            }}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
              streamFilter === 'all'
                ? 'bg-yellow-400 text-slate-950 shadow-[0_0_12px_rgba(250,204,21,0.5)]'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Photos & Videos
          </button>

          <button
            onClick={() => {
              triggerNav();
              setStreamFilter('videos');
            }}
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
              streamFilter === 'videos'
                ? 'bg-yellow-400 text-slate-950 shadow-[0_0_12px_rgba(250,204,21,0.5)]'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <Film size={11} />
            <span>Videos</span>
          </button>

          <button
            onClick={() => {
              triggerNav();
              setStreamFilter('photos');
            }}
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
              streamFilter === 'photos'
                ? 'bg-yellow-400 text-slate-950 shadow-[0_0_12px_rgba(250,204,21,0.5)]'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <Camera size={11} />
            <span>Photos</span>
          </button>

          <button
            onClick={() => {
              triggerNav();
              setStreamFilter('live');
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
              streamFilter === 'live'
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.5)]'
                : 'bg-slate-900 text-cyan-400/80 hover:text-cyan-300 border border-slate-800'
            }`}
          >
            <Radio size={11} />
            <span>Live Now</span>
          </button>
        </div>

        {/* Play-Through Toggle Button */}
        <button
          onClick={togglePlayThrough}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold transition-all duration-200 cursor-pointer shrink-0 active:scale-95 ${
            isPlayThroughActive
              ? 'bg-amber-500 text-slate-950 shadow-[0_0_14px_rgba(245,158,11,0.6)] animate-pulse'
              : 'bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/40'
          }`}
          title={isPlayThroughActive ? 'Playing through video stream' : 'Enable auto play-through'}
        >
          <Play size={11} className="fill-current" />
          <span>{isPlayThroughActive ? 'Playing Through' : 'Play Through'}</span>
        </button>
      </div>

      {/* 3. ACTIVE PLAY-THROUGH BANNER (When continuous stream is on) */}
      {isPlayThroughActive && (
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-yellow-950/60 to-amber-950/40 border border-yellow-500/50 shadow-md animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping" />
            <div className="text-xs">
              <span className="font-bold text-yellow-300">Continuous Stream:</span>
              <span className="text-slate-300 font-mono text-[11px] ml-1.5">
                Photos & festival videos playing through
              </span>
            </div>
          </div>
          <button
            onClick={handlePlayNextVideo}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
            title="Next video"
          >
            <span>Next</span>
            <SkipForward size={11} />
          </button>
        </div>
      )}

      {/* 4. COMBINED EVENT STREAM (Photos & Videos Together) */}
      {combinedStream.map((entry, index) => {
        // --- CASE A: FESTIVAL VIDEO ENTRY ---
        if (entry.kind === 'video') {
          const vid = entry.item;
          const isLiked = likedVideoIds.has(vid.id);
          const isPlaying = playingVideoId === vid.id;

          return (
            <div
              key={`vid-${vid.id}-${index}`}
              className={`group relative rounded-2xl bg-[#0c1222] border transition-all duration-200 overflow-hidden shadow-lg ${
                isPlaying
                  ? 'border-yellow-400 ring-1 ring-yellow-400/50 shadow-yellow-950/40'
                  : 'border-slate-800/80 hover:border-yellow-400/50 hover:shadow-xl'
              }`}
            >
              {/* Video Player or Thumbnail */}
              <div className="relative w-full h-48 bg-slate-900 overflow-hidden">
                {isPlaying ? (
                  <div className="relative w-full h-full bg-black">
                    <iframe
                      src={`https://www.youtube.com/embed/${vid.youtubeId}?autoplay=1`}
                      title={vid.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                    <button
                      onClick={() => setPlayingVideoId(null)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-white hover:bg-black transition-colors z-20 cursor-pointer"
                      title="Close player"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => {
                      triggerGlobePinLight();
                      setPlayingVideoId(vid.id);
                    }}
                    className="relative w-full h-full cursor-pointer group"
                  >
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors" />

                    {/* Prominent Play Button Badge */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-11 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-[0_0_24px_rgba(250,204,21,0.6)] group-hover:scale-110 transition-transform">
                        <Play size={20} className="fill-slate-950 text-slate-950 ml-0.5" />
                      </div>
                    </div>

                    {/* Video Badge on Top Left */}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 border border-yellow-400 text-yellow-300 text-[10px] font-bold tracking-wider uppercase shadow-lg backdrop-blur-md">
                      <Film size={11} className="text-yellow-400" />
                      <span>Video Stream</span>
                    </div>

                    {/* Duration badge */}
                    {vid.duration && (
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/80 text-[11px] font-mono font-semibold text-slate-200">
                        {vid.duration}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Video Content Details */}
              <div className="p-3.5 space-y-2">
                <h2 className="text-[15px] font-bold text-slate-100 tracking-tight leading-snug group-hover:text-yellow-300 transition-colors">
                  {vid.title}
                </h2>

                {/* Location, Date & Action Icons */}
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span>{vid.location}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span className="text-yellow-400 font-semibold">{vid.date}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        safeShare({ title: vid.title, text: `${vid.title} · ${vid.location}`, url: window.location.href });
                      }}
                      className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer p-1"
                      title="Share clip"
                    >
                      <Share2 size={16} />
                    </button>

                    <button
                      onClick={(e) => handleToggleVideoLike(e, vid.id)}
                      className="transition-transform active:scale-125 cursor-pointer p-1"
                      title={isLiked ? 'Unlike' : 'Like'}
                    >
                      <Heart
                        size={17}
                        className={
                          isLiked
                            ? 'fill-rose-500 text-rose-500 stroke-rose-500'
                            : 'text-slate-400 hover:text-rose-400'
                        }
                      />
                    </button>
                  </div>
                </div>

                {/* Tags and Street View button */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400 flex-wrap">
                    {vid.tags?.map((tag) => (
                      <span key={tag} className="hover:text-slate-200 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Street View Action Button for Video Venue */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenStreetView({
                        title: vid.title,
                        location: vid.location,
                        lat: vid.lat || 51.0914,
                        lng: vid.lng || 4.3686,
                      });
                    }}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-yellow-500/50 text-yellow-300 text-xs font-medium hover:bg-yellow-950/40 hover:border-yellow-400 transition-colors shadow-sm cursor-pointer"
                    title="Open 360 Street View"
                  >
                    <Compass size={13} className="text-yellow-400" />
                    <span>Street View</span>
                  </button>
                </div>
              </div>
            </div>
          );
        }

        // --- CASE B: STILL PHOTO EVENT ENTRY ---
        const ev = entry.item;
        const isLiked = likedEventIds.has(ev.id);
        const isSelected = selectedEvent?.id === ev.id;
        const isLiveItem = ev.tags?.includes('#LiveNow') || ev.date.toLowerCase().includes('live');

        return (
          <div
            key={`ev-${ev.id}-${index}`}
            onClick={() => onSelectEvent(ev)}
            className={`group relative rounded-2xl bg-[#0c1222] border transition-all duration-200 overflow-hidden cursor-pointer shadow-lg ${
              isSelected
                ? 'border-cyan-400 ring-1 ring-cyan-400/50 shadow-cyan-950/40'
                : 'border-slate-800/80 hover:border-slate-700 hover:shadow-xl'
            }`}
          >
            {/* Event Photo / Visual Canvas */}
            <div className="relative w-full h-48 bg-slate-900 overflow-hidden">
              <img
                src={ev.image}
                alt={ev.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1222] via-transparent to-black/20" />

              {/* LIVE BROADCAST BADGE */}
              {isLiveItem ? (
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 border border-cyan-400 text-cyan-300 text-[10px] font-bold tracking-wider uppercase shadow-lg backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                  <Radio size={11} className="text-cyan-400" />
                  <span>Live Stream</span>
                </div>
              ) : (
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 border border-slate-700/80 text-slate-300 text-[10px] font-bold tracking-wider uppercase shadow-lg backdrop-blur-md">
                  <Camera size={11} className="text-slate-400" />
                  <span>Photo Discovery</span>
                </div>
              )}
            </div>

            {/* Event Content Details */}
            <div className="p-3.5 space-y-2">
              <h2 className="text-[15px] font-bold text-slate-100 tracking-tight leading-snug group-hover:text-cyan-300 transition-colors">
                {ev.title}
              </h2>

              {/* Row 2: Location & Date + Action Icons */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <span>
                    {ev.city}, {ev.country}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className={isLiveItem ? 'text-cyan-400 font-semibold' : ''}>{ev.date}</span>
                </div>

                {/* Action Icons */}
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectEvent(ev);
                    }}
                    className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer p-1"
                    title="Menu details"
                  >
                    <Menu size={16} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      safeShare({ title: ev.title, text: ev.description, url: window.location.href });
                    }}
                    className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer p-1"
                    title="Share event"
                  >
                    <Share2 size={16} />
                  </button>

                  <button
                    onClick={(e) => onToggleLike(e, ev)}
                    className="transition-transform active:scale-125 cursor-pointer p-1"
                    title={isLiked ? 'Unlike' : 'Like'}
                  >
                    <Heart
                      size={17}
                      className={
                        isLiked
                          ? 'fill-rose-500 text-rose-500 stroke-rose-500'
                          : 'text-slate-400 hover:text-rose-400'
                      }
                    />
                  </button>
                </div>
              </div>

              {/* Row 3: Tags + Street View Action Button */}
              <div className="flex items-center justify-between pt-1">
                {/* Tags */}
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  {ev.tags?.map((tag) => (
                    <span key={tag} className="hover:text-slate-200 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Street View Action Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenStreetView({
                      title: ev.title,
                      location: `${ev.venue ? `${ev.venue}, ` : ''}${ev.city}, ${ev.country}`,
                      lat: ev.lat,
                      lng: ev.lng,
                    });
                  }}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-cyan-500/50 text-cyan-300 text-xs font-medium hover:bg-cyan-950/40 hover:border-cyan-400 transition-colors shadow-sm cursor-pointer"
                  title="Open 360 Street View"
                >
                  <Compass size={13} className="text-cyan-400" />
                  <span>Street View</span>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
