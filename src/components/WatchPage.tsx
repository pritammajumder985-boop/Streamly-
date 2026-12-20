import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  Share2,
  ThumbsUp,
} from 'lucide-react';
import type { ChatMessage, Creator, Video, VideoComment } from '../types/streamly';
import { formatDuration, formatViews } from '../data/demoData';
import { CreatorAvatar, VerifiedBadge } from './CreatorAvatar';
import { LiveChat } from './LiveChat';
import { VideoCard } from './VideoCard';
import { VideoPlayer } from './VideoPlayer';

interface WatchPageProps {
  video: Video;
  creator: Creator;
  relatedVideos: { video: Video; creator: Creator }[];
  isSubscribed: boolean;
  isLiked: boolean;
  isSaved: boolean;
  comments: VideoComment[];
  chatMessages: ChatMessage[];
  onToggleSubscribe: (creatorId: string) => void;
  onToggleLike: (videoId: string) => void;
  onToggleSave: (videoId: string) => void;
  onAddComment: (videoId: string, text: string) => void;
  onOpenVideo: (videoId: string) => void;
  onOpenCreator: (creatorId: string) => void;
  onBack: () => void;
}

export function WatchPage({
  video,
  creator,
  relatedVideos,
  isSubscribed,
  isLiked,
  isSaved,
  comments,
  chatMessages,
  onToggleSubscribe,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onOpenVideo,
  onOpenCreator,
  onBack,
}: WatchPageProps) {
  const [theaterMode, setTheaterMode] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [commentDraft, setCommentDraft] = useState('');
  const [likedCommentIds, setLikedCommentIds] = useState<string[]>([]);
  const [seekRequest, setSeekRequest] = useState<{ time: number; nonce: number } | null>(
    null
  );

  function handleShare() {
    const shareUrl = `${window.location.origin}${window.location.pathname}#watch/${video.id}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopiedShare(true);
    window.setTimeout(() => setCopiedShare(false), 2000);
  }

  function handleCommentSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = commentDraft.trim();
    if (!trimmed) return;
    onAddComment(video.id, trimmed);
    setCommentDraft('');
  }

  function toggleCommentLike(commentId: string) {
    setLikedCommentIds((prev) =>
      prev.includes(commentId)
        ? prev.filter((id) => id !== commentId)
        : [...prev, commentId]
    );
  }

  const displayedSubscribers = creator.subscribers + (isSubscribed ? 1 : 0);
  const displayedLikes = video.likes + (isLiked ? 1 : 0);

  return (
    <div className="w-full max-w-[1520px] mx-auto px-3 sm:px-5 lg:px-6 py-4 sm:py-6">
      {/* Compact back link */}
      <button
        type="button"
        onClick={onBack}
        className="mb-3 inline-flex items-center gap-2 text-sm text-[#9CA3AF] hover:text-white transition-colors min-h-[36px]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to feed</span>
      </button>

      {/* Main layout grid: collapses cleanly on mobile & theater mode */}
      <div
        className={`grid gap-6 ${
          theaterMode ? 'grid-cols-1' : 'grid-cols-1 xl:grid-cols-[minmax(0,1fr)_380px]'
        }`}
      >
        {/* Left Column: Player + details + comments */}
        <div className="min-w-0">
          <VideoPlayer
            video={video}
            theaterMode={theaterMode}
            onToggleTheater={() => setTheaterMode((t) => !t)}
            seekRequest={seekRequest}
          />

          {/* Video title */}
          <h1 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white leading-snug text-balance">
            {video.title}
          </h1>

          {/* Creator row + action buttons */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => onOpenCreator(creator.id)}
                className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18]"
              >
                <CreatorAvatar creator={creator} size="md" showLiveRing />
              </button>

              <div className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => onOpenCreator(creator.id)}
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-white hover:text-[#53FC18] transition-colors max-w-full"
                >
                  <span className="truncate">{creator.name}</span>
                  {creator.verified && <VerifiedBadge />}
                </button>
                <div className="text-xs text-[#9CA3AF] tabular-nums">
                  {formatViews(displayedSubscribers)} subscribers
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleSubscribe(creator.id)}
                className={`ml-1 sm:ml-3 min-h-[40px] px-4 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18] ${
                  isSubscribed
                    ? 'bg-[#1E2228] text-[#F3F4F6] border border-white/[0.12] hover:bg-[#272C34]'
                    : 'bg-[#53FC18] text-[#080A0C] hover:bg-[#45DA12]'
                }`}
              >
                {isSubscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => onToggleLike(video.id)}
                className={`min-h-[40px] px-4 rounded-full text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors border ${
                  isLiked
                    ? 'bg-[#53FC18]/15 border-[#53FC18]/50 text-[#53FC18]'
                    : 'bg-[#14171A] border-white/[0.08] text-[#F3F4F6] hover:bg-[#1E2228]'
                }`}
              >
                <ThumbsUp className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span className="tabular-nums">{formatViews(displayedLikes)}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(video.id)}
                className={`min-h-[40px] px-4 rounded-full text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors border ${
                  isSaved
                    ? 'bg-white/10 border-white/25 text-white'
                    : 'bg-[#14171A] border-white/[0.08] text-[#F3F4F6] hover:bg-[#1E2228]'
                }`}
              >
                {isSaved ? (
                  <BookmarkCheck className="w-4 h-4 text-[#53FC18]" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )}
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="min-h-[40px] px-4 rounded-full bg-[#14171A] border border-white/[0.08] hover:bg-[#1E2228] text-sm font-medium text-[#F3F4F6] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
              >
                {copiedShare ? (
                  <>
                    <Check className="w-4 h-4 text-[#53FC18]" />
                    <span>Link copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Description + Chapters box */}
          <div className="mt-4 rounded-xl bg-[#14171A] border border-white/[0.07] p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-white tabular-nums">
              <span>
                {video.isLive
                  ? `${formatViews(video.liveViewers ?? 0)} watching now`
                  : `${formatViews(video.views)} views`}
              </span>
              <span className="text-[#6B7280]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#D1D5DB]">{video.uploadedAt}</span>
              <span className="text-[#6B7280]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#9CA3AF]">{video.category}</span>
            </div>

            <p
              className={`mt-2.5 text-sm text-[#D1D5DB] leading-relaxed ${
                descExpanded ? '' : 'line-clamp-2'
              }`}
            >
              {video.description}
            </p>

            {/* Chapters */}
            {video.chapters.length > 0 && descExpanded && (
              <div className="mt-4 pt-4 border-t border-white/[0.07]">
                <h2 className="text-xs font-semibold text-[#9CA3AF] mb-2">
                  Chapters
                </h2>
                <div className="grid sm:grid-cols-2 gap-1.5">
                  {video.chapters.map((chapter) => (
                    <button
                      key={chapter.timeSeconds}
                      type="button"
                      onClick={() =>
                        setSeekRequest({
                          time: chapter.timeSeconds,
                          nonce: Date.now(),
                        })
                      }
                      className="flex items-center gap-3 px-2.5 py-2 rounded-lg text-left hover:bg-white/[0.06] transition-colors"
                    >
                      <span className="font-mono text-xs text-[#53FC18] tabular-nums shrink-0">
                        {formatDuration(chapter.timeSeconds)}
                      </span>
                      <span className="text-sm text-[#E5E7EB] truncate">
                        {chapter.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setDescExpanded((e) => !e)}
              className="mt-2.5 text-xs font-semibold text-[#F3F4F6] hover:text-[#53FC18] transition-colors"
            >
              {descExpanded ? 'Show less' : 'Show more & chapters'}
            </button>
          </div>

          {/* Mobile live chat shows above comments on live streams */}
          {video.isLive && (
            <div className="mt-5 xl:hidden">
              <LiveChat
                initialMessages={chatMessages}
                viewerCount={video.liveViewers ?? 0}
                creatorName={creator.name}
              />
            </div>
          )}

          {/* Comments Section */}
          <section className="mt-6" aria-label="Comments">
            <h2 className="font-display text-lg font-semibold text-white tabular-nums">
              {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
            </h2>

            <form onSubmit={handleCommentSubmit} className="mt-4 flex gap-3 items-start">
              <div className="w-9 h-9 rounded-full bg-[#1E2228] border border-white/[0.1] flex items-center justify-center text-xs font-bold text-[#53FC18] shrink-0">
                YO
              </div>
              <div className="flex-1 min-w-0">
                <input
                  type="text"
                  value={commentDraft}
                  onChange={(e) => setCommentDraft(e.target.value)}
                  placeholder="Add a comment..."
                  className="w-full pb-2 bg-transparent border-b border-white/[0.16] text-sm text-white placeholder-[#6B7280] focus:outline-none focus:border-[#53FC18] transition-colors"
                />
                {commentDraft.trim() && (
                  <div className="mt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setCommentDraft('')}
                      className="h-8 px-3 rounded-full text-xs font-medium text-[#9CA3AF] hover:text-white hover:bg-white/[0.06]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="h-8 px-4 rounded-full bg-[#53FC18] hover:bg-[#45DA12] text-xs font-semibold text-[#080A0C]"
                    >
                      Comment
                    </button>
                  </div>
                )}
              </div>
            </form>

            <div className="mt-6 space-y-5">
              {comments.length === 0 ? (
                <p className="text-sm text-[#6B7280]">
                  No comments yet. Be the first to share your thoughts.
                </p>
              ) : (
                comments.map((comment) => {
                  const isCommentLiked = likedCommentIds.includes(comment.id);
                  return (
                    <div key={comment.id} className="flex gap-3 items-start">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ background: comment.authorBg }}
                      >
                        {comment.authorInitials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-semibold text-[#F3F4F6]">
                            {comment.authorName}
                          </span>
                          <span className="text-[#6B7280]">{comment.timestamp}</span>
                        </div>
                        <p className="mt-1 text-sm text-[#D1D5DB] leading-relaxed">
                          {comment.text}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleCommentLike(comment.id)}
                          className={`mt-1.5 inline-flex items-center gap-1.5 text-xs transition-colors ${
                            isCommentLiked
                              ? 'text-[#53FC18]'
                              : 'text-[#6B7280] hover:text-[#D1D5DB]'
                          }`}
                        >
                          <ThumbsUp
                            className={`w-3.5 h-3.5 ${isCommentLiked ? 'fill-current' : ''}`}
                          />
                          <span className="tabular-nums">
                            {comment.likes + (isCommentLiked ? 1 : 0)}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Live chat (desktop live only) + Up next videos */}
        <aside className="space-y-6">
          {video.isLive && !theaterMode && (
            <div className="hidden xl:block">
              <LiveChat
                initialMessages={chatMessages}
                viewerCount={video.liveViewers ?? 0}
                creatorName={creator.name}
              />
            </div>
          )}

          <div>
            <h2 className="font-display text-base font-semibold text-white mb-4">
              Up next
            </h2>
            <div
              className={`grid gap-4 ${
                theaterMode ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
              }`}
            >
              {relatedVideos.map((item) => (
                <VideoCard
                  key={item.video.id}
                  video={item.video}
                  creator={item.creator}
                  onOpenVideo={onOpenVideo}
                  onOpenCreator={onOpenCreator}
                  layout={theaterMode ? 'grid' : 'compact'}
                />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
