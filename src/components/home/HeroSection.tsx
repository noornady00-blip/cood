export default function HeroSection() {
  return (
    <div className="relative pt-20 bg-[#0D0D0D]">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/90 via-[#0D0D0D]/70 to-[#0D0D0D] z-10" />
        {/* We can use a real image later, for now a placeholder gradient representing a car */}
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-40" />
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-32 pb-48 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          اكتشف فخامة القيادة مع <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#C5A059]">Car Zone</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
          الموقع الرائد لشراء وصيانة وتصفح أحدث السيارات في محافظة المنيا والمحافظات المجاورة. تجربة تسوق استثنائية تناسب تطلعاتك.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-8 py-4 rounded-full bg-[#D4AF37] text-black font-bold text-lg hover:bg-[#C5A059] transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.4)] w-full sm:w-auto">
            تصفح السيارات
          </button>
          <button className="px-8 py-4 rounded-full bg-transparent border-2 border-white/20 text-white font-bold text-lg hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all w-full sm:w-auto">
            احجز سيارتك
          </button>
        </div>
      </div>
    </div>
  );
}
