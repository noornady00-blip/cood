import Header from '@/components/layout/Header';
import QuickSearch from '@/components/home/QuickSearch';

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] pb-20">
      <Header />
      <div className="pt-28 container mx-auto px-4">
        <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#C5A059] mb-8 text-center">
          البحث المتقدم
        </h1>
        <div className="max-w-4xl mx-auto">
          <QuickSearch />
        </div>
      </div>
    </main>
  );
}
