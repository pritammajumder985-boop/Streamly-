import { useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Radio,
  RectangleHorizontal,
  RotateCcw,
  RotateCw,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Video } from '../types/streamly';
import { formatDuration, formatViews } from '../data/demoData';
import { ThumbnailArt } from './ThumbnailArt';

interface VideoPlayerProps {
  video: Video;
  theaterMode: boolean;
  onToggleTheater: () => void;
  seekRequest?: { time: number; nonce: number } | null;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2];

export function VideoPlayer({
  video,
  theaterMode,
  onToggleTheater,
  seekRequest,
}: VideoPlayerProps) {
  const playerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(video.isLive ? Math.floor(video.durationSeconds * 0.4) : 0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [speedOpen, setSpeedOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideTimerRef = useRef<number | null>(null);

  // Reset player state when switching videos
  useEffect(() => {
    setIsPlaying(true);
    setCurrentTime(video.isLive ? Math.floor(video.durationSeconds * 0.4) : 0);
    setSpeedOpen(false);
  }, [video.id, video.isLive, video.durationSeconds]);

  // Honor external chapter seek clicks
  useEffect(() => {
    if (!seekRequest) return;
    setCurrentTime(Math.max(0, Math.min(video.durationSeconds, seekRequest.time)));
    setIsPlaying(true);
  }, [seekRequest, video.durationSeconds]);

  // Simulated playback clock
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.5 * playbackSpeed;
        if (next >= video.durationSeconds) {
          if (video.isLive) return 0;
          setIsPlaying(false);
          return video.durationSeconds;
        }
        return next;
      });
    }, 500);
    return () => window.clearInterval(interval);
  }, [isPlaying, playbackSpeed, video.durationSeconds, video.isLive]);

  // Fullscreen change listener
  useEffect(() => {
    function handleFsChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Keyboard shortcuts when not typing in an input
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === 'Space' || e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key.toLowerCase() === 'm') {
        setIsMuted((m) => !m);
      } else if (e.key.toLowerCase() === 't') {
        onToggleTheater();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === 'ArrowLeft') {
        setCurrentTime((t) => Math.max(0, t - 10));
      } else if (e.key === 'ArrowRight') {
        setCurrentTime((t) => Math.min(video.durationSeconds, t + 10));
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onToggleTheater, video.durationSeconds]);

  function revealControls() {
    setControlsVisible(true);
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
    }
    if (isPlaying) {
      hideTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false);
        setSpeedOpen(false);
      }, 2800);
    }
  }

  function toggleFullscreen() {
    if (!playerRef.current) return;
    if (!document.fullscreenElement) {
      playerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function handleSeekClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setCurrentTime(ratio * video.durationSeconds);
    revealControls();
  }

  const progressPct = video.durationSeconds > 0 ? (currentTime / video.durationSeconds) * 100 : 0;

  // Cycle sample caption line based on playback position
  const captionIndex =
    video.captionsSample.length > 0
      ? Math.floor((currentTime / 14) % video.captionsSample.length)
      : 0;
  const currentCaption = video.captionsSample[captionIndex];

  return (
    <div
      ref={playerRef}
      onMouseMove={revealControls}
      onMouseLeave={() => isPlaying && setControlsVisible(false)}
      className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/[0.08] select-none group"
    >
      {/* Visual backdrop with gentle playback motion */}
      <button
        type="button"
        onClick={() => {
          setIsPlaying((p) => !p);
          revealControls();
        }}
        className="w-full h-full block focus:outline-none"
        aria-label={isPlaying ? 'Pause video' : 'Play video'}
      >
        <ThumbnailArt
          video={video}
          hideOverlays
          mediaClassName={isPlaying ? 'animate-player-pan' : ''}
        />
      </button>

      {/* Top gradient + subtle demo indicator */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 p-3 sm:p-4 bg-gradient-to-b from-black/75 via-black/25 to-transparent flex items-center justify-between gap-3 transition-opacity duration-200 ${
          controlsVisible || !isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {video.isLive && (
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#EF4444] text-white text-[11px] font-bold uppercase tracking-wide shrink-0">
              <Radio className="w-3 h-3" />
              Live
            </span>
          )}
          <span className="text-xs sm:text-sm font-medium text-white/95 truncate">
            {video.title}
          </span>
        </div>

        <span className="hidden sm:inline-flex text-[11px] text-white/75 bg-black/55 px-2.5 py-1 rounded-md backdrop-blur-sm whitespace-nowrap shrink-0">
          Demo preview
        </span>
      </div>

      {/* Center play icon when paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label="Resume playback"
          className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/75 border border-white/20 text-[#53FC18] flex items-center justify-center shadow-2xl backdrop-blur-sm hover:scale-105 transition-transform"
        >
          <Play className="w-7 h-7 sm:w-9 sm:h-9 fill-current ml-1" />
        </button>
      )}

      {/* Optional captions overlay */}
      {showCaptions && currentCaption && (
        <div className="pointer-events-none absolute bottom-16 sm:bottom-20 inset-x-4 flex justify-center">
          <p className="max-w-xl text-center px-3 py-1.5 rounded bg-black/80 text-white text-xs sm:text-sm leading-snug backdrop-blur-sm">
            {currentCaption}
          </p>
        </div>
      )}

      {/* Bottom control bar */}
      <div
        className={`absolute inset-x-0 bottom-0 pt-10 pb-2.5 px-3 sm:px-4 bg-gradient-to-t from-black/95 via-black/65 to-transparent transition-opacity duration-200 ${
          controlsVisible || !isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Scrub bar */}
        <div
          role="slider"
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={video.durationSeconds}
          aria-valuenow={Math.round(currentTime)}
          tabIndex={0}
          onClick={handleSeekClick}
          className="group/bar relative h-4 flex items-center cursor-pointer mb-1"
        >
          <div className="w-full h-1 group-hover/bar:h-1.5 rounded-full bg-white/25 overflow-hidden transition-all">
            <div
              className={`h-full rounded-full ${video.isLive ? 'bg-[#EF4444]' : 'bg-[#53FC18]'}`}
              style={{ width: `${Math.min(100, progressPct)}%` }}
            />
          </div>
          <div
            className={`absolute w-3 h-3 rounded-full -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity shadow ${
              video.isLive ? 'bg-[#EF4444]' : 'bg-[#53FC18]'
            }`}
            style={{ left: `${Math.min(100, progressPct)}%` }}
          />
        </div>

        {/* Controls row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 sm:gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            </button>

            <button
              type="button"
              onClick={() => setCurrentTime((t) => Math.max(0, t - 10))}
              className="hidden sm:flex min-w-[34px] min-h-[34px] items-center justify-center rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Back 10 seconds"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setCurrentTime((t) => Math.min(video.durationSeconds, t + 10))}
              className="hidden sm:flex min-w-[34px] min-h-[34px] items-center justify-center rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Forward 10 seconds"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            {/* Volume */}
            <div className="flex items-center gap-1.5 group/vol">
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setVolume(v);
                  setIsMuted(v === 0);
                }}
                aria-label="Volume"
                className="streamly-slider hidden sm:block w-16 md:w-20"
              />
            </div>

            {/* Time / Live viewer readout */}
            <div className="text-[11px] sm:text-xs font-mono tabular-nums text-white/90 ml-1 whitespace-nowrap">
              {video.isLive ? (
                <span className="inline-flex items-center gap-1.5">
                  <span className="text-[#EF4444] font-semibold">LIVE</span>
                  <span className="text-white/50">·</span>
                  <span>{formatViews(video.liveViewers ?? 0)} watching</span>
                </span>
              ) : (
                <>
                  <span>{formatDuration(currentTime)}</span>
                  <span className="text-white/45 mx-1">/</span>
                  <span className="text-white/70">{formatDuration(video.durationSeconds)}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0 relative">
            <button
              type="button"
              onClick={() => setShowCaptions((c) => !c)}
              className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg transition-colors ${
                showCaptions
                  ? 'text-[#53FC18] bg-white/10'
                  : 'text-white/85 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Toggle captions"
              title="Captions"
            >
              <Subtitles className="w-4 h-4" />
            </button>

            {!video.isLive && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSpeedOpen((s) => !s)}
                  className="h-9 px-2 rounded-lg text-xs font-mono text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Playback speed"
                >
                  {playbackSpeed}x
                </button>
                {speedOpen && (
                  <div className="absolute bottom-11 right-0 py-1 rounded-lg bg-[#14171A] border border-white/[0.12] shadow-xl z-20 min-w-[84px]">
                    {SPEED_OPTIONS.map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => {
                          setPlaybackSpeed(spd);
                          setSpeedOpen(false);
                        }}
                        className={`w-full px-3 py-1.5 text-left text-xs font-mono hover:bg-white/[0.08] ${
                          playbackSpeed === spd ? 'text-[#53FC18] font-semibold' : 'text-white/85'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={onToggleTheater}
              className={`hidden lg:flex min-w-[36px] min-h-[36px] items-center justify-center rounded-lg transition-colors ${
                theaterMode
                  ? 'text-[#53FC18] bg-white/10'
                  : 'text-white/85 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Toggle theater mode"
              title="Theater mode (T)"
            >
              <RectangleHorizontal className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              title="Fullscreen (F)"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
