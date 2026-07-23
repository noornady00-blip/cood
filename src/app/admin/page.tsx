import { MOCK_CARS } from "@/lib/mockData";

export default function AdminDashboard() {
  const total = MOCK_CARS.length;
  const available = MOCK_CARS.filter(c => c.status === 'available').length;
  const reserved = MOCK_CARS.filter(c => c.status === 'reserved').length;
  const sold = MOCK_CARS.filter(c => c.status === 'sold').length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">نظرة عامة</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1A1A1A] border border-white/10 p-6 rounded-2xl">
          <p className="text-gray-400 mb-2">إجمالي السيارات</p>
          <p className="text-4xl font-black text-white">{total}</p>
        </div>
        
        <div className="bg-[#1A1A1A] border border-green-500/30 p-6 rounded-2xl shadow-[0_0_15px_rgba(34,197,94,0.1)]">
          <p className="text-green-400 mb-2">متاحة</p>
          <p className="text-4xl font-black text-white">{available}</p>
        </div>
        
        <div className="bg-[#1A1A1A] border border-orange-500/30 p-6 rounded-2xl shadow-[0_0_15px_rgba(249,115,22,0.1)]">
          <p className="text-orange-400 mb-2">محجوزة</p>
          <p className="text-4xl font-black text-white">{reserved}</p>
        </div>
        
        <div className="bg-[#1A1A1A] border border-red-500/30 p-6 rounded-2xl shadow-[0_0_15px_rgba(239,68,68,0.1)]">
          <p className="text-red-400 mb-2">مباعة</p>
          <p className="text-4xl font-black text-white">{sold}</p>
        </div>
      </div>
    </div>
  );
}
