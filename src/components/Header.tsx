import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Bookmark, Menu, Play, Search, X } from 'lucide-react';
import type { Creator, Video } from '../types/streamly';
import { CreatorAvatar } from './CreatorAvatar';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: (query: string) => void;
  onGoHome: () => void;
  onToggleSidebar: () => void;
  onSelectVideo: (videoId: string) => void;
  onSelectCreator: (creatorId: string) => void;
  onOpenSubscriptions: () => void;
  videos: Video[];
  creators: Creator[];
  savedCount: number;
}

export function Header({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onGoHome,
  onToggleSidebar,
  onSelectVideo,
  onSelectCreator,
  onOpenSubscriptions,
  videos,
  creators,
  savedCount,
}: HeaderProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mobileSearchOpen) {
      mobileInputRef.current?.focus();
    }
  }, [mobileSearchOpen]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const trimmed = searchQuery.trim().toLowerCase();
  const matchingCreators = trimmed
    ? creators
        .filter(
          (c) =>
            c.name.toLowerCase().includes(trimmed) ||
            c.handle.toLowerCase().includes(trimmed)
        )
        .slice(0, 3)
    : [];

  const matchingVideos = trimmed
    ? videos
        .filter(
          (v) =>
            v.title.toLowerCase().includes(trimmed) ||
            v.category.toLowerCase().includes(trimmed) ||
            v.tags.some((t) => t.toLowerCase().includes(trimmed))
        )
        .slice(0, 5)
    : [];

  const showSuggestions =
    isFocused && trimmed.length > 0 && (matchingCreators.length > 0 || matchingVideos.length > 0);

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsFocused(false);
    setMobileSearchOpen(false);
    onSearchSubmit(searchQuery.trim());
  }

  return (
    <header className="sticky top-0 z-40 h-14 bg-[#0B0D0F]/95 backdrop-blur-md border-b border-white/[0.08]">
      <div className="h-full px-3 sm:px-5 flex items-center justify-between gap-3 sm:gap-6">
        {/* Expanded search bar on mobile */}
        {mobileSearchOpen ? (
          <form onSubmit={handleFormSubmit} className="flex items-center gap-2 w-full sm:hidden">
            <button
              type="button"
              onClick={() => setMobileSearchOpen(false)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#9CA3AF] hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label="Close search"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="relative flex-1">
              <input
                ref={mobileInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search videos or creators..."
                className="w-full h-10 pl-4 pr-10 rounded-full bg-[#14171A] border border-white/[0.12] text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:outline-none focus:border-[#53FC18]/70"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full text-[#9CA3AF] hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#53FC18] text-[#080A0C]"
              aria-label="Submit search"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>
        ) : (
          <>
            {/* Left: Menu + Brand */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={onToggleSidebar}
                className="min-h-[40px] min-w-[40px] hidden lg:flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-white hover:bg-white/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18]"
                aria-label="Toggle sidebar"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onGoHome}
                className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18] rounded-md py-1"
              >
                <span className="w-7 h-7 rounded-md bg-[#53FC18] flex items-center justify-center text-[#080A0C] shrink-0">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  Streamly
                </span>
              </button>
            </div>

            {/* Center: Search bar (desktop / tablet) */}
            <div ref={containerRef} className="relative hidden sm:block flex-1 max-w-xl mx-auto">
              <form onSubmit={handleFormSubmit} className="relative flex items-center">
                <Search
                  className="pointer-events-none w-4 h-4 text-[#6B7280] absolute left-4"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setIsFocused(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setIsFocused(true);
                  }}
                  placeholder="Search videos, channels, or topics"
                  className="w-full h-10 pl-10 pr-24 rounded-full bg-[#14171A] border border-white/[0.1] text-sm text-[#F3F4F6] placeholder-[#6B7280] transition-colors focus:outline-none focus:border-[#53FC18]/70 focus:bg-[#181C20]"
                  aria-label="Search Streamly"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="absolute right-14 w-7 h-7 flex items-center justify-center rounded-full text-[#9CA3AF] hover:text-white hover:bg-white/[0.08]"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-1 h-8 px-4 rounded-full bg-white/[0.08] hover:bg-[#53FC18] text-xs font-medium text-[#F3F4F6] hover:text-[#080A0C] transition-colors whitespace-nowrap shrink-0"
                >
                  Search
                </button>
              </form>

              {/* Live Search Suggestions */}
              {showSuggestions && (
                <div className="absolute left-0 right-0 mt-2 rounded-xl bg-[#14171A] border border-white/[0.1] shadow-2xl overflow-hidden z-50">
                  {matchingCreators.length > 0 && (
                    <div className="py-2 border-b border-white/[0.06]">
                      <div className="px-4 pb-1 text-xs text-[#6B7280] font-medium">
                        Creators
                      </div>
                      {matchingCreators.map((creator) => (
                        <button
                          key={creator.id}
                          type="button"
                          onClick={() => {
                            setIsFocused(false);
                            onSelectCreator(creator.id);
                          }}
                          className="w-full px-4 py-2 flex items-center gap-3 hover:bg-white/[0.06] text-left transition-colors"
                        >
                          <CreatorAvatar creator={creator} size="sm" showLiveRing />
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-medium text-white truncate">
                              {creator.name}
                            </div>
                            <div className="text-xs text-[#9CA3AF] truncate">
                              {creator.handle}
                            </div>
                          </div>
                          {creator.isLiveNow && (
                            <span className="text-[11px] font-bold uppercase text-[#EF4444]">
                              Live
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {matchingVideos.length > 0 && (
                    <div className="py-2">
                      <div className="px-4 pb-1 text-xs text-[#6B7280] font-medium">
                        Videos
                      </div>
                      {matchingVideos.map((video) => (
                        <button
                          key={video.id}
                          type="button"
                          onClick={() => {
                            setIsFocused(false);
                            onSelectVideo(video.id);
                          }}
                          className="w-full px-4 py-2 flex items-center gap-3 hover:bg-white/[0.06] text-left transition-colors"
                        >
                          <Search className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                          <span className="text-sm text-[#F3F4F6] truncate flex-1">
                            {video.title}
                          </span>
                          <span className="text-xs text-[#6B7280] shrink-0">
                            {video.category}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Mobile search button + Following/Saved action */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setMobileSearchOpen(true)}
                className="sm:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#F3F4F6] hover:bg-white/[0.08] transition-colors"
                aria-label="Open search"
              >
                <Search className="w-5 h-5" />
              </button>

              <PWAInstallButton />

              <button
                type="button"
                onClick={onOpenSubscriptions}
                className="h-9 px-3.5 rounded-full bg-[#14171A] hover:bg-[#1E2228] border border-white/[0.1] text-xs font-medium text-[#F3F4F6] flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18]"
              >
                <Bookmark className="w-3.5 h-3.5 text-[#53FC18]" />
                <span>Saved</span>
                {savedCount > 0 && (
                  <span className="font-mono tabular-nums text-[#9CA3AF]">{savedCount}</span>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
