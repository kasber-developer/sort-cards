// app/tours/page.tsx
"use client";

import { useState, useEffect } from "react";
import TourFilters from "../components/TourFilters";
import TourList from "../components/TourList";
import TourSort from "../components/TourSort"; // Шинээр нэмсэн компонент
import { Tour, SortOption } from "../types"; // SortOption төрлийг импортлох

// Жишээ өгөгдөл (хуучнаараа)
const allToursData: Tour[] = [
  // Говийн бүсийн аяллууд
  { id: 1, title: "Говийн гайхамшигт аялал", price: 1200000, duration: 7, imageUrl: "/images/placeholder.jpg" },
  { id: 2, title: "Ёлын ам, Хонгорын элс", price: 850000, duration: 5, imageUrl: "/images/placeholder.jpg" },
  { id: 3, title: "Цагаан суварга, Бага газрын чулуу", price: 650000, duration: 4, imageUrl: "/images/placeholder.jpg" },
  { id: 4, title: "Говийн Гурван Сайхан бүтэн тойрох аялал", price: 2100000, duration: 10, imageUrl: "/images/placeholder.jpg" },
  { id: 5, title: "Их газрын чулууны нууцаар", price: 450000, duration: 3, imageUrl: "/images/placeholder.jpg" },

  // Төвийн бүсийн аяллууд
  { id: 6, title: "Хархорин, Эрдэнэзуу хийдийн аялал", price: 500000, duration: 3, imageUrl: "/images/placeholder.jpg" },
  { id: 7, title: "Орхоны хөндийн дурсгалт газрууд", price: 950000, duration: 6, imageUrl: "/images/placeholder.jpg" },
  { id: 8, title: "Тэрэлж, Цонжин болдог богино аялал", price: 250000, duration: 2, imageUrl: "/images/placeholder.jpg" },
  { id: 9, title: "Хорго, Тэрхийн цагаан нуур", price: 1100000, duration: 7, imageUrl: "/images/placeholder.jpg" },
  { id: 10, title: "Өгий нуурын амралт", price: 600000, duration: 4, imageUrl: "/images/placeholder.jpg" },
  { id: 11, title: "Улаан цутгалангийн адал явдал", price: 900000, duration: 5, imageUrl: "/images/placeholder.jpg" },
  { id: 12, title: "Хустайн нуруу, зэрлэг тахь", price: 200000, duration: 1, imageUrl: "/images/placeholder.jpg" },

  // Хангайн бүсийн аяллууд
  { id: 13, title: "Хөвсгөл далайн эрэгт", price: 1300000, duration: 8, imageUrl: "/images/placeholder.jpg" },
  { id: 14, title: "Хөвсгөл-Ренчинлхүмбэ цаатны отогт", price: 2800000, duration: 12, imageUrl: "/images/placeholder.jpg" },
  { id: 15, title: "Завханы онгон байгаль", price: 2200000, duration: 11, imageUrl: "/images/placeholder.jpg" },
  { id: 16, title: "Архангайн үзэсгэлэнт газрууд", price: 1000000, duration: 6, imageUrl: "/images/placeholder.jpg" },
  { id: 17, title: "Хяргас, Увс нуурын тойрон аялал", price: 1900000, duration: 9, imageUrl: "/images/placeholder.jpg" },
  
  // Баруун бүсийн аяллууд
  { id: 18, title: "Алтай таван богд авиралт", price: 3500000, duration: 14, imageUrl: "/images/placeholder.jpg" },
  { id: 19, title: "Баян-Өлгий, Бүргэдийн баяр", price: 1800000, duration: 7, imageUrl: "/images/placeholder.jpg" },
  { id: 20, title: "Хотон, Хурган нуурын явган аялал", price: 2600000, duration: 10, imageUrl: "/images/placeholder.jpg" },
  { id: 21, title: "Хар-Ус нуурын эрэг дээр", price: 1700000, duration: 8, imageUrl: "/images/placeholder.jpg" },
  
  // Зүүн бүсийн аяллууд
  { id: 22, title: "Чингис хааны өлгий нутаг Хэнтий", price: 1400000, duration: 7, imageUrl: "/images/placeholder.jpg" },
  { id: 23, title: "Дорнодын тал нутаг, Мэнэнгийн тал", price: 1600000, duration: 8, imageUrl: "/images/placeholder.jpg" },
  { id: 24, title: "Буйр нуурын загасчлалын аялал", price: 1750000, duration: 9, imageUrl: "/images/placeholder.jpg" },
  
  // Тусгай сонирхлын аяллууд
  { id: 25, title: "Гэрэл зурагчдын аялал: Намрын говь", price: 1500000, duration: 6, imageUrl: "/images/placeholder.jpg" },
  { id: 26, title: "Морин аялал: Найман нуур", price: 1350000, duration: 8, imageUrl: "/images/placeholder.jpg" },
  { id: 27, title: "Нүүдэлчин ахуйтай танилцах аялал", price: 750000, duration: 4, imageUrl: "/images/placeholder.jpg" },
  { id: 28, title: "Од харах аялал (Говь)", price: 950000, duration: 5, imageUrl: "/images/placeholder.jpg" },
  { id: 29, title: "Түүхийн дурсгалт газруудаар", price: 1150000, duration: 7, imageUrl: "/images/placeholder.jpg" },
  { id: 30, title: "Тэмээн жингийн цуваа аялал", price: 1250000, duration: 6, imageUrl: "/images/placeholder.jpg" },

  // Нэмэлт аяллууд
  { id: 31, title: "Аглаг бүтээлийн хийд богино аялал", price: 180000, duration: 1, imageUrl: "/images/placeholder.jpg" },
  { id: 32, title: "Төвхөн хийд рүү явган аялал", price: 820000, duration: 4, imageUrl: "/images/placeholder.jpg" },
  { id: 33, title: "Элсэн тасархай, Хөгнө хан уул", price: 400000, duration: 2, imageUrl: "/images/placeholder.jpg" },
  { id: 34, title: "Их Монголын эзэнт гүрний нийслэлээр", price: 550000, duration: 3, imageUrl: "/images/placeholder.jpg" },
  { id: 35, title: "Байгалийн үзэсгэлэнт Богд хан уул", price: 150000, duration: 1, imageUrl: "/images/placeholder.jpg" },
  { id: 36, title: "Монгол номадик шоу үзэх аялал", price: 350000, duration: 2, imageUrl: "/images/placeholder.jpg" },
  { id: 37, title: "Дархадын цэнхэр хотгор", price: 2900000, duration: 13, imageUrl: "/images/placeholder.jpg" },
  { id: 38, title: "Шилийн богд, Ганга нуур", price: 1450000, duration: 7, imageUrl: "/images/placeholder.jpg" },
  { id: 39, title: "Эрээн нуур, Хэрлэнгийн хөдөө арал", price: 1100000, duration: 5, imageUrl: "/images/placeholder.jpg" },
  { id: 40, title: "Ховор ан амьтан ажиглах аялал", price: 2400000, duration: 10, imageUrl: "/images/placeholder.jpg" },
];

