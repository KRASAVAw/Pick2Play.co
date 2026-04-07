import React from 'react';
import { Plus } from 'lucide-react';
import logoImage from '../../assets/256978378c697da32d1581e5be108d53337e5da1.png';

export function HowItWorksSection() {
  return (
    <section className="relative w-full bg-[#0A0A0A] py-32 flex flex-col items-center justify-center overflow-hidden z-10 border-t border-[#2D2D2D]">
      
      {/* Background radial gradient matching the website's atmospheric dark style */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#1A1A1A] via-[#0A0A0A] to-[#0A0A0A] opacity-50" />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-8 flex flex-col items-center text-center">
        
        {/* Top Logo */}
        <div className="mb-8">
          <img 
            src={logoImage} 
            alt="Pick2Play" 
            className="w-14 h-14 md:w-16 md:h-16 object-contain rounded-2xl drop-shadow-[0_0_15px_rgba(140,198,63,0.15)]" 
          />
        </div>

        {/* Headline */}
        <h2 className="text-[40px] md:text-[56px] lg:text-[64px] leading-[1.1] tracking-tighter font-normal text-[#FFFFFF] mb-5 uppercase">
          How It Works
        </h2>

        {/* Subtitle */}
        <p className="text-[13px] md:text-[15px] text-[#8B8B8B] tracking-[0.2em] uppercase font-medium mb-16">
          3 simple steps to your perfect match
        </p>

        {/* Horizontal Pills Row (Mimicking the screenshot layout) */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 md:gap-5 w-full max-w-[1100px]">
          
          {/* Step 1 */}
          <div className="flex items-center justify-between w-full lg:w-[320px] bg-[#1A1A1A]/40 backdrop-blur-md border border-[#2D2D2D] rounded-full p-2 pl-6 group hover:border-[#8CC63F] hover:bg-[#1A1A1A]/80 transition-all duration-300 cursor-default">
            <div className="flex flex-col items-start py-2 text-left mr-4">
              <span className="text-[15px] md:text-[16px] font-medium text-[#FFFFFF] tracking-tight">
                1. Pick your sport
              </span>
              <span className="text-[12px] md:text-[13px] font-light text-[#8B8B8B] mt-0.5 line-clamp-1">
                Pickleball, Padel & more
              </span>
            </div>
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#2D2D2D]/80 flex items-center justify-center text-[#B0B0B0] group-hover:bg-[#8CC63F] group-hover:text-[#1A1A1A] transition-colors duration-300 shrink-0">
              <Plus className="w-5 h-5 stroke-[2]" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-center justify-between w-full lg:w-[320px] bg-[#1A1A1A]/40 backdrop-blur-md border border-[#2D2D2D] rounded-full p-2 pl-6 group hover:border-[#8CC63F] hover:bg-[#1A1A1A]/80 transition-all duration-300 cursor-default">
            <div className="flex flex-col items-start py-2 text-left mr-4">
              <span className="text-[15px] md:text-[16px] font-medium text-[#FFFFFF] tracking-tight">
                2. Find a match
              </span>
              <span className="text-[12px] md:text-[13px] font-light text-[#8B8B8B] mt-0.5 line-clamp-1">
                By level, date, distance
              </span>
            </div>
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#2D2D2D]/80 flex items-center justify-center text-[#B0B0B0] group-hover:bg-[#8CC63F] group-hover:text-[#1A1A1A] transition-colors duration-300 shrink-0">
              <Plus className="w-5 h-5 stroke-[2]" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-center justify-between w-full lg:w-[320px] bg-[#1A1A1A]/40 backdrop-blur-md border border-[#2D2D2D] rounded-full p-2 pl-6 group hover:border-[#8CC63F] hover:bg-[#1A1A1A]/80 transition-all duration-300 cursor-default">
            <div className="flex flex-col items-start py-2 text-left mr-4">
              <span className="text-[15px] md:text-[16px] font-medium text-[#FFFFFF] tracking-tight">
                3. Play & compete
              </span>
              <span className="text-[12px] md:text-[13px] font-light text-[#8B8B8B] mt-0.5 line-clamp-1">
                Play, earn ratings & badges
              </span>
            </div>
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#2D2D2D]/80 flex items-center justify-center text-[#B0B0B0] group-hover:bg-[#8CC63F] group-hover:text-[#1A1A1A] transition-colors duration-300 shrink-0">
              <Plus className="w-5 h-5 stroke-[2]" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
