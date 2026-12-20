import type {
  ChatMessage,
  Creator,
  Video,
  VideoCategory,
  VideoComment,
} from '../types/streamly';

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'All',
  'Live Now',
  'Gaming',
  'Tech',
  'Travel',
  'Music',
  'Food',
];

export const CREATORS: Creator[] = [
  {
    id: 'cr-kenji',
    name: 'Kenji Frames',
    handle: '@kenjiframes',
    initials: 'KF',
    verified: true,
    subscribers: 842000,
    bio: 'Cinematographer and night-walker documenting urban architecture, rain-soaked streets, and quiet corners across East Asia.',
    location: 'Tokyo, Japan',
    joinedDate: 'Joined Mar 2021',
    schedule: 'New 4K walks every Wednesday & Sunday',
    accentColor: '#F97316',
    avatarBg: 'linear-gradient(135deg, #2B1D14 0%, #EA580C 100%)',
    isLiveNow: false,
    links: [
      { label: 'Portfolio', url: '#portfolio' },
      { label: 'LUT Pack', url: '#luts' },
    ],
  },
  {
    id: 'cr-apex',
    name: 'Apex Arena Live',
    handle: '@apexarenalive',
    initials: 'AA',
    verified: true,
    subscribers: 1420000,
    bio: 'Official home for weekend LAN finals, live match analysis, post-game interviews, and community scrims.',
    location: 'Berlin, Germany',
    joinedDate: 'Joined Jan 2020',
    schedule: 'Live tournaments Fri–Sun at 18:00 CET',
    accentColor: '#53FC18',
    avatarBg: 'linear-gradient(135deg, #0D2818 0%, #22C55E 100%)',
    isLiveNow: true,
    links: [
      { label: 'Match Schedule', url: '#schedule' },
      { label: 'Discord', url: '#discord' },
    ],
  },
  {
    id: 'cr-switchlab',
    name: 'Maya SwitchLab',
    handle: '@mayaswitchlab',
    initials: 'MS',
    verified: true,
    subscribers: 518000,
    bio: 'Custom mechanical keyboards, tactile desk setups, minimalist studio acoustics, and practical teardown guides.',
    location: 'Toronto, Canada',
    joinedDate: 'Joined Aug 2022',
    schedule: 'Builds every Thursday at 15:00 EST',
    accentColor: '#4ADE80',
    avatarBg: 'linear-gradient(135deg, #14261E 0%, #16A34A 100%)',
    isLiveNow: true,
    links: [
      { label: 'Build List', url: '#builds' },
      { label: 'Sound Tests', url: '#sounds' },
    ],
  },
  {
    id: 'cr-nordic',
    name: 'Nordic Altitude',
    handle: '@nordicaltitude',
    initials: 'NA',
    verified: true,
    subscribers: 695000,
    bio: 'Backcountry drone cinematography and slow-cinema dispatches from alpine ridges, fjords, and volcanic coastlines.',
    location: 'Innsbruck, Austria',
    joinedDate: 'Joined Oct 2019',
    schedule: 'Bi-weekly short documentaries',
    accentColor: '#38BDF8',
    avatarBg: 'linear-gradient(135deg, #0C2233 0%, #0284C7 100%)',
    isLiveNow: false,
    links: [
      { label: 'Gear List', url: '#gear' },
      { label: 'Prints', url: '#prints' },
    ],
  },
  {
    id: 'cr-analog',
    name: 'Signal & Tape',
    handle: '@signalntape',
    initials: 'ST',
    verified: true,
    subscribers: 389000,
    bio: 'Late-night modular synth sessions, hardware restorations, and raw analog beatmaking recorded live in one take.',
    location: 'Bristol, UK',
    joinedDate: 'Joined May 2021',
    schedule: 'Live patch sessions Tuesdays at 21:00 GMT',
    accentColor: '#F59E0B',
    avatarBg: 'linear-gradient(135deg, #291D0A 0%, #D97706 100%)',
    isLiveNow: true,
    links: [
      { label: 'Bandcamp', url: '#bandcamp' },
      { label: 'Patch Notes', url: '#patches' },
    ],
  },
  {
    id: 'cr-roast',
    name: 'Kanso Roasters',
    handle: '@kansoroasters',
    initials: 'KR',
    verified: false,
    subscribers: 214000,
    bio: 'Dialing in single-origin espresso, exploring Japanese pour-over rituals, and testing home barista gear honestly.',
    location: 'Melbourne, Australia',
    joinedDate: 'Joined Feb 2023',
    schedule: 'Brew guides every Saturday morning',
    accentColor: '#D4A373',
    avatarBg: 'linear-gradient(135deg, #261A12 0%, #92400E 100%)',
    isLiveNow: false,
    links: [
      { label: 'Brew Ratios', url: '#ratios' },
      { label: 'Bean Journal', url: '#journal' },
    ],
  },
];

