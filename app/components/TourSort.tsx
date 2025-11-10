// components/TourSort.tsx
"use client";

import { SortOption } from "../types";

interface TourSortProps {
  sortOption: SortOption;
  setSortOption: (option: SortOption) => void;
}

export default function TourSort({ sortOption, setSortOption }: TourSortProps) {
  return (
    <div className="mb-4">
      <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-1">
        Эрэмбэлэх
      </label>
      <select
        id="sort"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value as SortOption)}
        className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
      >
        <option value="default">Санал болгох</option>
        <option value="price-asc">Үнэ: Багаас их рүү</option>
        <option value="price-desc">Үнэ: Ихээс бага руу</option>
        <option value="duration-asc">Хоног: Богиноос урт руу</option>
        <option value="duration-desc">Хоног: Уртаас богино руу</option>
      </select>
    </div>
  );
}