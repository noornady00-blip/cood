"use client";

import { MOCK_CARS } from "@/lib/mockData";
import { useState } from "react";
import Image from "next/image";

export default function AdminCarsPage() {
  const [cars, setCars] = useState(MOCK_CARS);

  const updateStatus = (id: string, status: 'available' | 'reserved' | 'sold') => {
    setCars(cars.map(c => c.id === id ? { ...c, status } : c));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">إدارة السيارات</h1>
        <button className="bg-[#D4AF37] text-black px-6 py-2 rounded-lg font-bold hover:bg-[#C5A059] transition-colors shadow-lg">
          + سيارة جديدة
        </button>
      </div>

      <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-right">
          <thead className="bg-[#0D0D0D] text-gray-400 border-b border-white/10">
            <tr>
              <th className="p-4 font-medium">السيارة</th>
              <th className="p-4 font-medium">السعر</th>
              <th className="p-4 font-medium">الحالة</th>
              <th className="p-4 font-medium">تغيير الحالة</th>
              <th className="p-4 font-medium">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {cars.map(car => (
              <tr key={car.id} className="hover:bg-white/5 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-12 rounded overflow-hidden">
                      <Image src={car.imageUrl} alt={car.title} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-white font-bold">{car.title}</p>
                      <p className="text-sm text-gray-400">{car.year}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-[#D4AF37] font-bold">
                  {new Intl.NumberFormat('ar-EG').format(car.price)}
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium text-white
                    ${car.status === 'available' ? 'bg-green-600/20 text-green-400' : 
                      car.status === 'reserved' ? 'bg-orange-500/20 text-orange-400' : 'bg-red-500/20 text-red-400'}`}>
                    {car.status === 'available' ? 'متاحة' : car.status === 'reserved' ? 'محجوزة' : 'مباعة'}
                  </span>
                </td>
                <td className="p-4">
                  <select 
                    value={car.status} 
                    onChange={(e) => updateStatus(car.id, e.target.value as any)}
                    className="bg-[#0D0D0D] border border-white/20 text-white rounded px-2 py-1 text-sm focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="available">متاحة</option>
                    <option value="reserved">محجوزة</option>
                    <option value="sold">مباعة</option>
                  </select>
                </td>
                <td className="p-4">
                  <button className="text-gray-400 hover:text-white mx-2 transition-colors">تعديل</button>
                  <button className="text-gray-400 hover:text-red-500 mx-2 transition-colors">حذف</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
