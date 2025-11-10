// components/TourList.tsx
import { Tour } from "../types";
import TourCard from "./TourCard";

interface TourListProps {
  tours: Tour[];
}

export default function TourList({ tours }: TourListProps) {
  if (tours.length === 0) {
    return <p className="text-center text-gray-500">Илэрц олдсонгүй. Шүүлтүүрээ өөрчилж үзнэ үү.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tours.map(tour => (
        <TourCard key={tour.id} tour={tour} />
      ))}
    </div>
  );
}