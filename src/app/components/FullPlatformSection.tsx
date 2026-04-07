import React from 'react';
import { ChevronRight } from 'lucide-react';
import platformImage from '../../assets/327da1cae5256ec6b2e8deeaded4b1c9718dec5d.png';

export function FullPlatformSection() {
  const steps = ['Home', 'Explore', 'Events', 'Leagues', 'Profile'];

  return (
    <section className="relative w-full bg-[#0A0A0A] pt-24 md:pt-32 flex flex-col items-center justify-start overflow-hidden border-t border-[#2D2D2D]">
      
      {/* Content positioned High - No overlap with image */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-6 md:px-8 flex flex-col items-center text-center mb-0 md:mb-2">
        
        {/* Headline */}
        <h2 className="text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] tracking-tighter font-normal text-[#FFFFFF] mb-6 uppercase">
          Full Platform
        </h2>

        {/* Subtitle */}
        <p className="text-[14px] md:text-[16px] text-[#8CC63F] tracking-[0.2em] uppercase font-bold mb-10">
          Everything in your sport. One place.
        </p>

        {/* Flow Navigation / Features List */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 w-full max-w-[1100px]">
          {steps.map((step, i) => (
            <React.Fragment key={step}>
              <div className="flex items-center bg-[#1A1A1A] border border-[#2D2D2D] hover:border-[#8CC63F] transition-colors rounded-full px-6 py-3 md:px-8 md:py-4 shadow-lg cursor-default group">
                <span className="text-[16px] md:text-[20px] font-medium text-[#FFFFFF] tracking-tight group-hover:text-[#8CC63F] transition-colors">
                  {step}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:flex text-[#8CC63F] flex-shrink-0">
                  <ChevronRight className="w-5 h-5 md:w-7 md:h-7 stroke-[3]" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

      </div>

      {/* 100% Full-Width Picture allowing natural aspect ratio */}
      <div className="relative w-full -mt-8 md:-mt-16 lg:-mt-24 flex-shrink-0 bg-transparent pointer-events-none">
        {/* Minimal top gradient to smoothly fade the image into the dark background */}
        <div className="absolute inset-x-0 top-0 h-24 md:h-32 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent z-10" />
        
        <img 
          src={platformImage} 
          alt="Platform Phones Showcase" 
          className="w-full h-auto object-contain block relative z-0"
        />
      </div>

    </section>
  );
}
