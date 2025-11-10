// components/TourFilters.tsx
"use client";

// Энэ компонент нь ямар төрлийн props хүлээж авахаа тодорхойлно
interface TourFiltersProps {
  filters: {
    maxPrice: number;
    maxDuration: number;
  };
  setFilters: React.Dispatch<React.SetStateAction<{
    maxPrice: number;
    maxDuration: number;
  }>>;
}

export default function TourFilters({ filters, setFilters }: TourFiltersProps) {
  
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // ...filters гэж бичсэнээр 'maxDuration' утгыг хэвээр үлдээж, зөвхөн 'maxPrice'-г шинэчилнэ.
    setFilters({ ...filters, maxPrice: Number(e.target.value) });
  };

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, maxDuration: Number(e.target.value) });
  };

  return (
    <div className="p-4 rounded-lg shadow-md bg-white sticky top-24">
      <h3 className="text-xl font-semibold mb-4">Шүүлтүүр</h3>
      <div className="mb-6">
        <label htmlFor="price" className="block text-sm font-medium text-gray-700">
          Дээд үнэ: {filters.maxPrice.toLocaleString()}₮
        </label>
        <input
          id="price"
          type="range"
          min="100000"
          max="3000000" // Энэ утгыг өөрийн аяллын үнийн дүнд тааруулна уу
          step="50000"
          value={filters.maxPrice}
          onChange={handlePriceChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
      </div>
      <div>
        <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
          Дээд хоног: {filters.maxDuration} хоног
        </label>
        <input
          id="duration"
          type="range"
          min="1"
          max="15" // Энэ утгыг өөрийн аяллын хоногт тааруулна уу
          step="1"
          value={filters.maxDuration}
          onChange={handleDurationChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
}