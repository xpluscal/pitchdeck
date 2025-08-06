'use client';
import { useEffect, useState } from 'react';
import { Rocket, Target, TrendingUp, Mail } from 'lucide-react';

export default function CallToActionSlide() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="h-full flex flex-col justify-center px-16 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#10B981] rounded-full blur-3xl animate-pulse" />
      </div>

      <h2 className={`text-5xl font-bold text-[#1F2937] mb-12 text-center transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        Join Us in Building the Future
      </h2>

      {/* Funding Ask */}
      <div className={`bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto mb-12 transition-all duration-700 delay-200 transform ${
        isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95'
      }`}>
        <h3 className="text-3xl font-bold text-[#1F2937] mb-6 text-center">
          Raising $5M Series A
        </h3>
        
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="text-center">
            <Rocket className="w-10 h-10 text-[#10B981] mx-auto mb-3" />
            <h4 className="font-semibold text-[#1F2937] mb-1">Product Development</h4>
            <p className="text-sm text-[#6B7280]">AI features & mobile app</p>
            <p className="text-lg font-bold text-[#10B981] mt-2">40%</p>
          </div>
          <div className="text-center">
            <Target className="w-10 h-10 text-[#1E40AF] mx-auto mb-3" />
            <h4 className="font-semibold text-[#1F2937] mb-1">Sales & Marketing</h4>
            <p className="text-sm text-[#6B7280]">Scale go-to-market</p>
            <p className="text-lg font-bold text-[#1E40AF] mt-2">35%</p>
          </div>
          <div className="text-center">
            <TrendingUp className="w-10 h-10 text-[#F59E0B] mx-auto mb-3" />
            <h4 className="font-semibold text-[#1F2937] mb-1">Team Growth</h4>
            <p className="text-sm text-[#6B7280]">Key hires across teams</p>
            <p className="text-lg font-bold text-[#F59E0B] mt-2">25%</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white rounded-xl p-6 text-center">
          <p className="text-xl font-medium mb-2">Target: 1M businesses tracking emissions by 2027</p>
          <p className="text-sm opacity-90">Help us make sustainability accessible to every business</p>
        </div>
      </div>

      {/* Contact */}
      <div className={`text-center transition-all duration-700 delay-500 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <p className="text-xl text-[#6B7280] mb-4">Let's build a sustainable future together</p>
        <div className="flex items-center justify-center gap-2 text-[#10B981] font-medium">
          <Mail className="w-5 h-5" />
          <a href="mailto:investors@ecotrack.com" className="hover:underline">
            investors@ecotrack.com
          </a>
        </div>
      </div>

      {/* Bottom Message */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-700 delay-700 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}>
        <p className="text-sm text-[#9CA3AF] italic">
          Thank you for your time and consideration
        </p>
      </div>
    </div>
  );
}