import { useState } from 'react';
import { ArrowLeft, Calendar, ExternalLink, MapPin } from 'lucide-react';
import type { Creator, Video } from '../types/streamly';
import { formatViews } from '../data/demoData';
import { CreatorAvatar, VerifiedBadge } from './CreatorAvatar';
import { VideoCard } from './VideoCard';

interface CreatorProfilePageProps {
  creator: Creator;
  videos: Video[];
  isSubscribed: boolean;
  onToggleSubscribe: (creatorId: string) => void;
  onOpenVideo: (videoId: string) => void;
  onOpenCreator: (creatorId: string) => void;
  onBack: () => void;
}

type ProfileTab = 'videos' | 'live' | 'about';

export function CreatorProfilePage({
  creator,
  videos,
  isSubscribed,
  onToggleSubscribe,
  onOpenVideo,
  onOpenCreator,
  onBack,
}: CreatorProfilePageProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('videos');

  const liveVideos = videos.filter((v) => v.isLive);
  const totalViews = videos.reduce((sum, v) => sum + v.views, 0);
  const subscriberCount = creator.subscribers + (isSubscribed ? 1 : 0);

  return (
    <div className="w-full max-w-[1440px] mx-auto pb-12">
      {/* Stylized Channel Banner */}
      <div
        className="relative h-36 sm:h-52 lg:h-60 w-full overflow-hidden border-b border-white/[0.06]"
        style={{
          background: `radial-gradient(ellipse at 25% 40%, ${creator.accentColor}38 0%, transparent 60%), linear-gradient(135deg, #14171A 0%, #0B0D0F 100%)`,
        }}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 1200 260"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M -40 ${40 + i * 48} Q 360 ${10 + i * 32}, 720 ${80 + i * 28} T 1240 ${30 + i * 44}`}
              fill="none"
              stroke={creator.accentColor}
              strokeWidth="1.5"
            />
          ))}
        </svg>

        <button
          type="button"
          onClick={onBack}
          className="absolute top-3 left-3 sm:top-4 sm:left-5 min-h-[38px] px-3 rounded-full bg-black/55 hover:bg-black/75 border border-white/10 text-xs font-medium text-white inline-flex items-center gap-1.5 backdrop-blur-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      {/* Creator Header Row */}
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="-mt-10 sm:-mt-12 relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="rounded-full ring-4 ring-[#0B0D0F] w-fit">
              <CreatorAvatar creator={creator} size="xl" />
            </div>
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {creator.name}
                </h1>
                {creator.verified && <VerifiedBadge className="w-4 h-4" />}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-[#9CA3AF] tabular-nums">
                <span>{creator.handle}</span>
                <span aria-hidden="true">·</span>
                <span>{formatViews(subscriberCount)} subscribers</span>
                <span aria-hidden="true">·</span>
                <span>
                  {videos.length} {videos.length === 1 ? 'video' : 'videos'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:pb-1">
            {liveVideos.length > 0 && (
              <button
                type="button"
                onClick={() => onOpenVideo(liveVideos[0].id)}
                className="min-h-[42px] px-4 rounded-full bg-[#EF4444]/15 hover:bg-[#EF4444]/25 border border-[#EF4444]/40 text-sm font-semibold text-[#FCA5A5] whitespace-nowrap transition-colors"
              >
                Watch live
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggleSubscribe(creator.id)}
              className={`min-h-[42px] px-5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18] ${
                isSubscribed
                  ? 'bg-[#1E2228] text-white border border-white/[0.14] hover:bg-[#272C34]'
                  : 'bg-[#53FC18] text-[#080A0C] hover:bg-[#45DA12]'
              }`}
            >
              {isSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>
        </div>

        {/* Profile Tabs */}
        <div
          className="flex items-center gap-6 border-b border-white/[0.08] overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Creator channel sections"
        >
          {(
            [
              { id: 'videos', label: `Videos (${videos.length})` },
              { id: 'live', label: `Live (${liveVideos.length})` },
              { id: 'about', label: 'About' },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative py-3.5 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#53FC18]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="pt-6">
          {activeTab === 'videos' && (
            <>
              {videos.length === 0 ? (
                <div className="py-16 text-center rounded-xl bg-[#14171A] border border-white/[0.06]">
                  <p className="text-base font-medium text-white">No uploads yet</p>
                  <p className="mt-1 text-sm text-[#9CA3AF]">
                    Check back soon for new videos from {creator.name}.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7">
                  {videos.map((video) => (
                    <VideoCard
                      key={video.id}
                      video={video}
                      creator={creator}
                      onOpenVideo={onOpenVideo}
                      onOpenCreator={onOpenCreator}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'live' && (
            <>
              {liveVideos.length === 0 ? (
                <div className="py-16 text-center rounded-xl bg-[#14171A] border border-white/[0.06] px-4">
                  <p className="text-base font-medium text-white">
                    {creator.name} is offline right now
                  </p>
                  <p className="mt-1 text-sm text-[#9CA3AF]">{creator.schedule}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-7">
                  {liveVideos.map((video) => (
                    <VideoCard
                      key={video.id}
                      video={video}
                      creator={creator}
                      onOpenVideo={onOpenVideo}
                      onOpenCreator={onOpenCreator}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'about' && (
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-8 max-w-5xl">
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">
                    Description
                  </h2>
                  <p className="mt-2 text-sm text-[#D1D5DB] leading-relaxed max-w-2xl">
                    {creator.bio}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/[0.08]">
                  <h2 className="font-display text-lg font-semibold text-white">
                    Upload Schedule
                  </h2>
                  <p className="mt-2 text-sm text-[#D1D5DB]">{creator.schedule}</p>
                </div>

                <div className="pt-5 border-t border-white/[0.08]">
                  <h2 className="font-display text-lg font-semibold text-white">Links</h2>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {creator.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        onClick={(e) => e.preventDefault()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#14171A] border border-white/[0.08] text-sm text-[#53FC18] hover:bg-[#1E2228] transition-colors"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#14171A] border border-white/[0.08] p-5 h-fit space-y-4">
                <h2 className="font-display text-base font-semibold text-white">
                  Channel details
                </h2>
                <div className="space-y-3 text-sm text-[#D1D5DB]">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <span>{creator.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <span>{creator.joinedDate}</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/[0.08] grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-[#9CA3AF]">Subscribers</div>
                    <div className="mt-0.5 font-display text-lg font-bold text-white tabular-nums">
                      {formatViews(subscriberCount)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#9CA3AF]">Total views</div>
                    <div className="mt-0.5 font-display text-lg font-bold text-white tabular-nums">
                      {formatViews(totalViews)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
