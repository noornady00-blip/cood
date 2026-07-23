import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Header from '@/components/layout/Header';
import ImageGallery from '@/components/car/ImageGallery';
import ContactActions from '@/components/car/ContactActions';
import SpecsTable from '@/components/car/SpecsTable';
import CarCard from '@/components/ui/CarCard';
import { MOCK_CARS } from '@/lib/mockData';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const car = MOCK_CARS.find(c => c.id === id);
  if (!car) return { title: 'سيارة غير موجودة | Car Zone' };

  return {
    title: `${car.title} | Car Zone`,
    description: `سيارة ${car.brand} ${car.model} موديل ${car.year} للبيع في ${car.governorate}. السعر: ${new Intl.NumberFormat('ar-EG').format(car.price)} ج.م.`,
    openGraph: {
      title: `${car.title} للبيع بسعر مميز`,
      description: `حالة السيارة: ${car.status === 'available' ? 'متاحة' : 'غير متاحة'} | المسافة: ${car.mileage} كم. اضغط للتفاصيل.`,
      images: [
        {
          url: car.imageUrl,
          width: 1200,
          height: 630,
          alt: car.title,
        }
      ],
      type: 'website',
    },
  };
}

export default async function CarDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = MOCK_CARS.find(c => c.id === id);

  if (!car) {
    notFound();
  }

  const similarCars = MOCK_CARS.filter(c => c.id !== id && (c.brand === car.brand || Math.abs(c.price - car.price) < 500000)).slice(0, 4);

  return (
    <main className="min-h-screen bg-[#0D0D0D] pb-20">
      <Header />
      
      <div className="pt-28 container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <a href="/" className="hover:text-[#D4AF37] transition-colors">الرئيسية</a>
          <span>/</span>
          <a href={`/brands/${car.brand}`} className="hover:text-[#D4AF37] transition-colors">{car.brand}</a>
          <span>/</span>
          <span className="text-white">{car.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Right Column: Gallery & Details */}
          <div className="lg:col-span-2 space-y-8">
            <ImageGallery images={car.images || [car.imageUrl]} title={car.title} />
            
            <div className="bg-[#1A1A1A] rounded-2xl p-6 md:p-8 border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-4">وصف السيارة</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {car.description || 'لا يوجد وصف متاح لهذه السيارة حالياً.'}
              </p>
            </div>
            
            <SpecsTable specs={car.specs} mileage={car.mileage} year={car.year} />
          </div>

          {/* Left Column: Price & Actions (Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-[#1A1A1A] rounded-2xl p-6 md:p-8 border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-3xl font-black text-white mb-2">{car.title}</h1>
                  <p className="text-gray-400 text-lg">{car.brand} {car.model}</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-bold text-white shadow-md
                  ${car.status === 'available' ? 'bg-green-600' : 
                    car.status === 'reserved' ? 'bg-orange-500' : 'bg-gray-700'}`}>
                  {car.status === 'available' ? 'متاحة للتسليم' : 
                   car.status === 'reserved' ? 'محجوزة' : 'تم البيع'}
                </span>
              </div>

              <div className="py-6 border-y border-white/10 mb-6">
                <span className="block text-gray-400 text-sm mb-1">السعر المطلوب</span>
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#C5A059]">
                  {new Intl.NumberFormat('ar-EG').format(car.price)} <span className="text-xl text-gray-400">ج.م</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-300 mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-lg">المعاينة: {car.governorate}</span>
              </div>

              <ContactActions 
                carTitle={car.title} 
                year={car.year} 
                price={car.price} 
              />
            </div>
          </div>
        </div>

        {/* Similar Cars Section */}
        {similarCars.length > 0 && (
          <div className="mt-24 pt-12 border-t border-white/10">
            <h2 className="text-3xl font-bold text-white mb-8">سيارات مشابهة قد تعجبك</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarCars.map(similarCar => (
                <CarCard key={similarCar.id} car={similarCar} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
