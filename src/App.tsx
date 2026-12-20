import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { FeedView } from './components/FeedView';
import { WatchPage } from './components/WatchPage';
import { CreatorProfilePage } from './components/CreatorProfilePage';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  CREATORS,
  getCreatorById,
  getVideoById,
  INITIAL_CHAT_MESSAGES,
  INITIAL_COMMENTS,
  VIDEOS,
} from './data/demoData';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { AppRoute, NavSection, VideoCategory, VideoComment } from './types/streamly';

function parseHashRoute(): AppRoute {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw || raw === 'home') return { page: 'feed', section: 'home' };
  if (raw === 'explore' || raw === 'subscriptions' || raw === 'live') {
    return { page: 'feed', section: raw };
  }
  if (raw.startsWith('watch/')) {
    const videoId = raw.slice('watch/'.length);
    if (getVideoById(videoId)) return { page: 'watch', videoId };
  }
  if (raw.startsWith('channel/')) {
    const creatorId = raw.slice('channel/'.length);
    if (getCreatorById(creatorId)) return { page: 'creator', creatorId };
  }
  if (raw.startsWith('search/')) {
    const query = decodeURIComponent(raw.slice('search/'.length));
    return { page: 'search', query };
  }
  return { page: 'feed', section: 'home' };
}

