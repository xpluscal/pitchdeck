'use client';
import { useEffect, useState } from 'react';
import { TrendingUp, Users, Building2, Award } from 'lucide-react';

export default function TractionSlide() {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    companies: 0,
    emissions: 0,
    timeSaved: 0,
    retention: 0
  });

  useEffect(() => {
    setIsVisible(true);
    
    // Animate counters
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setCounters({
        companies: Math.floor(127 * progress),
        emissions: Math.floor(45000 * progress),
        timeSaved: Math.floor(85 * progress),
        retention: Math.floor(94 * progress)
      });
      
      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full flex flex-col justify-center px-16">
      <h2 className={`text-5xl font-bold text-[#1F2937] mb-16 text-center transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        Traction & Growth
      </h2>

      <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
        <div className={`bg-white rounded-2xl p-8 shadow-lg text-center transition-all duration-700 delay-200 transform hover:scale-105 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <Building2 className="w-12 h-12 text-[#10B981] mx-auto mb-4" />
          <div className="text-5xl font-bold text-[#1F2937] mb-2">{counters.companies}</div>
          <p className="text-lg text-[#6B7280]">Active Companies</p>
          <p className="text-sm text-[#9CA3AF] mt-1">+23% MoM growth</p>
        </div>

        <div className={`bg-white rounded-2xl p-8 shadow-lg text-center transition-all duration-700 delay-400 transform hover:scale-105 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <TrendingUp className="w-12 h-12 text-[#1E40AF] mx-auto mb-4" />
          <div className="text-5xl font-bold text-[#1F2937] mb-2">{counters.emissions.toLocaleString()}</div>
          <p className="text-lg text-[#6B7280]">Tons CO₂ Tracked</p>
          <p className="text-sm text-[#9CA3AF] mt-1">Across all customers</p>
        </div>

        <div className={`bg-white rounded-2xl p-8 shadow-lg text-center transition-all duration-700 delay-600 transform hover:scale-105 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <Users className="w-12 h-12 text-[#F59E0B] mx-auto mb-4" />
          <div className="text-5xl font-bold text-[#1F2937] mb-2">{counters.timeSaved}%</div>
          <p className="text-lg text-[#6B7280]">Time Saved</p>
          <p className="text-sm text-[#9CA3AF] mt-1">On sustainability reporting</p>
        </div>

        <div className={`bg-white rounded-2xl p-8 shadow-lg text-center transition-all duration-700 delay-800 transform hover:scale-105 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <Award className="w-12 h-12 text-[#10B981] mx-auto mb-4" />
          <div className="text-5xl font-bold text-[#1F2937] mb-2">{counters.retention}%</div>
          <p className="text-lg text-[#6B7280]">Customer Retention</p>
          <p className="text-sm text-[#9CA3AF] mt-1">6-month retention rate</p>
        </div>
      </div>

      <div className={`max-w-4xl mx-auto transition-all duration-700 delay-1000 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <div className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white rounded-2xl p-6 text-center">
          <p className="text-xl font-medium">
            "EcoTrack reduced our carbon reporting time from 2 weeks to 2 hours"
          </p>
          <p className="text-sm mt-2 opacity-90">- Sarah Chen, Sustainability Manager at TechCorp</p>
        </div>
      </div>
    </div>
  );
}