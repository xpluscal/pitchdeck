'use client';
import { useEffect, useState } from 'react';
import { Monitor, Smartphone, BarChart3, FileText, Shield, Zap } from 'lucide-react';

export default function ProductSlide() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="h-full flex flex-col justify-center px-16">
      <h2 className={`text-5xl font-bold text-[#1F2937] mb-12 text-center transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        Product Demo
      </h2>

      <div className="grid grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Dashboard Preview */}
        <div className={`transition-all duration-700 delay-200 transform ${
          isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
        }`}>
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-[#1F2937] p-4 flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="ml-4 text-white text-sm">app.ecotrack.com</span>
            </div>
            <div className="p-6 bg-gradient-to-br from-[#F9FAFB] to-white">
              <div className="mb-4">
                <div className="h-8 bg-[#10B981] bg-opacity-20 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white p-4 rounded-lg shadow">
                  <BarChart3 className="w-8 h-8 text-[#10B981] mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                  <FileText className="w-8 h-8 text-[#1E40AF] mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                </div>
              </div>
              <div className="h-32 bg-gradient-to-r from-[#10B981] to-[#1E40AF] rounded-lg opacity-20" />
            </div>
          </div>
        </div>

        {/* Features */}
        <div className={`space-y-6 transition-all duration-700 delay-400 transform ${
          isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
        }`}>
          <h3 className="text-3xl font-semibold text-[#1F2937]">Key Features</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-[#10B981] bg-opacity-10 rounded-lg">
                <Zap className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <h4 className="font-medium text-[#1F2937] mb-1">Real-time Dashboard</h4>
                <p className="text-sm text-[#6B7280]">Live emissions tracking across all scopes</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-[#10B981] bg-opacity-10 rounded-lg">
                <Shield className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <h4 className="font-medium text-[#1F2937] mb-1">Automated Data Collection</h4>
                <p className="text-sm text-[#6B7280]">Connect utilities, fleet, and operations data</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-[#10B981] bg-opacity-10 rounded-lg">
                <BarChart3 className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <h4 className="font-medium text-[#1F2937] mb-1">AI-Powered Insights</h4>
                <p className="text-sm text-[#6B7280]">Get recommendations for emission reduction</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-[#10B981] bg-opacity-10 rounded-lg">
                <FileText className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <h4 className="font-medium text-[#1F2937] mb-1">Compliance Reports</h4>
                <p className="text-sm text-[#6B7280]">Generate GRI, CDP, and TCFD reports instantly</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <div className="inline-flex items-center gap-2 text-sm text-[#10B981] font-medium">
              <Monitor className="w-4 h-4" />
              Web Platform
              <span className="text-[#9CA3AF] mx-2">•</span>
              <Smartphone className="w-4 h-4" />
              Mobile App (Coming Soon)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}