import type { Creator, Video } from '../types/streamly';
import { formatViews } from '../data/demoData';
import { CreatorAvatar, VerifiedBadge } from './CreatorAvatar';
import { ThumbnailArt } from './ThumbnailArt';

interface VideoCardProps {
  video: Video;
  creator: Creator;
  onOpenVideo: (videoId: string) => void;
  onOpenCreator: (creatorId: string) => void;
  layout?: 'grid' | 'compact';
  rank?: number;
}

export function VideoCard({
  video,
  creator,
  onOpenVideo,
  onOpenCreator,
  layout = 'grid',
  rank,
}: VideoCardProps) {
  if (layout === 'compact') {
    return (
      <article className="group flex gap-3 items-start">
        <button
          type="button"
          onClick={() => onOpenVideo(video.id)}
          className="relative w-40 sm:w-44 shrink-0 rounded-lg overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18]"
          aria-label={`Play ${video.title}`}
        >
          <ThumbnailArt video={video} />
        </button>

        <div className="min-w-0 flex-1 flex flex-col">
          <button
            type="button"
            onClick={() => onOpenVideo(video.id)}
            className="text-left focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="text-sm font-semibold text-[#F3F4F6] leading-snug line-clamp-2 group-hover:text-[#53FC18] transition-colors">
              {video.title}
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onOpenCreator(creator.id)}
            className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#9CA3AF] hover:text-white transition-colors w-fit"
          >
            <span className="truncate">{creator.name}</span>
            {creator.verified && <VerifiedBadge />}
          </button>

          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#6B7280] tabular-nums">
            <span>
              {video.isLive
                ? `${formatViews(video.liveViewers ?? 0)} live`
                : `${formatViews(video.views)} views`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{video.uploadedAt}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col">
      {/* Thumbnail button */}
      <button
        type="button"
        onClick={() => onOpenVideo(video.id)}
        className="relative w-full rounded-xl overflow-hidden bg-[#14171A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18] transition-transform duration-200 active:scale-[0.99]"
        aria-label={`Watch ${video.title}`}
      >
        <ThumbnailArt video={video} />
        {rank !== undefined && (
          <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 font-mono text-xs font-semibold text-[#53FC18] tabular-nums backdrop-blur-sm">
            {String(rank).padStart(2, '0')}
          </div>
        )}
      </button>

      {/* Card info row */}
      <div className="mt-3 flex gap-3 items-start">
        <button
          type="button"
          onClick={() => onOpenCreator(creator.id)}
          className="mt-0.5 shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18]"
          aria-label={`Open ${creator.name}'s channel`}
        >
          <CreatorAvatar creator={creator} size="sm" showLiveRing />
        </button>

        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => onOpenVideo(video.id)}
            className="text-left w-full focus-visible:outline-none"
          >
            <h3 className="text-[15px] font-semibold text-[#F3F4F6] leading-snug line-clamp-2 group-hover:text-[#53FC18] transition-colors">
              {video.title}
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onOpenCreator(creator.id)}
            className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-[#9CA3AF] hover:text-white transition-colors max-w-full"
          >
            <span className="truncate">{creator.name}</span>
            {creator.verified && <VerifiedBadge />}
          </button>

          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[12px] text-[#6B7280] tabular-nums">
            <span>
              {video.isLive
                ? `${formatViews(video.liveViewers ?? 0)} watching`
                : `${formatViews(video.views)} views`}
            </span>
            <span aria-hidden="true">·</span>
            <span>{video.uploadedAt}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
