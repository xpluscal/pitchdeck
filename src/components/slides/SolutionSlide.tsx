'use client';
import { useEffect, useState } from 'react';
import { Zap, BarChart3, Target, Download } from 'lucide-react';

const solutions = [
  {
    icon: Zap,
    title: "Easy Setup",
    description: "Connect your data sources in minutes, not months",
    color: "bg-green-50",
    iconColor: "text-green-600"
  },
  {
    icon: BarChart3,
    title: "Automatic Tracking",
    description: "We calculate emissions from your existing data",
    color: "bg-blue-50",
    iconColor: "text-blue-600"
  },
  {
    icon: Target,
    title: "Clear Insights",
    description: "See where you can make the biggest impact",
    color: "bg-purple-50",
    iconColor: "text-purple-600"
  },
  {
    icon: Download,
    title: "One-Click Reports",
    description: "Generate compliance reports instantly",
    color: "bg-amber-50",
    iconColor: "text-amber-600"
  }
];

export default function SolutionSlide() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="h-full flex flex-col justify-center px-16">
      <h2 className={`text-5xl font-bold text-[#1F2937] mb-4 text-center transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        Our Solution
      </h2>

      <p className={`text-2xl text-[#6B7280] text-center mb-16 transition-all duration-700 delay-200 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        Making carbon tracking as simple as possible
      </p>

      <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto">
        {solutions.map((solution, index) => {
          const Icon = solution.icon;
          return (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 ${solution.color} rounded-xl`}>
                  <Icon className={`w-8 h-8 ${solution.iconColor}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#1F2937] mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-[#6B7280] leading-relaxed">
                    {solution.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={`text-center mt-16 transition-all duration-700 delay-1000 transform ${
        isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        <div className="inline-flex items-center gap-2 bg-[#10B981] bg-opacity-10 text-[#10B981] px-6 py-3 rounded-full text-lg font-medium">
          <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
          Time from signup to first insight: &lt; 30 minutes
        </div>
      </div>
    </div>
  );
}