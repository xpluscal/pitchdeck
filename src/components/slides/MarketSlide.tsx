'use client';
import { useEffect, useState } from 'react';
import { Building2, Users, TrendingUp, Globe } from 'lucide-react';

export default function MarketSlide() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="h-full flex flex-col justify-center px-16">
      <h2 className={`text-5xl font-bold text-[#1F2937] mb-16 text-center transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        Market Opportunity
      </h2>

      <div className="grid grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
        <div className={`text-center transition-all duration-700 delay-200 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-6xl font-bold text-[#10B981] mb-2">$15B</div>
          <p className="text-xl text-[#6B7280]">Carbon Management Software Market</p>
          <p className="text-sm text-[#9CA3AF] mt-1">Growing 35% annually</p>
        </div>

        <div className={`text-center transition-all duration-700 delay-400 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-6xl font-bold text-[#1E40AF] mb-2">2M+</div>
          <p className="text-xl text-[#6B7280]">Mid-size Companies Globally</p>
          <p className="text-sm text-[#9CA3AF] mt-1">Our target market</p>
        </div>

        <div className={`text-center transition-all duration-700 delay-600 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-6xl font-bold text-[#F59E0B] mb-2">89%</div>
          <p className="text-xl text-[#6B7280]">Have Sustainability Goals</p>
          <p className="text-sm text-[#9CA3AF] mt-1">But lack proper tools</p>
        </div>
      </div>

      <div className={`bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto transition-all duration-700 delay-800 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <h3 className="text-2xl font-semibold text-[#1F2937] mb-6">Target Segments</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-start gap-4">
            <Building2 className="w-6 h-6 text-[#10B981] flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-medium text-[#1F2937]">Mid-size Companies (50-500 employees)</h4>
              <p className="text-sm text-[#6B7280]">Need affordable, easy-to-use solutions</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Users className="w-6 h-6 text-[#10B981] flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-medium text-[#1F2937]">Sustainability-Conscious Businesses</h4>
              <p className="text-sm text-[#6B7280]">Want to attract eco-conscious customers</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <TrendingUp className="w-6 h-6 text-[#10B981] flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-medium text-[#1F2937]">Growth-Stage Companies</h4>
              <p className="text-sm text-[#6B7280]">Building sustainable practices early</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Globe className="w-6 h-6 text-[#10B981] flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-medium text-[#1F2937]">Regulated Industries</h4>
              <p className="text-sm text-[#6B7280]">Facing compliance requirements</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}