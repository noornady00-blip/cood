import Image from 'next/image';
import Link from 'next/link';

export interface CarProps {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  governorate: string;
  status: 'available' | 'reserved' | 'sold';
  imageUrl: string;
}

export default function CarCard({ car }: { car: CarProps }) {
  const isSold = car.status === 'sold';
  
  return (
    <div className="relative group bg-[#1A1A1A] rounded-xl overflow-hidden shadow-lg border border-white/5 hover:border-[#D4AF37]/50 transition-all duration-300">
      {/* Sold Overlay */}
      {isSold && (
        <div className="absolute inset-0 bg-black/60 z-10 flex items-center justify-center backdrop-blur-[2px]">
          <span className="text-white text-2xl font-bold px-6 py-2 border-2 border-white rounded-lg transform -rotate-12">
            تم البيع
          </span>
        </div>
      )}

      {/* Status Badge */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white shadow-md
          ${car.status === 'available' ? 'bg-green-600/90' : 
            car.status === 'reserved' ? 'bg-orange-500/90' : 'bg-gray-700/90'}`}>
          {car.status === 'available' ? 'متاحة' : 
           car.status === 'reserved' ? 'محجوزة' : 'مباعة'}
        </span>
      </div>

      {/* Image Container */}
      <div className="relative h-64 w-full bg-black">
        <Image 
          src={car.imageUrl} 
          alt={car.title} 
          fill
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${isSold ? 'grayscale opacity-70' : ''}`}
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{car.title}</h3>
            <p className="text-sm text-gray-400">{car.brand} {car.model} • {car.year}</p>
          </div>
        </div>

        <div className="mt-4 mb-4">
          <p className="text-2xl font-bold text-[#D4AF37]">
            {new Intl.NumberFormat('ar-EG').format(car.price)} <span className="text-sm text-gray-400">ج.م</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 mb-6 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>{car.mileage.toLocaleString()} كم</span>
          </div>
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{car.governorate}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 relative z-20">
          <Link href={`/cars/${car.id}`} className={`flex-1 text-center py-2.5 rounded-lg border border-[#D4AF37] text-[#D4AF37] font-medium transition-colors hover:bg-[#D4AF37] hover:text-black ${isSold ? 'pointer-events-none opacity-50' : ''}`}>
            التفاصيل
          </Link>
          <a href={`https://wa.me/201000000000?text=استفسار بخصوص السيارة: ${car.title}`} target="_blank" rel="noopener noreferrer" 
             className={`flex-none w-12 flex items-center justify-center rounded-lg bg-green-600 hover:bg-green-500 text-white transition-colors ${isSold ? 'pointer-events-none opacity-50' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