interface Filters {
  maxPrice: number;
  maxDuration: number;
}

export default function ToursPage() {
  const [filters, setFilters] = useState<Filters>({
    maxPrice: 3000000,
    maxDuration: 15,
  });

  // --- ШИНЭЭР НЭМСЭН ХЭСЭГ ---
  // 1. Эрэмбэлэлтийн state
  const [sortOption, setSortOption] = useState<SortOption>('default');

  // 2. Дэлгэцэнд харуулах (шүүгдэж, эрэмбэлэгдсэн) аяллын state
  const [displayedTours, setDisplayedTours] = useState<Tour[]>(allToursData);
  
  // 3. Шүүлтүүр эсвэл эрэмбэлэлт өөрчлөгдөх бүрт ажиллах useEffect
  useEffect(() => {
    // Эхлээд шүүлтүүрээ ажиллуулна
    const result = allToursData.filter(tour => {
      return tour.price <= filters.maxPrice && tour.duration <= filters.maxDuration;
    });

    // Дараа нь эрэмбэлэлтийг хийнэ
    // Array.prototype.sort() нь тухайн array-г шууд өөрчилдөг тул хуулбар үүсгэж ашиглах нь зөв.
    const sortableTours = [...result]; 
    
    switch (sortOption) {
      case 'price-asc':
        sortableTours.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sortableTours.sort((a, b) => b.price - a.price);
        break;
      case 'duration-asc':
        sortableTours.sort((a, b) => a.duration - b.duration);
        break;
      case 'duration-desc':
        sortableTours.sort((a, b) => b.duration - a.duration);
        break;
      case 'default':
      default:
        // 'default' үед анхны дарааллаар (ID-гаар) эрэмбэлэх эсвэл ямар нэг үйлдэл хийхгүй байж болно.
        sortableTours.sort((a, b) => a.id - b.id);
        break;
    }
    
    setDisplayedTours(sortableTours);

  }, [filters, sortOption]); // 'filters' ЭСВЭЛ 'sortOption' өөрчлөгдөхөд энэ код дахин ажиллана.

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Аяллууд</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          {/* Шүүлтүүр компонент (хуучнаараа) */}
          <div className="sticky top-24">
            <TourFilters filters={filters} setFilters={setFilters} />
          </div>
        </aside>
        <main className="md:col-span-3">
          {/* Эрэмбэлэлтийн компонент (ШИНЭЭР НЭМСЭН) */}
          <TourSort sortOption={sortOption} setSortOption={setSortOption} />

          {/* Аяллын жагсаалт компонент (prop-ийг өөрчилсөн) */}
          <TourList tours={displayedTours} /> 
        </main>
      </div>
    </div>
  );
}