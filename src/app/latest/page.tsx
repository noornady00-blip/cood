import Header from '@/components/layout/Header';
import CarCard from '@/components/ui/CarCard';
import { MOCK_CARS } from '@/lib/mockData';

export default function LatestCarsPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] pb-20">
      <Header />
      <div className="pt-28 container mx-auto px-4">
        <h1 className="text-3xl font-black text-white mb-8">أحدث السيارات المضافة</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_CARS.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </main>
  );
}
