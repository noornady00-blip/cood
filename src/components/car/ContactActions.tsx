"use client";

interface ContactActionsProps {
  carTitle: string;
  year: number;
  price: number;
  phoneNumber?: string;
}

export default function ContactActions({ carTitle, year, price, phoneNumber = '201000000000' }: ContactActionsProps) {
  const formattedPrice = new Intl.NumberFormat('ar-EG').format(price);
  const whatsappMessage = encodeURIComponent(`السلام عليكم، أود الاستفسار عن سيارة ${carTitle} - موديل ${year} المعروضة بسعر ${formattedPrice} ج.م على موقع Car Zone.`);

  return (
    <div className="flex flex-col sm:flex-row gap-4 mt-8">
      {/* WhatsApp CTA */}
      <a 
        href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold py-4 px-6 rounded-xl transition-transform hover:scale-105 shadow-[0_5px_20px_rgba(37,211,102,0.3)]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
        </svg>
        <span>تواصل عبر الواتساب</span>
      </a>

      {/* Phone Call CTA */}
      <a 
        href={`tel:${phoneNumber}`} 
        className="flex-1 flex items-center justify-center gap-3 bg-transparent border-2 border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-[#D4AF37] font-bold py-4 px-6 rounded-xl transition-all"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        <span>اتصال هاتفي</span>
      </a>
    </div>
  );
}