export const VIDEOS: Video[] = [
  {
    id: 'vid-esports-finals',
    title: 'Grand Finals Live: Berlin LAN Championship — Map 3 Decider',
    description:
      'Watch the championship decider live from Berlin. Full broadcast feed with live tactical replay breakdowns, player comms highlights, and post-match studio desk analysis. Demo broadcast for preview purposes.',
    creatorId: 'cr-apex',
    category: 'Gaming',
    views: 428900,
    likes: 31200,
    uploadedAt: 'Streaming now',
    durationSeconds: 5420,
    isLive: true,
    liveViewers: 48320,
    thumbnailUrl: '/src/assets/images/thumb_esports_arena_1797791747128.jpg',
    thumbnailStyle: 'photo',
    chapters: [
      { timeSeconds: 0, label: 'Arena walkouts & veto' },
      { timeSeconds: 420, label: 'Map 1 opening pistol round' },
      { timeSeconds: 1680, label: 'Halftime desk breakdown' },
      { timeSeconds: 3200, label: 'Map 3 decider live' },
    ],
    tags: ['Esports', 'Live Finals', 'FPS', 'LAN'],
    captionsSample: [
      'Welcome back to the Berlin Arena for the Map 3 decider.',
      'Crowd energy is unreal heading into the opening buy round.',
      'Clean retake coming through mid-lane — watch the minimap.',
      'That clutch keeps them alive in the championship series!',
    ],
  },
  {
    id: 'vid-tokyo-rain',
    title: 'Midnight Rain Walk Through Shinjuku Alleyways — Ambient City Film',
    description:
      'A calm, unhurried late-night walk through Omoide Yokocho and surrounding backstreets right after a summer downpour. Recorded handheld on a 35mm prime with natural ambient street audio.',
    creatorId: 'cr-kenji',
    category: 'Travel',
    views: 612400,
    likes: 48900,
    uploadedAt: '2 days ago',
    durationSeconds: 1645,
    isLive: false,
    thumbnailUrl: '/src/assets/images/thumb_tokyo_drift_1797791749210.jpg',
    thumbnailStyle: 'photo',
    chapters: [
      { timeSeconds: 0, label: 'Entering West Shinjuku' },
      { timeSeconds: 310, label: 'Lantern alley in the rain' },
      { timeSeconds: 890, label: 'Quiet crossing after midnight' },
      { timeSeconds: 1320, label: 'Last train departure' },
    ],
    tags: ['Tokyo', 'Night Walk', 'Ambient', '4K Film'],
    captionsSample: [
      'Rain always softens the reflections down this side street.',
      'Most shops are winding down as midnight approaches.',
      'Listen to the patter on the awnings — pure calm.',
      'Heading toward the east exit before the last train leaves.',
    ],
  },
  {
    id: 'vid-mech-keyboard',
    title: 'Building a Silent Matte-Black 65% Mechanical Keyboard From Scratch',
    description:
      'Full step-by-step build of a custom anodized 65% aluminum board with forest green accents, lubed tactile switches, gasket mounting, and a raw microphone sound test at the end.',
    creatorId: 'cr-switchlab',
    category: 'Tech',
    views: 284700,
    likes: 19400,
    uploadedAt: 'Streaming now',
    durationSeconds: 1980,
    isLive: true,
    liveViewers: 6140,
    thumbnailUrl: '/src/assets/images/thumb_mech_keyboard_1797791746154.jpg',
    thumbnailStyle: 'photo',
    chapters: [
      { timeSeconds: 0, label: 'Unboxing parts & layout plan' },
      { timeSeconds: 410, label: 'Stabilizer tuning & lube' },
      { timeSeconds: 980, label: 'Gasket mount assembly' },
      { timeSeconds: 1620, label: 'Final typing sound test' },
    ],
    tags: ['Keyboard', 'Desk Setup', 'Tech Build', 'Hardware'],
    captionsSample: [
      'Today we are pairing a matte-black chassis with olive accents.',
      'Taking a second pass on the spacebar stabilizers to remove rattle.',
      'Notice how clean the gasket flex feels once everything seats.',
      'Quiet mics up — here is the full typing sound test.',
    ],
  },
  {
    id: 'vid-alpine-drone',
    title: 'First Light Over the Dolomites — 4K Alpine Drone Short',
    description:
      'Three cold mornings hiking above 2,400 meters to catch low valley cloud inversions rolling past the jagged limestone spires at sunrise. Color graded for deep contrast on dark displays.',
    creatorId: 'cr-nordic',
    category: 'Travel',
    views: 934200,
    likes: 76500,
    uploadedAt: '5 days ago',
    durationSeconds: 742,
    isLive: false,
    thumbnailUrl: '/src/assets/images/thumb_alpine_drone_1797791748525.jpg',
    thumbnailStyle: 'photo',
    chapters: [
      { timeSeconds: 0, label: 'Blue hour ridge launch' },
      { timeSeconds: 185, label: 'Cloud inversion rolls in' },
      { timeSeconds: 430, label: 'Golden spire sweep' },
      { timeSeconds: 620, label: 'Final descent shot' },
    ],
    tags: ['Dolomites', 'Drone', 'Nature', 'Cinematography'],
    captionsSample: [
      'Wind dropped to almost zero ten minutes before sunrise.',
      'That blanket of cloud stayed trapped in the valley all morning.',
      'Watching the first amber beam hit the highest ridge.',
      'Packing down batteries before the afternoon mist climbs back up.',
    ],
  },
  {
    id: 'vid-synth-live',
    title: 'Late-Night Analog Synth Jam: Live Modular Patching & Tape Loops',
    description:
      'Unscripted hardware session recorded live in one room with zero computer plugins. Building a warm evolving ambient progression from raw oscillators, analog chorus, and cassette tape delay.',
    creatorId: 'cr-analog',
    category: 'Music',
    views: 196300,
    likes: 16800,
    uploadedAt: 'Streaming now',
    durationSeconds: 3600,
    isLive: true,
    liveViewers: 3290,
    thumbnailUrl: '/src/assets/images/thumb_synth_studio_1797791749681.jpg',
    thumbnailStyle: 'photo',
    chapters: [
      { timeSeconds: 0, label: 'Tuning oscillators & clock' },
      { timeSeconds: 780, label: 'Adding warm bass pulse' },
      { timeSeconds: 1840, label: 'Tape delay texture swell' },
      { timeSeconds: 2950, label: 'Stripped-back outro' },
    ],
    tags: ['Synth', 'Modular', 'Live Music', 'Lo-Fi'],
    captionsSample: [
      'Patching the main clock straight into the filter envelope.',
      'Slowly opening resonance to let the harmonics breathe.',
      'Swapping in a weathered cassette loop for subtle wobble.',
      'Thanks for hanging out on this late-night session.',
    ],
  },
  {
    id: 'vid-espresso-dial',
    title: 'Why Your Home Espresso Tastes Sour (And the 3-Minute Fix)',
    description:
      'Pulling shots side-by-side through a naked portafilter to show channeling, grind size drift, water temperature, and how a simple 1:2.2 ratio unlocks balanced sweetness.',
    creatorId: 'cr-roast',
    category: 'Food',
    views: 341800,
    likes: 27400,
    uploadedAt: '1 week ago',
    durationSeconds: 895,
    isLive: false,
    thumbnailUrl: '/src/assets/images/thumb_coffee_barista_1797791749750.jpg',
    thumbnailStyle: 'photo',
    chapters: [
      { timeSeconds: 0, label: 'Tasting the sour baseline shot' },
      { timeSeconds: 215, label: 'Grind fineness adjustment' },
      { timeSeconds: 510, label: 'Yield ratio comparison' },
      { timeSeconds: 740, label: 'Quick morning checklist' },
    ],
    tags: ['Espresso', 'Coffee', 'Guide', 'Barista'],
    captionsSample: [
      'Start by checking your extraction time from the very first drip.',
      'Notice how tightening the grind slows the pour into golden syrupy crema.',
      'Yielding just a few grams longer rounds out sharp acidity immediately.',
      'Keep notes on your ratio and every bag becomes easy to dial in.',
    ],
  },
  {
    id: 'vid-retro-speedrun',
    title: 'How One Pixel Changed Competitive Platformer Speedrunning Forever',
    description:
      'A crisp visual breakdown tracing ten years of frame-perfect discoveries, routing breakthroughs, and how community runners shaved 14 minutes off the world record.',
    creatorId: 'cr-apex',
    category: 'Gaming',
    views: 518600,
    likes: 44100,
    uploadedAt: '1 week ago',
    durationSeconds: 1320,
    isLive: false,
    thumbnailStyle: 'retro-grid',
    artSubtitle: 'Frame Data & Routing',
    artAccent: '#53FC18',
    chapters: [
      { timeSeconds: 0, label: 'The original 2016 route' },
      { timeSeconds: 340, label: 'Wall-clip physics explained' },
      { timeSeconds: 820, label: 'The sub-40 breakthrough' },
    ],
    tags: ['Speedrun', 'Gaming History', 'Analysis'],
    captionsSample: [
      'Every millisecond starts with understanding how the physics loop updates.',
      'Runners spotted a single misaligned hitbox hidden in Stage 4.',
      'Within forty-eight hours, the leaderboard collapsed by three minutes.',
    ],
  },
  {
    id: 'vid-tape-masters',
    title: 'Inside the Minimalist Chord Progression Behind Iconic Game Soundtracks',
    description:
      'Breaking down modal interchange, borrowed minor chords, and subtle stereo panning techniques that give dark sci-fi and indie game scores their emotional weight.',
    creatorId: 'cr-analog',
    category: 'Music',
    views: 154200,
    likes: 12900,
    uploadedAt: '2 weeks ago',
    durationSeconds: 1105,
    isLive: false,
    thumbnailStyle: 'vinyl-wave',
    artSubtitle: 'Harmony Breakdown',
    artAccent: '#F59E0B',
    chapters: [
      { timeSeconds: 0, label: 'Listening to the main motif' },
      { timeSeconds: 290, label: 'Voice leading trick' },
      { timeSeconds: 760, label: 'Adding subtle saturation' },
    ],
    tags: ['Music Theory', 'Soundtracks', 'Production'],
    captionsSample: [
      'Notice the quiet tension when we drop a single inner note down one semitone.',
      'Keeping the top voice steady lets the chords drift without feeling busy.',
      'Just a touch of tape saturation glues the whole mix together.',
    ],
  },
  {
    id: 'vid-desk-acoustics',
    title: 'Clean Audio on a Small Budget: Room Acoustics for Creators',
    description:
      'Practical sound treatment experiments comparing bare drywall, dense curtains, bookshelves, and DIY bass traps so your voice sounds studio-ready on any mic.',
    creatorId: 'cr-switchlab',
    category: 'Tech',
    views: 229500,
    likes: 18300,
    uploadedAt: '3 weeks ago',
    durationSeconds: 1040,
    isLive: false,
    thumbnailStyle: 'minimal-code',
    artSubtitle: 'Audio & Setup Lab',
    artAccent: '#38BDF8',
    chapters: [
      { timeSeconds: 0, label: 'Echo test in untreated room' },
      { timeSeconds: 320, label: 'Placement beats foam' },
      { timeSeconds: 740, label: 'Before & after comparison' },
    ],
    tags: ['Audio', 'Streaming Setup', 'Creator Gear'],
    captionsSample: [
      'First step before buying a pricier microphone is taming reflections.',
      'Pulling the mic just two inches closer cuts room echo dramatically.',
      'Listen to the before and after waveform difference here.',
    ],
  },
  {
    id: 'vid-pro-warmup',
    title: 'Pro Team Aim & Utility Warmup Routine (25-Minute Daily Drill)',
    description:
      'A structured pre-match practice routine used by roster coaches to build consistent crosshair placement, calm flick recovery, and cleaner communication.',
    creatorId: 'cr-apex',
    category: 'Gaming',
    views: 309100,
    likes: 22600,
    uploadedAt: '3 weeks ago',
    durationSeconds: 1490,
    isLive: false,
    thumbnailStyle: 'stadium-pulse',
    artSubtitle: 'Coaching Series',
    artAccent: '#A855F7',
    chapters: [
      { timeSeconds: 0, label: 'Wrist & pacing warmup' },
      { timeSeconds: 450, label: 'Micro-adjustment lanes' },
      { timeSeconds: 1020, label: 'Retake communication drills' },
    ],
    tags: ['Coaching', 'Esports', 'Practice'],
    captionsSample: [
      'Consistency beats speed during the first five minutes of warmup.',
      'Reset your crosshair smoothly back to head level after every burst.',
      'Short, clear callouts keep your teammates calm under pressure.',
    ],
  },
];

