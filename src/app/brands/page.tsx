import Header from '@/components/layout/Header';

export default function BrandsPage() {
  const brands = [
    { name: 'تويوتا', count: 12 },
    { name: 'مرسيدس', count: 8 },
    { name: 'هيونداي', count: 15 },
    { name: 'بي ام دبليو', count: 5 },
    { name: 'كيا', count: 9 },
    { name: 'نيسان', count: 11 },
  ];

  return (
    <main className="min-h-screen bg-[#0D0D0D] pb-20">
      <Header />
      <div className="pt-28 container mx-auto px-4">
        <h1 className="text-3xl font-black text-white mb-8">الماركات المتوفرة</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {brands.map((brand, idx) => (
            <div key={idx} className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 text-center hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all cursor-pointer">
              <h3 className="text-xl font-bold text-white mb-2">{brand.name}</h3>
              <p className="text-[#D4AF37]">{brand.count} سيارة</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
