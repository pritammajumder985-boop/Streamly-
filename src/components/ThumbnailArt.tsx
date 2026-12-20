import { useState } from 'react';
import { Film, Play, Radio } from 'lucide-react';
import type { Video } from '../types/streamly';
import { formatDuration, formatViews } from '../data/demoData';

interface ThumbnailArtProps {
  video: Video;
  /** Optional override to hide duration/live overlays (used inside active video player) */
  hideOverlays?: boolean;
  /** Optional class for image animation inside the player */
  mediaClassName?: string;
  className?: string;
}

/**
 * Renders either a generated photographic thumbnail (with resilient fallback)
 * or bespoke inline SVG editorial cover art for secondary demo videos.
 */
export function ThumbnailArt({
  video,
  hideOverlays = false,
  mediaClassName = '',
  className = '',
}: ThumbnailArtProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const hasPhoto = video.thumbnailStyle === 'photo' && video.thumbnailUrl && !imgFailed;

  return (
    <div
      className={`relative w-full aspect-video overflow-hidden bg-[#14171A] ${className}`}
    >
      {hasPhoto ? (
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] ${mediaClassName}`}
        />
      ) : (
        <IllustratedCover video={video} mediaClassName={mediaClassName} />
      )}

      {/* Subtle bottom contrast scrim for readable overlays */}
      {!hideOverlays && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
        />
      )}

      {/* Hover play affordance */}
      {!hideOverlays && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/20"
        >
          <span className="w-12 h-12 rounded-full bg-black/75 border border-white/15 flex items-center justify-center text-[#53FC18] shadow-lg backdrop-blur-sm transform scale-90 group-hover:scale-100 transition-transform duration-200">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </div>
      )}

      {/* Bottom-left live viewer count or bottom-right duration */}
      {!hideOverlays && video.isLive ? (
        <>
          <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#EF4444] text-white text-[11px] font-bold tracking-wide uppercase shadow-sm">
            <Radio className="w-3 h-3" />
            <span>Live</span>
          </div>
          {video.liveViewers !== undefined && (
            <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 text-[#F3F4F6] text-[11px] font-mono tabular-nums backdrop-blur-sm">
              {formatViews(video.liveViewers)} watching
            </div>
          )}
        </>
      ) : (
        !hideOverlays && (
          <div className="absolute bottom-2.5 right-2.5 px-1.5 py-0.5 rounded bg-black/85 text-[#F3F4F6] text-[11px] font-mono font-medium tabular-nums">
            {formatDuration(video.durationSeconds)}
          </div>
        )
      )}
    </div>
  );
}

function IllustratedCover({
  video,
  mediaClassName = '',
}: {
  video: Video;
  mediaClassName?: string;
}) {
  const accent = video.artAccent ?? '#53FC18';

  if (video.thumbnailStyle === 'retro-grid') {
    return (
      <div
        className={`relative w-full h-full flex flex-col justify-between p-5 bg-[#0A110E] transition-transform duration-300 group-hover:scale-[1.03] ${mediaClassName}`}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-55"
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`rg-${video.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E1F16" />
              <stop offset="100%" stopColor="#070A09" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill={`url(#rg-${video.id})`} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={200 + i * 24}
              x2="640"
              y2={200 + i * 24}
              stroke={accent}
              strokeOpacity={0.14 + i * 0.04}
              strokeWidth="1.2"
            />
          ))}
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
            <line
              key={`v-${i}`}
              x1="320"
              y1="180"
              x2={320 + i * 115}
              y2="360"
              stroke={accent}
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
          ))}
          <rect
            x="410"
            y="62"
            width="130"
            height="78"
            rx="8"
            fill="#11261B"
            stroke={accent}
            strokeOpacity="0.5"
            strokeWidth="2"
          />
          <rect x="428" y="84" width="60" height="8" rx="4" fill={accent} fillOpacity="0.85" />
          <rect x="428" y="102" width="90" height="6" rx="3" fill="#ffffff" fillOpacity="0.25" />
          <rect x="428" y="116" width="44" height="6" rx="3" fill="#ffffff" fillOpacity="0.16" />
        </svg>
        <div className="relative z-10 text-xs font-mono tracking-wide text-[#53FC18]/90">
          {video.category}
        </div>
        <div className="relative z-10 max-w-[78%]">
          <div className="font-display font-bold text-xl sm:text-2xl text-white leading-tight drop-shadow">
            {video.artSubtitle ?? 'Featured Episode'}
          </div>
          <div className="mt-1 text-xs text-white/65">Speedrun Documentary</div>
        </div>
      </div>
    );
  }

  if (video.thumbnailStyle === 'vinyl-wave') {
    return (
      <div
        className={`relative w-full h-full flex flex-col justify-between p-5 bg-[#161009] transition-transform duration-300 group-hover:scale-[1.03] ${mediaClassName}`}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={`vw-${video.id}`} cx="78%" cy="46%" r="55%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
              <stop offset="100%" stopColor="#140E08" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="#120E0A" />
          <rect width="640" height="360" fill={`url(#vw-${video.id})`} />
          {[56, 86, 116, 146, 176].map((r) => (
            <circle
              key={r}
              cx="500"
              cy="170"
              r={r}
              fill="none"
              stroke={accent}
              strokeOpacity={0.18}
              strokeWidth="1.5"
            />
          ))}
          <circle cx="500" cy="170" r="24" fill={accent} fillOpacity="0.85" />
          <circle cx="500" cy="170" r="7" fill="#120E0A" />
          {Array.from({ length: 24 }).map((_, i) => {
            const h = 16 + Math.abs(Math.sin(i * 0.55)) * 64;
            return (
              <rect
                key={i}
                x={36 + i * 13}
                y={196 - h / 2}
                width="6"
                height={h}
                rx="3"
                fill={accent}
                fillOpacity={0.22 + (i % 3) * 0.14}
              />
            );
          })}
        </svg>
        <div className="relative z-10 text-xs font-mono tracking-wide text-amber-400">
          {video.category}
        </div>
        <div className="relative z-10 max-w-[75%]">
          <div className="font-display font-bold text-xl sm:text-2xl text-white leading-tight">
            {video.artSubtitle ?? 'Studio Session'}
          </div>
          <div className="mt-1 text-xs text-white/65">Sound Design Essay</div>
        </div>
      </div>
    );
  }

  if (video.thumbnailStyle === 'minimal-code') {
    return (
      <div
        className={`relative w-full h-full flex flex-col justify-between p-5 bg-[#0C141B] transition-transform duration-300 group-hover:scale-[1.03] ${mediaClassName}`}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="#0B131A" />
          <circle cx="520" cy="120" r="190" fill={accent} fillOpacity="0.12" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M 0 ${140 + i * 32} Q 160 ${90 + i * 24}, 320 ${160 + i * 16} T 640 ${125 + i * 28}`}
              fill="none"
              stroke={accent}
              strokeOpacity={0.18 + i * 0.08}
              strokeWidth="2"
            />
          ))}
        </svg>
        <div className="relative z-10 text-xs font-mono tracking-wide text-sky-400">
          {video.category}
        </div>
        <div className="relative z-10 max-w-[78%]">
          <div className="font-display font-bold text-xl sm:text-2xl text-white leading-tight">
            {video.artSubtitle ?? 'Creator Guide'}
          </div>
          <div className="mt-1 text-xs text-white/65">Practical Room Testing</div>
        </div>
      </div>
    );
  }

  if (video.thumbnailStyle === 'stadium-pulse') {
    return (
      <div
        className={`relative w-full h-full flex flex-col justify-between p-5 bg-[#130D1B] transition-transform duration-300 group-hover:scale-[1.03] ${mediaClassName}`}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="#120C1A" />
          <circle cx="490" cy="150" r="210" fill={accent} fillOpacity="0.18" />
          <polygon points="390,360 490,40 600,360" fill={accent} fillOpacity="0.12" />
          <circle
            cx="490"
            cy="160"
            r="74"
            fill="none"
            stroke={accent}
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="10 8"
          />
          <circle
            cx="490"
            cy="160"
            r="36"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.4"
            strokeWidth="2"
          />
          <line x1="490" y1="70" x2="490" y2="250" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="400" y1="160" x2="580" y2="160" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
        <div className="relative z-10 text-xs font-mono tracking-wide text-purple-300">
          {video.category}
        </div>
        <div className="relative z-10 max-w-[78%]">
          <div className="font-display font-bold text-xl sm:text-2xl text-white leading-tight">
            {video.artSubtitle ?? 'Practice Drill'}
          </div>
          <div className="mt-1 text-xs text-white/65">25-Minute Daily Plan</div>
        </div>
      </div>
    );
  }

  // Fallback for any image load failure
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#161B22] to-[#0B0D0F] p-6 text-center">
      <Film className="w-8 h-8 text-[#53FC18]/70" />
      <p className="text-sm font-medium text-white/80 line-clamp-2">{video.title}</p>
    </div>
  );
}
