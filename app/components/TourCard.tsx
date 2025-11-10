// components/TourCard.tsx
import { Tour } from "../types";
// import Image from "next/image";

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="relative w-full h-48">
        {/* <Image 
          src={tour.imageUrl || "/images/placeholder.jpg"} 
          alt={tour.title} 
          layout="fill"
          objectFit="cover" 
        /> */}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{tour.title}</h3>
        <p className="text-gray-600 mb-1">Үргэлжлэх хугацаа: {tour.duration} хоног</p>
        <p className="text-blue-600 font-bold text-xl">{tour.price.toLocaleString()}₮</p>
      </div>
    </div>
  );
}