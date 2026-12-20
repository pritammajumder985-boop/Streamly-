import { Compass, Home, Radio, Users } from 'lucide-react';
import type { Creator, NavSection } from '../types/streamly';
import { CreatorAvatar } from './CreatorAvatar';

interface SidebarProps {
  activeSection: NavSection | null;
  collapsed: boolean;
  onNavigate: (section: NavSection) => void;
  onSelectCreator: (creatorId: string) => void;
  subscribedCreators: Creator[];
  activeCreatorId?: string | null;
}

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  mobileLabel: string;
  icon: typeof Home;
}[] = [
  { id: 'home', label: 'Home', mobileLabel: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', mobileLabel: 'Explore', icon: Compass },
  {
    id: 'subscriptions',
    label: 'Subscriptions',
    mobileLabel: 'Following',
    icon: Users,
  },
  { id: 'live', label: 'Live', mobileLabel: 'Live', icon: Radio },
];

export function Sidebar({
  activeSection,
  collapsed,
  onNavigate,
  onSelectCreator,
  subscribedCreators,
  activeCreatorId,
}: SidebarProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] bg-[#0B0D0F] border-r border-white/[0.06] overflow-y-auto transition-all duration-200 ${
          collapsed ? 'w-[74px] px-2 py-3' : 'w-60 px-3 py-4'
        }`}
        aria-label="Primary navigation"
      >
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                title={collapsed ? item.label : undefined}
                className={`group flex items-center rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18] ${
                  collapsed
                    ? 'flex-col justify-center gap-1 py-2.5 px-1'
                    : 'gap-3.5 px-3 py-2.5 text-left'
                } ${
                  isActive
                    ? 'bg-[#181C20] text-white font-semibold'
                    : 'text-[#9CA3AF] hover:bg-white/[0.05] hover:text-[#F3F4F6]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 transition-colors ${
                    isActive
                      ? item.id === 'live'
                        ? 'text-[#EF4444]'
                        : 'text-[#53FC18]'
                      : 'text-[#9CA3AF] group-hover:text-white'
                  }`}
                />
                <span
                  className={`${
                    collapsed ? 'text-[10px]' : 'text-sm'
                  } whitespace-nowrap truncate`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Subscribed creators quick jump list */}
        {!collapsed && (
          <div className="mt-6 pt-5 border-t border-white/[0.06]">
            <div className="px-3 mb-2 text-xs font-semibold text-[#6B7280]">
              Following
            </div>
            {subscribedCreators.length === 0 ? (
              <p className="px-3 text-xs text-[#6B7280] leading-relaxed">
                Subscribe to creators to see them here.
              </p>
            ) : (
              <div className="flex flex-col gap-0.5">
                {subscribedCreators.map((creator) => {
                  const isCurrent = activeCreatorId === creator.id;
                  return (
                    <button
                      key={creator.id}
                      type="button"
                      onClick={() => onSelectCreator(creator.id)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18] ${
                        isCurrent
                          ? 'bg-[#181C20] text-white'
                          : 'text-[#D1D5DB] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <CreatorAvatar creator={creator} size="xs" />
                      <span className="text-sm truncate flex-1">{creator.name}</span>
                      {creator.isLiveNow && (
                        <span className="text-[10px] font-bold uppercase text-[#EF4444] shrink-0">
                          Live
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Quiet footer note */}
        {!collapsed && (
          <div className="mt-auto pt-6 px-3 pb-2 text-[11px] text-[#6B7280] leading-relaxed">
            Demo preview with sample videos and local browser storage.
          </div>
        )}
      </aside>

      {/* Mobile / Android Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B0D0F]/95 backdrop-blur-md border-t border-white/[0.08] pb-safe"
      >
        <div className="grid grid-cols-4 h-[60px]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive
                    ? item.id === 'live'
                      ? 'text-[#EF4444]'
                      : 'text-[#53FC18]'
                    : 'text-[#9CA3AF]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium whitespace-nowrap">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
