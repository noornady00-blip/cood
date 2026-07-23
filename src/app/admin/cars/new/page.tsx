"use client";

import { useState } from "react";

export default function NewCarPage() {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Logic to compress and convert to WebP would go here (e.g. using browser-image-compression)
      const droppedFiles = Array.from(e.dataTransfer.files);
      setFiles((prev) => [...prev, ...droppedFiles]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">إضافة سيارة جديدة</h1>
      </div>

      <form className="space-y-8">
        {/* Basic Info */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
          <h2 className="text-xl font-bold text-[#D4AF37] border-b border-white/10 pb-4">المعلومات الأساسية</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm text-gray-400">اسم السيارة</label>
              <input type="text" className="w-full bg-[#0D0D0D] border border-white/20 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37]" placeholder="مثال: تويوتا لاند كروزر" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-gray-400">السعر (ج.م)</label>
              <input type="number" className="w-full bg-[#0D0D0D] border border-white/20 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37]" placeholder="مثال: 1500000" />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-400">الماركة</label>
              <select className="w-full bg-[#0D0D0D] border border-white/20 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37]">
                <option>تويوتا</option>
                <option>مرسيدس</option>
                <option>هيونداي</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-400">سنة الصنع</label>
              <input type="number" className="w-full bg-[#0D0D0D] border border-white/20 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37]" placeholder="2024" />
            </div>
          </div>
        </div>

        {/* Media Upload */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
          <h2 className="text-xl font-bold text-[#D4AF37] border-b border-white/10 pb-4">صور السيارة (سيتم ضغطها لـ WebP تلقائياً)</h2>
          
          <div 
            className={`border-2 border-dashed rounded-2xl p-12 text-center transition-colors ${dragActive ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-white/20 hover:border-white/40'}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-lg text-white mb-2">اسحب وأفلت الصور هنا</p>
            <p className="text-sm text-gray-400 mb-6">أو اضغط لاختيار الملفات (حتى 20 صورة)</p>
            <button type="button" className="bg-white/10 text-white px-6 py-2 rounded-lg hover:bg-white/20 transition-colors">
              تصفح الملفات
            </button>
          </div>

          {files.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
              {files.map((file, idx) => (
                <div key={idx} className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black">
                  <img src={URL.createObjectURL(file)} className="object-cover w-full h-full opacity-80" />
                  <div className="absolute top-1 right-1 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded shadow">WebP</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-4">
          <button type="button" className="px-8 py-3 rounded-lg border border-white/20 text-white font-bold hover:bg-white/5 transition-colors">
            إلغاء
          </button>
          <button type="button" className="bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black px-10 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            نشر السيارة
          </button>
        </div>
      </form>
    </div>
  );
}
