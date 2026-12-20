import { Check } from 'lucide-react';
import type { Creator } from '../types/streamly';

interface CreatorAvatarProps {
  creator: Creator;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showLiveRing?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CreatorAvatarProps['size']>, string> = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-20 h-20 sm:w-24 sm:h-24 text-2xl sm:text-3xl',
};

export function CreatorAvatar({
  creator,
  size = 'md',
  showLiveRing = false,
  className = '',
}: CreatorAvatarProps) {
  return (
    <div
      className={`relative shrink-0 inline-flex items-center justify-center rounded-full font-display font-bold text-white select-none ${
        SIZE_CLASSES[size]
      } ${showLiveRing && creator.isLiveNow ? 'ring-2 ring-[#EF4444] ring-offset-2 ring-offset-[#0B0D0F]' : ''} ${className}`}
      style={{ background: creator.avatarBg }}
      aria-label={creator.name}
    >
      <span>{creator.initials}</span>
      {size === 'xl' && creator.isLiveNow && (
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#EF4444] text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
          Live
        </span>
      )}
    </div>
  );
}

export function VerifiedBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#53FC18]/20 text-[#53FC18] shrink-0 ${className}`}
      title="Verified creator"
      aria-label="Verified creator"
    >
      <Check className="w-2.5 h-2.5 stroke-[3]" />
    </span>
  );
}
