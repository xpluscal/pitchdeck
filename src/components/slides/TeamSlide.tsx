'use client';
import { useEffect, useState } from 'react';
import { Linkedin, Twitter } from 'lucide-react';

const team = [
  {
    name: "Alex Rivera",
    role: "CEO & Co-founder",
    bio: "Former VP Sustainability at Fortune 500",
    experience: "15+ years in climate tech",
    image: "AR"
  },
  {
    name: "Dr. Sam Chen",
    role: "CTO & Co-founder",
    bio: "PhD Environmental Science, MIT",
    experience: "Built data platforms at Google",
    image: "SC"
  },
  {
    name: "Maya Patel",
    role: "Head of Product",
    bio: "Previously Product Lead at Stripe Climate",
    experience: "10+ years in B2B SaaS",
    image: "MP"
  },
  {
    name: "Jordan Kim",
    role: "Head of Sales",
    bio: "Scaled revenue 0-$50M at GreenTech",
    experience: "Track record in enterprise sales",
    image: "JK"
  }
];

const advisors = [
  "Former Chief Sustainability Officer, Microsoft",
  "Partner at Climate Capital VC",
  "CEO of Carbon Analytics Inc"
];

export default function TeamSlide() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="h-full flex flex-col justify-center px-16">
      <h2 className={`text-5xl font-bold text-[#1F2937] mb-12 text-center transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}>
        Our Team
      </h2>

      {/* Team Members */}
      <div className="grid grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
        {team.map((member, index) => (
          <div
            key={index}
            className={`text-center transition-all duration-700 transform hover:scale-105 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ transitionDelay: `${index * 150 + 200}ms` }}
          >
            <div className="w-32 h-32 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {member.image}
            </div>
            <h3 className="text-lg font-semibold text-[#1F2937]">{member.name}</h3>
            <p className="text-sm text-[#10B981] font-medium mb-2">{member.role}</p>
            <p className="text-sm text-[#6B7280] mb-1">{member.bio}</p>
            <p className="text-xs text-[#9CA3AF]">{member.experience}</p>
            <div className="flex justify-center gap-3 mt-3">
              <Linkedin className="w-4 h-4 text-[#6B7280] hover:text-[#10B981] cursor-pointer transition-colors" />
              <Twitter className="w-4 h-4 text-[#6B7280] hover:text-[#10B981] cursor-pointer transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {/* Advisors */}
      <div className={`bg-white rounded-2xl p-6 max-w-4xl mx-auto shadow-lg transition-all duration-700 delay-1000 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <h3 className="text-xl font-semibold text-[#1F2937] mb-4">Advisory Board</h3>
        <div className="grid grid-cols-3 gap-4">
          {advisors.map((advisor, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                <div className="w-12 h-12 bg-gradient-to-br from-[#6B7280] to-[#4B5563] rounded-full" />
              </div>
              <p className="text-sm text-[#6B7280]">{advisor}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Stats */}
      <div className={`flex justify-center gap-8 mt-8 transition-all duration-700 delay-1200 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <div className="text-center">
          <div className="text-2xl font-bold text-[#10B981]">85+</div>
          <p className="text-sm text-[#6B7280]">Years Combined Experience</p>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-[#1E40AF]">3</div>
          <p className="text-sm text-[#6B7280]">Successful Exits</p>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-[#F59E0B]">$150M+</div>
          <p className="text-sm text-[#6B7280]">Revenue Generated</p>
        </div>
      </div>
    </div>
  );
}