export const INITIAL_COMMENTS: VideoComment[] = [
  {
    id: 'cmt-1',
    videoId: 'vid-tokyo-rain',
    authorName: 'Devon Brooks',
    authorInitials: 'DB',
    authorBg: 'linear-gradient(135deg, #1E293B 0%, #3B82F6 100%)',
    text: 'The wet pavement reflections in this are unreal. Put this on my second monitor while working late and it felt so peaceful.',
    timestamp: '1 day ago',
    likes: 184,
  },
  {
    id: 'cmt-2',
    videoId: 'vid-tokyo-rain',
    authorName: 'Sora Takahashi',
    authorInitials: 'ST',
    authorBg: 'linear-gradient(135deg, #27272A 0%, #F97316 100%)',
    text: 'Audio mixing here is spot-on — no harsh traffic peaks, just rain and distant footsteps.',
    timestamp: '18 hours ago',
    likes: 92,
  },
  {
    id: 'cmt-3',
    videoId: 'vid-esports-finals',
    authorName: 'Liam Novak',
    authorInitials: 'LN',
    authorBg: 'linear-gradient(135deg, #0D2818 0%, #22C55E 100%)',
    text: 'Map 3 has been pure chaos so far. Production quality from the Berlin stage looks crisp on phone too.',
    timestamp: '12 minutes ago',
    likes: 64,
  },
  {
    id: 'cmt-4',
    videoId: 'vid-mech-keyboard',
    authorName: 'Hannah Park',
    authorInitials: 'HP',
    authorBg: 'linear-gradient(135deg, #1E1B4B 0%, #6366F1 100%)',
    text: 'That olive-on-black keycap combo is so clean. Finally convinced me to swap out my rattly stabilizers this weekend.',
    timestamp: '3 hours ago',
    likes: 47,
  },
  {
    id: 'cmt-5',
    videoId: 'vid-alpine-drone',
    authorName: 'Marco Bellini',
    authorInitials: 'MB',
    authorBg: 'linear-gradient(135deg, #0C2233 0%, #0EA5E9 100%)',
    text: 'Catching an inversion like that above the Dolomites is once-in-a-year luck. Incredible pacing.',
    timestamp: '3 days ago',
    likes: 128,
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'chat-1',
    user: 'Kai_V',
    color: '#53FC18',
    text: 'Stream looks super sharp on dark mode!',
    time: 'now',
  },
  {
    id: 'chat-2',
    user: 'NadiaPlays',
    color: '#38BDF8',
    text: 'That timing was so close, cannot believe they held the angle.',
    time: 'now',
  },
  {
    id: 'chat-3',
    user: 'Apex Arena Live',
    color: '#53FC18',
    text: 'Welcome everyone joining from mobile and desktop! Drop your predictions below.',
    time: 'now',
    isCreator: true,
  },
  {
    id: 'chat-4',
    user: 'Riku98',
    color: '#F59E0B',
    text: 'My money is on overtime for this map.',
    time: 'now',
  },
  {
    id: 'chat-5',
    user: 'ElenaM',
    color: '#C084FC',
    text: 'Love how clean this layout feels.',
    time: 'now',
  },
];

export function getCreatorById(id: string): Creator | undefined {
  return CREATORS.find((c) => c.id === id);
}

export function getVideoById(id: string): Video | undefined {
  return VIDEOS.find((v) => v.id === id);
}

export function formatViews(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(count % 1_000_000 === 0 ? 0 : 1)}M`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(count >= 100_000 ? 0 : 1)}K`;
  }
  return count.toLocaleString();
}

export function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