function routeToHash(route: AppRoute): string {
  if (route.page === 'feed') return `#${route.section}`;
  if (route.page === 'watch') return `#watch/${route.videoId}`;
  if (route.page === 'creator') return `#channel/${route.creatorId}`;
  return `#search/${encodeURIComponent(route.query)}`;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory>('All');
  const [searchInput, setSearchInput] = useState('');

  // Local browser state so likes, subscriptions, saved videos, and comments persist cleanly
  const [subscribedIds, setSubscribedIds] = useLocalStorage<string[]>(
    'streamly_subscriptions',
    ['cr-apex', 'cr-kenji', 'cr-switchlab']
  );
  const [likedVideoIds, setLikedVideoIds] = useLocalStorage<string[]>(
    'streamly_likes',
    []
  );
  const [savedVideoIds, setSavedVideoIds] = useLocalStorage<string[]>(
    'streamly_saved',
    ['vid-alpine-drone']
  );
  const [comments, setComments] = useLocalStorage<VideoComment[]>(
    'streamly_comments',
    INITIAL_COMMENTS
  );

  // Keep state synced with browser Back / Forward buttons
  useEffect(() => {
    function handleHashChange() {
      const next = parseHashRoute();
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  function navigate(nextRoute: AppRoute) {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  function handleNavigateSection(section: NavSection) {
    setSearchInput('');
    setSelectedCategory('All');
    navigate({ page: 'feed', section });
  }

  function handleOpenVideo(videoId: string) {
    navigate({ page: 'watch', videoId });
  }

  function handleOpenCreator(creatorId: string) {
    navigate({ page: 'creator', creatorId });
  }

  function handleSearchSubmit(query: string) {
    const trimmed = query.trim();
    if (!trimmed) {
      handleNavigateSection('home');
      return;
    }
    navigate({ page: 'search', query: trimmed });
  }

  function handleToggleSubscribe(creatorId: string) {
    setSubscribedIds((prev) =>
      prev.includes(creatorId)
        ? prev.filter((id) => id !== creatorId)
        : [...prev, creatorId]
    );
  }

  function handleToggleLike(videoId: string) {
    setLikedVideoIds((prev) =>
      prev.includes(videoId) ? prev.filter((id) => id !== videoId) : [...prev, videoId]
    );
  }

  function handleToggleSave(videoId: string) {
    setSavedVideoIds((prev) =>
      prev.includes(videoId) ? prev.filter((id) => id !== videoId) : [...prev, videoId]
    );
  }

  function handleAddComment(videoId: string, text: string) {
    const newComment: VideoComment = {
      id: `cmt-${Date.now()}`,
      videoId,
      authorName: 'You',
      authorInitials: 'YO',
      authorBg: 'linear-gradient(135deg, #0D2818 0%, #16A34A 100%)',
      text,
      timestamp: 'Just now',
      likes: 0,
    };
    setComments((prev) => [newComment, ...prev]);
  }

  const subscribedCreators = useMemo(
    () => CREATORS.filter((c) => subscribedIds.includes(c.id)),
    [subscribedIds]
  );

  const activeSection: NavSection | null =
    route.page === 'feed' ? route.section : null;

  const activeCreatorId = route.page === 'creator' ? route.creatorId : null;

  function renderMainContent() {
    if (route.page === 'watch') {
      const video = getVideoById(route.videoId) ?? VIDEOS[0];
      const creator = getCreatorById(video.creatorId) ?? CREATORS[0];
      const relatedVideos = VIDEOS.filter((v) => v.id !== video.id)
        .sort((a, b) => {
          const sameCatA = a.category === video.category ? 1 : 0;
          const sameCatB = b.category === video.category ? 1 : 0;
          return sameCatB - sameCatA || b.views - a.views;
        })
        .map((v) => ({
          video: v,
          creator: getCreatorById(v.creatorId) ?? CREATORS[0],
        }));

      const videoComments = comments.filter((c) => c.videoId === video.id);

      return (
        <WatchPage
          video={video}
          creator={creator}
          relatedVideos={relatedVideos}
          isSubscribed={subscribedIds.includes(creator.id)}
          isLiked={likedVideoIds.includes(video.id)}
          isSaved={savedVideoIds.includes(video.id)}
          comments={videoComments}
          chatMessages={INITIAL_CHAT_MESSAGES}
          onToggleSubscribe={handleToggleSubscribe}
          onToggleLike={handleToggleLike}
          onToggleSave={handleToggleSave}
          onAddComment={handleAddComment}
          onOpenVideo={handleOpenVideo}
          onOpenCreator={handleOpenCreator}
          onBack={() => handleNavigateSection('home')}
        />
      );
    }

    if (route.page === 'creator') {
      const creator = getCreatorById(route.creatorId) ?? CREATORS[0];
      const creatorVideos = VIDEOS.filter((v) => v.creatorId === creator.id);

      return (
        <CreatorProfilePage
          creator={creator}
          videos={creatorVideos}
          isSubscribed={subscribedIds.includes(creator.id)}
          onToggleSubscribe={handleToggleSubscribe}
          onOpenVideo={handleOpenVideo}
          onOpenCreator={handleOpenCreator}
          onBack={() => handleNavigateSection('home')}
        />
      );
    }

    if (route.page === 'search') {
      return (
        <FeedView
          section="home"
          videos={VIDEOS}
          creators={CREATORS}
          selectedCategory={selectedCategory}
          subscribedIds={subscribedIds}
          savedVideoIds={savedVideoIds}
          searchQuery={route.query}
          onSelectCategory={setSelectedCategory}
          onOpenVideo={handleOpenVideo}
          onOpenCreator={handleOpenCreator}
          onToggleSubscribe={handleToggleSubscribe}
          onClearSearch={() => {
            setSearchInput('');
            handleNavigateSection('home');
          }}
          onNavigateSection={handleNavigateSection}
        />
      );
    }

    return (
      <FeedView
        section={route.section}
        videos={VIDEOS}
        creators={CREATORS}
        selectedCategory={selectedCategory}
        subscribedIds={subscribedIds}
        savedVideoIds={savedVideoIds}
        onSelectCategory={setSelectedCategory}
        onOpenVideo={handleOpenVideo}
        onOpenCreator={handleOpenCreator}
        onToggleSubscribe={handleToggleSubscribe}
        onNavigateSection={handleNavigateSection}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0D0F] text-[#F3F4F6] flex flex-col">
      <Header
        searchQuery={searchInput}
        onSearchChange={setSearchInput}
        onSearchSubmit={handleSearchSubmit}
        onGoHome={() => handleNavigateSection('home')}
        onToggleSidebar={() => setSidebarCollapsed((c) => !c)}
        onSelectVideo={handleOpenVideo}
        onSelectCreator={handleOpenCreator}
        onOpenSubscriptions={() => handleNavigateSection('subscriptions')}
        videos={VIDEOS}
        creators={CREATORS}
        savedCount={savedVideoIds.length}
      />

      <div className="flex flex-1 min-w-0">
        <Sidebar
          activeSection={activeSection}
          collapsed={sidebarCollapsed}
          onNavigate={handleNavigateSection}
          onSelectCreator={handleOpenCreator}
          subscribedCreators={subscribedCreators}
          activeCreatorId={activeCreatorId}
        />

        {/* Extra bottom padding on mobile so the fixed Android bottom bar never overlaps cards */}
        <main className="flex-1 min-w-0 pb-20 lg:pb-10">{renderMainContent()}</main>
      </div>
      <OfflineIndicator />
    </div>
  );
}
