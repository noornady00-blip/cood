"use client";

import { useState } from 'react';

export interface SearchFilters {
  brand: string;
  minPrice: string;
  maxPrice: string;
  year: string;
}

export default function QuickSearch({ onSearch }: { onSearch?: (filters: SearchFilters) => void }) {
  const [filters, setFilters] = useState<SearchFilters>({
    brand: '',
    minPrice: '',
    maxPrice: '',
    year: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    // Real-time filtering sub-second response
    if (onSearch) {
      onSearch(newFilters);
    }
  };

  return (
    <div className="bg-[#1A1A1A] p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] border border-white/10 max-w-5xl mx-auto -mt-24 relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Brand Filter */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400 font-medium block">الماركة</label>
          <select 
            name="brand" 
            value={filters.brand} 
            onChange={handleChange}
            className="w-full bg-[#0D0D0D] border border-white/20 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none"
          >
            <option value="">الكل</option>
            <option value="تويوتا">تويوتا</option>
            <option value="هيونداي">هيونداي</option>
            <option value="كيا">كيا</option>
            <option value="مرسيدس">مرسيدس</option>
            <option value="بي ام دبليو">بي ام دبليو</option>
            <option value="نيسان">نيسان</option>
          </select>
        </div>

        {/* Year Filter */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400 font-medium block">سنة الصنع</label>
          <select 
            name="year" 
            value={filters.year} 
            onChange={handleChange}
            className="w-full bg-[#0D0D0D] border border-white/20 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none"
          >
            <option value="">الكل</option>
            {[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* Price Filters */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400 font-medium block">السعر من</label>
          <input 
            type="number"
            name="minPrice" 
            placeholder="مثال: 500,000"
            value={filters.minPrice} 
            onChange={handleChange}
            className="w-full bg-[#0D0D0D] border border-white/20 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-gray-600"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-400 font-medium block">السعر إلى</label>
          <input 
            type="number"
            name="maxPrice" 
            placeholder="مثال: 1,500,000"
            value={filters.maxPrice} 
            onChange={handleChange}
            className="w-full bg-[#0D0D0D] border border-white/20 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-gray-600"
          />
        </div>
      </div>
      
      <div className="mt-6 flex justify-end">
        <button 
          onClick={() => onSearch && onSearch(filters)}
          className="bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-bold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity w-full md:w-auto shadow-[0_0_15px_rgba(212,175,55,0.4)]"
        >
          بحث الآن
        </button>
      </div>
    </div>
  );
}
