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
  images?: string[];
  description?: string;
  specs?: {
    transmission?: string;
    engine?: string;
    color?: string;
    bodyType?: string;
    fuel?: string;
  };
}

export const MOCK_CARS: CarProps[] = [
  {
    id: '1',
    title: 'تويوتا لاند كروزر 2024',
    brand: 'تويوتا',
    model: 'لاند كروزر',
    year: 2024,
    price: 4500000,
    mileage: 0,
    governorate: 'المنيا',
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503376710915-534125b29b4e?q=80&w=2070&auto=format&fit=crop',
    ],
    description: 'سيارة تويوتا لاند كروزر الفخمة موديل 2024، زيرو لم تستخدم. تأتي بكامل الكماليات والمواصفات الخليجية. السيارة متوفرة للمعينة في المعرض.',
    specs: {
      transmission: 'أوتوماتيك',
      engine: '3500 سي سي - توين تيربو',
      color: 'أبيض لؤلؤي',
      bodyType: 'دفع رباعي (SUV)',
      fuel: 'بنزين'
    }
  },
  {
    id: '2',
    title: 'مرسيدس سي كلاس',
    brand: 'مرسيدس',
    model: 'C-Class',
    year: 2023,
    price: 3200000,
    mileage: 15000,
    governorate: 'أسيوط',
    status: 'reserved',
    imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=2115&auto=format&fit=crop'
    ],
    description: 'مرسيدس سي كلاس بحالة الزيرو، صيانة توكيل منتظمة. السيارة فابريكا بالكامل ولا تحتاج لأي مصاريف.',
    specs: {
      transmission: 'أوتوماتيك',
      engine: '1500 سي سي - تيربو',
      color: 'أسود',
      bodyType: 'سيدان',
      fuel: 'بنزين'
    }
  },
  {
    id: '3',
    title: 'هيونداي توسان',
    brand: 'هيونداي',
    model: 'توسان',
    year: 2022,
    price: 1800000,
    mileage: 45000,
    governorate: 'بني سويف',
    status: 'sold',
    imageUrl: 'https://images.unsplash.com/photo-1633502570087-0b15e44926f2?q=80&w=2070&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1633502570087-0b15e44926f2?q=80&w=2070&auto=format&fit=crop'
    ],
    description: 'توسان الفئة الأعلى تجهيزاً، بحالة ممتازة جداً.',
    specs: {
      transmission: 'أوتوماتيك',
      engine: '1600 سي سي - تيربو',
      color: 'فضي',
      bodyType: 'SUV',
      fuel: 'بنزين'
    }
  }
];
