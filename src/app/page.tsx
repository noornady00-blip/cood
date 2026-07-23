"use client";

import { useState } from 'react';
import Header from '@/components/layout/Header';
import HeroSection from '@/components/home/HeroSection';
import QuickSearch, { SearchFilters } from '@/components/home/QuickSearch';
import CarCard from '@/components/ui/CarCard';
import { MOCK_CARS, CarProps } from '@/lib/mockData';

export default function Home() {
  const [filteredCars, setFilteredCars] = useState<CarProps[]>(MOCK_CARS);

  const handleSearch = (filters: SearchFilters) => {
    const result = MOCK_CARS.filter(car => {
      let matches = true;

      if (filters.brand && car.brand !== filters.brand) {
        matches = false;
      }
      
      if (filters.year && car.year.toString() !== filters.year) {
        matches = false;
      }
      
      if (filters.minPrice) {
        if (car.price < parseInt(filters.minPrice)) matches = false;
      }
      
      if (filters.maxPrice) {
        if (car.price > parseInt(filters.maxPrice)) matches = false;
      }

      return matches;
    });

    setFilteredCars(result);
  };

  return (
    <main className="min-h-screen bg-[#0D0D0D]">
      <Header />
      
      <HeroSection />
      
      <div className="container mx-auto px-4">
        <QuickSearch onSearch={handleSearch} />
      </div>

      <section className="py-20 bg-[#0D0D0D]">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">أحدث السيارات</h2>
              <p className="text-gray-400">تصفح أحدث السيارات المضافة حديثاً للموقع</p>
            </div>
            <span className="text-[#D4AF37] font-medium hidden sm:block">
              {filteredCars.length} سيارة مطابقة
            </span>
          </div>

          {filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredCars.map(car => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-[#1A1A1A] rounded-2xl border border-white/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="text-xl font-bold text-white mb-2">لا توجد سيارات مطابقة</h3>
              <p className="text-gray-400">حاول تعديل فلاتر البحث للحصول على نتائج أكثر</p>
            </div>
          )}
        </div>
      </section>
      
      {/* Footer can be built later in the phase, keeping it simple for now */}
      <footer className="bg-[#1A1A1A] py-8 border-t border-white/10 text-center text-gray-400">
        <p>جميع الحقوق محفوظة &copy; {new Date().getFullYear()} Car Zone</p>
      </footer>
    </main>
  );
}
