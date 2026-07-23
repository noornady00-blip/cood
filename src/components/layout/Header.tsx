import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#C5A059]">
            Car Zone
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-white hover:text-[#D4AF37] transition-colors font-medium">الرئيسية</Link>
          <Link href="/latest" className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium">أحدث السيارات</Link>
          <Link href="/brands" className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium">الماركات</Link>
          <Link href="/contact" className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium">اتصل بنا</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="md:hidden text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Link href="/search" className="hidden md:flex items-center justify-center px-6 py-2 rounded-lg bg-[#D4AF37] text-black font-bold hover:bg-[#C5A059] transition-colors shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            البحث المتقدم
          </Link>
        </div>
      </div>
    </header>
  );
}
