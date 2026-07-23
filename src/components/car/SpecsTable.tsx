import { CarProps } from "@/lib/mockData";

export default function SpecsTable({ specs, mileage, year }: { specs: CarProps['specs'], mileage: number, year: number }) {
  if (!specs) return null;

  const allSpecs = [
    { label: 'سنة الصنع', value: year },
    { label: 'الكيلومترات', value: `${mileage.toLocaleString()} كم` },
    { label: 'ناقل الحركة', value: specs.transmission },
    { label: 'المحرك', value: specs.engine },
    { label: 'اللون', value: specs.color },
    { label: 'نوع الهيكل', value: specs.bodyType },
    { label: 'نوع الوقود', value: specs.fuel },
  ];

  return (
    <div className="bg-[#1A1A1A] rounded-2xl border border-white/10 overflow-hidden mt-8">
      <div className="p-6 border-b border-white/10">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          المواصفات الأساسية
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-white/10">
        {allSpecs.map((spec, idx) => (
          spec.value && (
            <div key={idx} className="flex justify-between items-center p-4 hover:bg-white/5 transition-colors">
              <span className="text-gray-400 font-medium">{spec.label}</span>
              <span className="text-white font-bold">{spec.value}</span>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
