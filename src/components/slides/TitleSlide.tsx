'use client';
import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';

export default function TitleSlide() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#10B981] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1E40AF] rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Logo */}
      <div className={`mb-8 transition-all duration-1000 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        <div className="flex items-center justify-center gap-3 mb-4">
          <Leaf className="w-16 h-16 text-[#10B981]" strokeWidth={2.5} />
          <h1 className="text-6xl font-bold text-[#1F2937]">EcoTrack</h1>
        </div>
      </div>

      {/* Tagline */}
      <h2 className={`text-3xl text-[#6B7280] mb-12 max-w-2xl transition-all duration-1000 delay-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        Google Analytics for Carbon Emissions
      </h2>

      {/* Mission Statement */}
      <p className={`text-xl text-[#6B7280] max-w-3xl leading-relaxed transition-all duration-1000 delay-500 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        Making sustainability tracking simple, accurate, and actionable for businesses worldwide
      </p>

      {/* Bottom Badge */}
      <div className={`absolute bottom-12 transition-all duration-1000 delay-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <div className="bg-[#10B981] bg-opacity-10 text-[#10B981] px-6 py-3 rounded-full text-sm font-medium">
          Saving the planet, one business at a time
        </div>
      </div>
    </div>
  );
}