import React from 'react';
import exampleImage from '../../assets/724e11e68390f3e4810f9db21122a4aa6de62642.png';

export function FinalCtaSection() {
  return (
    <section className="relative w-full bg-[#0A0A0A] border-t border-[#2D2D2D] py-16 lg:py-24 px-6 lg:px-12 xl:px-16 flex justify-center overflow-hidden">
      <div className="max-w-[1200px] w-full flex flex-col relative">
        
        {/* Desktop Layout */}
        <div className="hidden lg:flex w-full relative min-h-[460px]">
          
          {/* Left Column Content */}
          <div className="w-full max-w-[850px] flex flex-col justify-between relative z-20 pt-20 pb-4">
            <h2 className="text-white text-[56px] xl:text-[76px] font-semibold leading-[1.05] tracking-tight whitespace-nowrap drop-shadow-lg">
              Grab your racket<br />and play today
            </h2>
            
            <div className="flex flex-col gap-8 max-w-[380px] mt-12">
              <p className="text-[#B0B0B0] text-[16px] xl:text-[18px] leading-[1.6]">
                Join Pick2Play today to discover top-rated courts and meet local players.
              </p>
              
              {/* Bold Green Action Tile (No Arrows, Hover Animations, Top-Right Glow, Centered Text) */}
              <button className="group relative w-full bg-[#8CC63F] rounded-[24px] px-6 py-5 flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-white opacity-40 blur-2xl rounded-full pointer-events-none transition-opacity duration-300 group-hover:opacity-70"></div>
                <span className="relative z-10 text-[#0A0A0A] text-[16px] font-bold text-center w-full block m-0">
                  Reserve a local pickleball court
                </span>
              </button>
            </div>
          </div>

          {/* Right Column Image (Positioned Absolute & Stretched to create the L-wrap effect around the text) */}
          <div className="absolute -top-8 -bottom-8 left-[32%] right-[-10%] z-10 pointer-events-none">
            <img 
              src={exampleImage} 
              alt="Local pickleball game" 
              className="w-full h-full object-fill drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="flex lg:hidden flex-col gap-10 w-full overflow-hidden">
          <h2 className="text-white text-[40px] md:text-[48px] font-semibold leading-[1.05] tracking-tight">
            Grab your racket<br />and play today
          </h2>
          
          {/* Full bleed container breaking out of padding, image pushed left by 30% and scaled to touch right edge */}
          <div className="w-[calc(100%+3rem)] -ml-6 relative">
            <img 
              src={exampleImage} 
              alt="Local pickleball game" 
              className="w-[130%] max-w-none h-auto object-contain -ml-[30%]"
            />
          </div>

          <div className="flex flex-col gap-6 w-full">
            <p className="text-[#B0B0B0] text-[16px] leading-[1.6]">
              Join Pick2Play today to discover top-rated courts and meet local players.
            </p>
            
            <button className="group relative w-full bg-[#8CC63F] rounded-[24px] px-6 py-5 flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-white opacity-40 blur-2xl rounded-full pointer-events-none transition-opacity duration-300 group-hover:opacity-70"></div>
              <span className="relative z-10 text-[#0A0A0A] text-[16px] font-bold text-center w-full block m-0">
                Reserve a local pickleball court
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
