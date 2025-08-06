'use client';
import { useEffect, useState } from 'react';

const plans = [
  {
    name: "Starter",
    price: "$199",
    description: "For small teams getting started",
    features: ["Up to 5 users", "Basic emissions tracking", "Monthly reports"],
    color: "bg-gray-50",
    borderColor: "border-gray-200"
  },
  {
    name: "Professional",
    price: "$499",
    description: "For growing companies",
    features: ["Up to 25 users", "Advanced analytics", "API access", "Priority support"],
    color: "bg-[#10B981] bg-opacity-5",
    borderColor: "border-[#10B981]",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations",
    features: ["Unlimited users", "Custom integrations", "Dedicated CSM", "SLA guarantee"],
    color: "bg-[#1E40AF] bg-opacity-5",
    borderColor: "border-[#1E40AF]"
  }
];

export default function BusinessModelSlide() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="h-full flex flex-col justify-center px-16">
      <h2 className={`text-5xl font-bold text-[#1F2937] mb-4 text-center transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        Business Model
      </h2>

      <p className={`text-xl text-[#6B7280] text-center mb-12 transition-all duration-700 delay-200 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        SaaS subscription with clear path to profitability
      </p>

      {/* Pricing Plans */}
      <div className="grid grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`${plan.color} border-2 ${plan.borderColor} rounded-2xl p-6 transition-all duration-700 transform hover:scale-105 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            } ${plan.popular ? 'shadow-xl' : 'shadow-lg'}`}
            style={{ transitionDelay: `${index * 150 + 300}ms` }}
          >
            {plan.popular && (
              <div className="bg-[#10B981] text-white text-xs font-medium px-3 py-1 rounded-full inline-block mb-4">
                MOST POPULAR
              </div>
            )}
            <h3 className="text-2xl font-bold text-[#1F2937] mb-1">{plan.name}</h3>
            <div className="text-3xl font-bold text-[#1F2937] mb-2">
              {plan.price}
              {plan.price !== "Custom" && <span className="text-lg font-normal text-[#6B7280]">/mo</span>}
            </div>
            <p className="text-sm text-[#6B7280] mb-4">{plan.description}</p>
            <ul className="space-y-2">
              {plan.features.map((feature, i) => (
                <li key={i} className="text-sm text-[#6B7280] flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-[#10B981] rounded-full" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Key Metrics */}
      <div className={`grid grid-cols-4 gap-4 max-w-5xl mx-auto transition-all duration-700 delay-900 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <div className="text-center">
          <div className="text-2xl font-bold text-[#10B981]">$72K</div>
          <p className="text-sm text-[#6B7280]">Current MRR</p>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-[#1E40AF]">$2.1K</div>
          <p className="text-sm text-[#6B7280]">Average ACV</p>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-[#F59E0B]">18 mo</div>
          <p className="text-sm text-[#6B7280]">Payback Period</p>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-[#10B981]">3.2x</div>
          <p className="text-sm text-[#6B7280]">LTV:CAC Ratio</p>
        </div>
      </div>
    </div>
  );
}