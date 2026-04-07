import React from 'react';
import exampleImage from '../../assets/1033e6916f0d03266a83978fa143cece7b70998a.png';

export function LaunchMapSection() {
  return (
    <section className="relative w-full lg:h-screen lg:min-h-[700px] lg:max-h-[900px] bg-[#0A0A0A] border-t border-[#2D2D2D] overflow-hidden flex items-center px-6 lg:px-12 xl:px-16 py-20 lg:py-12">
      
      {/* Mobile Background Image */}
      <div className="absolute inset-x-0 bottom-0 top-1/3 z-0 flex lg:hidden justify-center items-end opacity-30 pointer-events-none">
        <img 
          src={exampleImage} 
          alt="Pick2Play Global Network" 
          className="w-[150%] max-w-none h-auto object-contain mix-blend-lighten translate-y-[15%]"
          style={{
            WebkitMaskImage: 'linear-gradient(to top, black 30%, transparent 95%)',
            maskImage: 'linear-gradient(to top, black 30%, transparent 95%)'
          }}
        />
      </div>

      <div className="max-w-[1200px] mx-auto w-full flex flex-col justify-center relative z-10">
        
        {/* Compact grid layout: 340px fixed left column forces the aspect-[4/5] image to be exactly 340x425px */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-x-12 xl:gap-x-16 w-full">

          {/* ===================== ROW 1 ===================== */}
          
          <div className="flex items-start pb-8 lg:pb-10 pt-4 lg:pt-0">
            <h2 className="text-white text-[36px] xl:text-[42px] leading-[1.1] font-semibold tracking-tight">
              Launching city<br/>
              by city worldwide
            </h2>
          </div>

          <div className="flex items-start pb-8 lg:pb-10 border-b border-[#2D2D2D]">
            <div className="flex flex-col sm:flex-row w-full gap-4 sm:gap-8 pt-2">
              <div className="w-full sm:w-[45%] flex flex-col">
                <span className="text-[#B0B0B0] text-[16px] xl:text-[18px] font-normal tracking-wide mb-2">
                  01 /
                </span>
                <h3 className="text-white text-[22px] xl:text-[24px] font-medium leading-[1.15] tracking-tight">
                  <span className="block">Building the first</span>
                  <span className="block">global network</span>
                </h3>
              </div>
              <div className="w-full sm:w-[55%] flex flex-col justify-start sm:pt-[34px]">
                <p className="text-[#B0B0B0] text-[14px] leading-[1.6]">
                  Connecting players, clubs, and coaches seamlessly across borders. We're creating a unified ecosystem where your sports profile travels with you, wherever you go.
                </p>
              </div>
            </div>
          </div>

          {/* ===================== ROW 2 ===================== */}

          {/* Bottom Left: Image */}
          <div className="hidden lg:flex flex-col justify-center items-center lg:pt-8 lg:mt-0">
            <div className="w-full aspect-[4/5] relative flex justify-center items-center -mt-4 -ml-8 lg:-mt-12 lg:-ml-16">
              <img 
                src={exampleImage} 
                alt="Pick2Play Global Network" 
                className="w-full h-full object-contain mix-blend-lighten drop-shadow-2xl"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 95%)',
                  maskImage: 'linear-gradient(to bottom, black 60%, transparent 95%)'
                }}
              />
            </div>
          </div>

          {/* Bottom Right: Items 02, 03, 04 */}
          <div className="flex flex-col lg:pt-8">
            
            <div className="flex flex-col justify-center pb-8 lg:pb-8 border-b border-[#2D2D2D]">
              <div className="flex flex-col sm:flex-row w-full gap-4 sm:gap-8">
                <div className="w-full sm:w-[45%] flex flex-col">
                  <span className="text-[#B0B0B0] text-[16px] xl:text-[18px] font-normal tracking-wide mb-2">
                    02 /
                  </span>
                  <h3 className="text-white text-[22px] xl:text-[24px] font-medium leading-[1.15] tracking-tight">
                    <span className="block">Starting with</span>
                    <span className="block">Pickleball & Padel</span>
                  </h3>
                </div>
                <div className="w-full sm:w-[55%] flex flex-col justify-start sm:pt-[34px]">
                  <p className="text-[#B0B0B0] text-[14px] leading-[1.6]">
                    Focusing on the fastest-growing racket sports to build a vibrant, highly engaged community before expanding our platform's capabilities.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center py-8 lg:py-8 border-b border-[#2D2D2D]">
              <div className="flex flex-col sm:flex-row w-full gap-4 sm:gap-8">
                <div className="w-full sm:w-[45%] flex flex-col">
                  <span className="text-[#B0B0B0] text-[16px] xl:text-[18px] font-normal tracking-wide mb-2">
                    03 /
                  </span>
                  <h3 className="text-white text-[22px] xl:text-[24px] font-medium leading-[1.15] tracking-tight">
                    <span className="block">Expanding to</span>
                    <span className="block">all sports</span>
                  </h3>
                </div>
                <div className="w-full sm:w-[55%] flex flex-col justify-start sm:pt-[34px]">
                  <p className="text-[#B0B0B0] text-[14px] leading-[1.6]">
                    Our ultimate vision is a limitless playground. We are building the foundational infrastructure to eventually support every sport, everywhere.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center pt-8 lg:pt-8">
              <div className="flex flex-col sm:flex-row w-full gap-4 sm:gap-8">
                <div className="w-full sm:w-[45%] flex flex-col">
                  <span className="text-[#B0B0B0] text-[16px] xl:text-[18px] font-normal tracking-wide mb-2">
                    04 /
                  </span>
                  <h3 className="text-white text-[22px] xl:text-[24px] font-medium leading-[1.15] tracking-tight">
                    <span className="block">Join the</span>
                    <span className="block">Movement</span>
                  </h3>
                </div>
                <div className="w-full sm:w-[55%] flex flex-col justify-start sm:pt-[24px]">
                  <button className="group relative w-full bg-[#8CC63F] rounded-[24px] px-6 py-4 flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-white opacity-40 blur-2xl rounded-full pointer-events-none transition-opacity duration-300 group-hover:opacity-70"></div>
                    <span className="relative z-10 text-[#0A0A0A] text-[15px] font-black uppercase tracking-[0.1em] text-center w-full block m-0">
                      Bring Pick2Play to your city
                    </span>
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
