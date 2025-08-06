'use client';
import { useEffect, useState } from 'react';
import { AlertCircle, TrendingUp, Clock, FileText } from 'lucide-react';

const problems = [
  {
    icon: AlertCircle,
    title: "Don't know where to start",
    description: "Companies want to be sustainable but lack clear measurement starting points"
  },
  {
    icon: TrendingUp,
    title: "Complex & expensive tools",
    description: "Existing solutions require consultants and significant investment"
  },
  {
    icon: Clock,
    title: "Time-consuming reporting",
    description: "Manual data collection and report generation takes weeks"
  },
  {
    icon: FileText,
    title: "Hard to track progress",
    description: "No real-time visibility into emission reduction efforts"
  }
];

export default function ProblemSlide() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="h-full flex flex-col justify-center px-16">
      <h2 className={`text-5xl font-bold text-[#1F2937] mb-16 text-center transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        The Problem
      </h2>

      <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto">
        {problems.map((problem, index) => {
          const Icon = problem.icon;
          return (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-50 rounded-xl">
                  <Icon className="w-8 h-8 text-red-500" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#1F2937] mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-[#6B7280] leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={`text-center mt-16 transition-all duration-700 delay-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <p className="text-2xl text-[#6B7280] italic">
          "73% of companies want to reduce emissions but don't know how to measure them"
        </p>
        <p className="text-sm text-[#9CA3AF] mt-2">- McKinsey Sustainability Report 2024</p>
      </div>
    </div>
  );
}