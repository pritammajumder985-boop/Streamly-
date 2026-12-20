import type { VideoCategory } from '../types/streamly';

interface CategoryBarProps {
  categories: VideoCategory[];
  selected: VideoCategory;
  onSelect: (category: VideoCategory) => void;
}

export function CategoryBar({ categories, selected, onSelect }: CategoryBarProps) {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
      role="tablist"
      aria-label="Video categories"
    >
      {categories.map((category) => {
        const isActive = selected === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`min-h-[36px] px-4 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53FC18] ${
              isActive
                ? 'bg-[#53FC18] text-[#080A0C] font-semibold'
                : 'bg-[#14171A] text-[#D1D5DB] hover:bg-[#1E2228] hover:text-white border border-white/[0.06]'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
