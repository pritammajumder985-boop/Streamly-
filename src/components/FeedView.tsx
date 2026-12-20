import { Compass, Play, Radio, SearchX, Users } from 'lucide-react';
import type { Creator, NavSection, Video, VideoCategory } from '../types/streamly';
import { formatViews, VIDEO_CATEGORIES } from '../data/demoData';
import { CategoryBar } from './CategoryBar';
import { CreatorAvatar, VerifiedBadge } from './CreatorAvatar';
import { ThumbnailArt } from './ThumbnailArt';
import { VideoCard } from './VideoCard';

interface FeedViewProps {
  section: NavSection;
  videos: Video[];
  creators: Creator[];
  selectedCategory: VideoCategory;
  subscribedIds: string[];
  savedVideoIds: string[];
  searchQuery?: string;
  onSelectCategory: (category: VideoCategory) => void;
  onOpenVideo: (videoId: string) => void;
  onOpenCreator: (creatorId: string) => void;
  onToggleSubscribe: (creatorId: string) => void;
  onClearSearch?: () => void;
  onNavigateSection: (section: NavSection) => void;
}

export function FeedView({
  section,
  videos,
  creators,
  selectedCategory,
  subscribedIds,
  savedVideoIds,
  searchQuery,
  onSelectCategory,
  onOpenVideo,
  onOpenCreator,
  onToggleSubscribe,
  onClearSearch,
  onNavigateSection,
}: FeedViewProps) {
  function findCreator(creatorId: string): Creator {
    return creators.find((c) => c.id === creatorId) ?? creators[0];
  }

  // Search results view
  if (searchQuery && searchQuery.trim().length > 0) {
    const q = searchQuery.trim().toLowerCase();
    const matchedCreators = creators.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.bio.toLowerCase().includes(q)
    );
    const matchedVideos = videos.filter((v) => {
      const creator = findCreator(v.creatorId);
      return (
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.tags.some((t) => t.toLowerCase().includes(q)) ||
        creator.name.toLowerCase().includes(q)
      );
    });

    return (
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-white/[0.08]">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              Results for &ldquo;{searchQuery.trim()}&rdquo;
            </h1>
            <p className="mt-1 text-sm text-[#9CA3AF] tabular-nums">
              {matchedCreators.length}{' '}
              {matchedCreators.length === 1 ? 'creator' : 'creators'} ·{' '}
              {matchedVideos.length} {matchedVideos.length === 1 ? 'video' : 'videos'}
            </p>
          </div>
          {onClearSearch && (
            <button
              type="button"
              onClick={onClearSearch}
              className="text-sm text-[#53FC18] hover:underline w-fit"
            >
              Clear search
            </button>
          )}
        </div>

        {matchedCreators.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Creators</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchedCreators.map((creator) => {
                const isSub = subscribedIds.includes(creator.id);
                return (
                  <div
                    key={creator.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-[#14171A] border border-white/[0.08]"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenCreator(creator.id)}
                      className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18]"
                    >
                      <CreatorAvatar creator={creator} size="lg" showLiveRing />
                    </button>
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onOpenCreator(creator.id)}
                        className="inline-flex items-center gap-1.5 text-base font-semibold text-white hover:text-[#53FC18] transition-colors max-w-full"
                      >
                        <span className="truncate">{creator.name}</span>
                        {creator.verified && <VerifiedBadge />}
                      </button>
                      <div className="text-xs text-[#9CA3AF] tabular-nums truncate">
                        {creator.handle} · {formatViews(creator.subscribers)} subscribers
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSubscribe(creator.id)}
                      className={`h-9 px-3.5 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                        isSub
                          ? 'bg-[#1E2228] text-white border border-white/[0.12]'
                          : 'bg-[#53FC18] text-[#080A0C] hover:bg-[#45DA12]'
                      }`}
                    >
                      {isSub ? 'Subscribed' : 'Subscribe'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {matchedVideos.length > 0 ? (
          <section className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Videos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7">
              {matchedVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  creator={findCreator(video.creatorId)}
                  onOpenVideo={onOpenVideo}
                  onOpenCreator={onOpenCreator}
                />
              ))}
            </div>
          </section>
        ) : matchedCreators.length === 0 ? (
          <div className="py-20 text-center rounded-2xl bg-[#14171A] border border-white/[0.06] px-4">
            <SearchX className="w-10 h-10 text-[#6B7280] mx-auto mb-3" />
            <h2 className="font-display text-lg font-semibold text-white">
              No matching videos found
            </h2>
            <p className="mt-1 text-sm text-[#9CA3AF] max-w-md mx-auto">
              Try searching for a different keyword like Tokyo, keyboard, esports, synth,
              or espresso.
            </p>
            {onClearSearch && (
              <button
                type="button"
                onClick={onClearSearch}
                className="mt-5 h-10 px-5 rounded-full bg-[#53FC18] hover:bg-[#45DA12] text-sm font-semibold text-[#080A0C]"
              >
                Browse home feed
              </button>
            )}
          </div>
        ) : null}
      </div>
    );
  }

  // Live section
  if (section === 'live') {
    const liveVideos = videos.filter((v) => v.isLive);
    const offlineCreators = creators.filter((c) => !c.isLiveNow);

    return (
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-[#EF4444] text-xs font-semibold uppercase tracking-wide">
              <Radio className="w-3.5 h-3.5" />
              <span>Live demo channels</span>
            </div>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Live right now
            </h1>
          </div>
          <p className="text-sm text-[#9CA3AF]">
            Simulated live previews — real streaming comes later.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
          {liveVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              creator={findCreator(video.creatorId)}
              onOpenVideo={onOpenVideo}
              onOpenCreator={onOpenCreator}
            />
          ))}
        </div>

        <section className="pt-6 border-t border-white/[0.08] space-y-4">
          <h2 className="font-display text-lg font-semibold text-white">
            Scheduled creators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {offlineCreators.map((creator) => (
              <button
                key={creator.id}
                type="button"
                onClick={() => onOpenCreator(creator.id)}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-[#14171A] hover:bg-[#1B1F24] border border-white/[0.07] text-left transition-colors"
              >
                <CreatorAvatar creator={creator} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                    <span className="truncate">{creator.name}</span>
                    {creator.verified && <VerifiedBadge />}
                  </div>
                  <p className="mt-0.5 text-xs text-[#9CA3AF] truncate">
                    {creator.schedule}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Subscriptions & Saved section
  if (section === 'subscriptions') {
    const subCreators = creators.filter((c) => subscribedIds.includes(c.id));
    const subVideos = videos.filter((v) => subscribedIds.includes(v.creatorId));
    const savedVideos = videos.filter((v) => savedVideoIds.includes(v.id));
    const suggestedCreators = creators.filter((c) => !subscribedIds.includes(c.id));

    return (
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Subscriptions
          </h1>
          <p className="mt-1 text-sm text-[#9CA3AF]">
            Latest uploads and saved videos from creators you follow.
          </p>
        </div>

        {/* Subscribed creators strip */}
        {subCreators.length > 0 && (
          <section className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
            {subCreators.map((creator) => (
              <button
                key={creator.id}
                type="button"
                onClick={() => onOpenCreator(creator.id)}
                className="flex flex-col items-center gap-2 w-20 shrink-0 group focus-visible:outline-none"
              >
                <CreatorAvatar creator={creator} size="lg" showLiveRing />
                <span className="text-xs text-[#D1D5DB] group-hover:text-white truncate w-full text-center">
                  {creator.name}
                </span>
              </button>
            ))}
          </section>
        )}

        {subVideos.length > 0 ? (
          <section className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">
              From your channels
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7">
              {subVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  creator={findCreator(video.creatorId)}
                  onOpenVideo={onOpenVideo}
                  onOpenCreator={onOpenCreator}
                />
              ))}
            </div>
          </section>
        ) : (
          <div className="py-14 px-5 rounded-2xl bg-[#14171A] border border-white/[0.06] text-center">
            <Users className="w-9 h-9 text-[#6B7280] mx-auto mb-3" />
            <h2 className="font-display text-lg font-semibold text-white">
              No subscriptions yet
            </h2>
            <p className="mt-1 text-sm text-[#9CA3AF] max-w-md mx-auto">
              Follow creators below to build your personalized video feed.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {suggestedCreators.slice(0, 4).map((creator) => (
                <div
                  key={creator.id}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#0B0D0F] border border-white/[0.08]"
                >
                  <button
                    type="button"
                    onClick={() => onOpenCreator(creator.id)}
                    className="flex items-center gap-2.5 text-left"
                  >
                    <CreatorAvatar creator={creator} size="sm" />
                    <span className="text-sm font-medium text-white whitespace-nowrap">
                      {creator.name}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSubscribe(creator.id)}
                    className="h-8 px-3 rounded-full bg-[#53FC18] hover:bg-[#45DA12] text-xs font-semibold text-[#080A0C]"
                  >
                    Subscribe
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Saved Watch Later videos */}
        {savedVideos.length > 0 && (
          <section className="pt-6 border-t border-white/[0.08] space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">
              Saved videos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7">
              {savedVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  creator={findCreator(video.creatorId)}
                  onOpenVideo={onOpenVideo}
                  onOpenCreator={onOpenCreator}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // Explore section
  if (section === 'explore') {
    const trending = [...videos].sort((a, b) => b.views - a.views).slice(0, 4);
    const filteredExplore =
      selectedCategory === 'All'
        ? videos
        : selectedCategory === 'Live Now'
          ? videos.filter((v) => v.isLive)
          : videos.filter((v) => v.category === selectedCategory);

    return (
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[#53FC18] text-xs font-semibold">
            <Compass className="w-4 h-4" />
            <span>Discover channels &amp; topics</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Explore Streamly
          </h1>
          <CategoryBar
            categories={VIDEO_CATEGORIES}
            selected={selectedCategory}
            onSelect={onSelectCategory}
          />
        </div>

        {selectedCategory === 'All' && (
          <section className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">
              Trending this week
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7">
              {trending.map((video, idx) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  creator={findCreator(video.creatorId)}
                  onOpenVideo={onOpenVideo}
                  onOpenCreator={onOpenCreator}
                  rank={idx + 1}
                />
              ))}
            </div>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="font-display text-lg font-semibold text-white">
            {selectedCategory === 'All' ? 'All videos' : selectedCategory}
          </h2>
          {filteredExplore.length === 0 ? (
            <p className="text-sm text-[#9CA3AF]">
              No videos in this category right now.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7">
              {filteredExplore.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  creator={findCreator(video.creatorId)}
                  onOpenVideo={onOpenVideo}
                  onOpenCreator={onOpenCreator}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  // Default Home Feed
  const featuredVideo = videos[0];
  const featuredCreator = findCreator(featuredVideo.creatorId);
  const filteredVideos =
    selectedCategory === 'All'
      ? videos
      : selectedCategory === 'Live Now'
        ? videos.filter((v) => v.isLive)
        : videos.filter((v) => v.category === selectedCategory);

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6">
      {/* Category filter bar */}
      <CategoryBar
        categories={VIDEO_CATEGORIES}
        selected={selectedCategory}
        onSelect={onSelectCategory}
      />

      {/* Featured spotlight banner (only on All view so filtering jumps straight to grid) */}
      {selectedCategory === 'All' && (
        <section
          aria-label="Featured stream"
          className="relative rounded-2xl overflow-hidden bg-[#14171A] border border-white/[0.08] grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-stretch"
        >
          <button
            type="button"
            onClick={() => onOpenVideo(featuredVideo.id)}
            className="group relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#53FC18]"
          >
            <ThumbnailArt
              video={featuredVideo}
              className="lg:h-full"
            />
          </button>

          <div className="p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#9CA3AF]">
                {featuredVideo.isLive ? (
                  <span className="inline-flex items-center gap-1.5 text-[#EF4444] font-semibold uppercase tracking-wide">
                    <Radio className="w-3.5 h-3.5" />
                    Featured Live
                  </span>
                ) : (
                  <span className="text-[#53FC18]">Featured</span>
                )}
                <span aria-hidden="true">·</span>
                <span>{featuredVideo.category}</span>
                {featuredVideo.liveViewers !== undefined && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {formatViews(featuredVideo.liveViewers)} watching
                    </span>
                  </>
                )}
              </div>

              <h1 className="mt-3 font-display text-2xl sm:text-[28px] font-bold text-white leading-tight text-balance">
                {featuredVideo.title}
              </h1>

              <p className="mt-3 text-sm text-[#9CA3AF] leading-relaxed line-clamp-3">
                {featuredVideo.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenCreator(featuredCreator.id)}
                className="flex items-center gap-2.5 group focus-visible:outline-none"
              >
                <CreatorAvatar creator={featuredCreator} size="md" showLiveRing />
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#53FC18] transition-colors">
                    <span>{featuredCreator.name}</span>
                    {featuredCreator.verified && <VerifiedBadge />}
                  </div>
                  <div className="text-xs text-[#6B7280] tabular-nums">
                    {formatViews(featuredCreator.subscribers)} subscribers
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenVideo(featuredVideo.id)}
                className="min-h-[42px] px-5 rounded-full bg-[#53FC18] hover:bg-[#45DA12] text-[#080A0C] text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Watch now</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Main video feed grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-white">
            {selectedCategory === 'All' ? 'Recommended for you' : selectedCategory}
          </h2>
          {selectedCategory === 'All' && (
            <button
              type="button"
              onClick={() => onNavigateSection('live')}
              className="text-xs font-medium text-[#9CA3AF] hover:text-[#53FC18] transition-colors whitespace-nowrap"
            >
              View all live
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7">
          {filteredVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              creator={findCreator(video.creatorId)}
              onOpenVideo={onOpenVideo}
              onOpenCreator={onOpenCreator}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
