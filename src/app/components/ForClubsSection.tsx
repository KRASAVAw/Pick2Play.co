import React, { useEffect, useRef } from 'react';

const PingPongVideo = ({ className }: { className?: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number;
    let lastSeekTime = performance.now();
    let isReversing = false;

    // Throttle reverse scrubbing to ~20fps to prevent browser freeze from decoding overhead
    const reverseFrameTime = 1000 / 20;

    const loop = (time: number) => {
      if (!video) return;

      const dur = video.duration;
      if (Number.isNaN(dur) || dur === 0) {
        rafId = requestAnimationFrame(loop);
        return;
      }

      if (!isReversing) {
        // Playing forward natively
        if (video.currentTime >= dur - 0.1) {
          isReversing = true;
          video.pause();
          lastSeekTime = time;
        }
      } else {
        // Playing backward (scrubbing)
        if (time - lastSeekTime >= reverseFrameTime) {
          const delta = (time - lastSeekTime) / 1000;
          lastSeekTime = time;

          // Cap delta to prevent massive jumps if tab was inactive
          const safeDelta = Math.min(delta, 0.2);

          if (video.currentTime > safeDelta) {
            video.currentTime -= safeDelta;
          } else {
            isReversing = false;
            video.currentTime = 0;
            video.play().catch(() => {});
          }
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    // Initial play
    video.play().catch(() => {});

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <video
      ref={videoRef}
      src="https://media.weavy.ai/video/upload/uploads/kLN41tD6RRPicaH6Uuh5nZcs2tU2/aekvfeoxpxnwh806xnel.mp4"
      className={className}
      autoPlay
      muted
      playsInline
    />
  );
};

export function ForClubsSection() {
  return (
    <section className="relative w-full bg-[#0A0A0A] pt-24 pb-32 overflow-hidden border-t border-[#2D2D2D]">
      
      {/* Header (Context for screen readers) */}
      <div className="sr-only">
        <h2>For Clubs</h2>
      </div>

      {/* MOBILE & TABLET LAYOUT (Hidden on large screens) */}
      <div className="flex lg:hidden flex-col items-center px-6 gap-12 w-full max-w-[700px] mx-auto">
        
        {/* Huge Typography block */}
        <div className="flex flex-col items-center text-[72px] sm:text-[96px] leading-[0.85] tracking-tighter font-black uppercase mt-4 w-full text-center">
          <span className="text-[#8CC63F] self-start ml-4">GROW</span>
          <span className="text-[#FFFFFF] self-end mr-4">CLUBS</span>
          <span className="text-[#8CC63F] self-start ml-12">FAST</span>
        </div>

        {/* Masonry Image Stack */}
        <div className="w-full flex flex-col gap-4">
          <div className="w-full rounded-[32px] overflow-hidden aspect-[16/9] bg-[#1A1A1A] border border-[#2D2D2D]">
            <img 
              src="https://images.unsplash.com/photo-1758314810740-9c18acdc0154?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBjb3VydCUyMHdpZGUlMjBzdW5ueXxlbnwxfHx8fDE3NzU1MTk0OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Tennis Court Wide" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="w-full flex gap-4">
            <div className="flex-1 rounded-[32px] overflow-hidden aspect-[4/5] bg-[#1A1A1A] border border-[#2D2D2D]">
              <img 
                src="https://images.unsplash.com/photo-1635542532037-ac1e1b3a360a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBjbHViJTIwc29jaWFsJTIwc3Vubnl8ZW58MXx8fHwxNzc1NTE5NDk2fDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Tennis Club Social" 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="flex-1 rounded-[32px] overflow-hidden aspect-square self-end bg-[#1A1A1A] border border-[#2D2D2D]">
              <img 
                src="https://images.unsplash.com/photo-1767128890576-ecc5c643f9c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5ueSUyMGdyb3VwJTIwcGFkZWx8ZW58MXx8fHwxNzc1NTE5NTAwfDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Group Padel" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col items-start gap-8 px-4">
          <div className="flex flex-col gap-2">
            <p className="text-[#8CC63F] text-[20px] sm:text-[24px] font-black uppercase leading-[1.1] tracking-tighter">
              Automatically fill courts
            </p>
            <p className="text-[#8CC63F] text-[20px] sm:text-[24px] font-black uppercase leading-[1.1] tracking-tighter">
              Manage members & events
            </p>
            <p className="text-[#8CC63F] text-[20px] sm:text-[24px] font-black uppercase leading-[1.1] tracking-tighter">
              Grow the community
            </p>
          </div>
          
          <div className="w-full flex flex-col items-center gap-6 mt-4">
            <p className="text-white text-[16px] font-black uppercase tracking-widest">
              97 Clubs Already Use It
            </p>

            <PingPongVideo className="w-12 h-12 object-contain pointer-events-none" />

            <button className="bg-[#8CC63F] w-full max-w-[320px] text-[#0A0A0A] hover:brightness-110 transition-all rounded-[32px] px-8 py-5 flex items-center justify-center cursor-pointer">
              <span className="text-[18px] font-black uppercase tracking-[0.1em] text-center m-0 block w-full">Learn More</span>
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP LAYOUT (Hidden on smaller screens) */}
      <div className="hidden lg:block relative w-full max-w-[1400px] mx-auto h-[850px] xl:h-[950px]">
        
        {/* HUGE TYPOGRAPHY LAYER */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
          <div className="flex flex-col text-[140px] xl:text-[180px] leading-[0.8] tracking-tighter font-black uppercase mt-[-5%] w-[800px] xl:w-[1000px]">
            <span className="text-[#8CC63F] self-start ml-12 drop-shadow-2xl">GROW</span>
            <span className="text-[#FFFFFF] self-end mr-24 drop-shadow-2xl">CLUBS</span>
            <span className="text-[#8CC63F] self-start ml-20 drop-shadow-2xl">FAST</span>
          </div>
        </div>

        {/* TOP RIGHT IMAGE (Wide Court) */}
        {/* overlaps the DUCK/GROW part slightly, so z-30 */}
        <div className="absolute top-[5%] right-[8%] xl:right-[12%] w-[32%] xl:w-[28%] aspect-[4/3] rounded-[32px] overflow-hidden z-30 border border-[#2D2D2D] shadow-2xl bg-[#1A1A1A]">
          <img 
            src="https://images.unsplash.com/photo-1758314810740-9c18acdc0154?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBjb3VydCUyMHdpZGUlMjBzdW5ueXxlbnwxfHx8fDE3NzU1MTk0OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Tennis Court Wide" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
          />
        </div>

        {/* LEFT IMAGE (Social) */}
        {/* Below the PADEL/CLUBS part, so z-10 */}
        <div className="absolute top-[35%] left-[5%] xl:left-[8%] w-[26%] xl:w-[22%] aspect-[4/5] rounded-[32px] overflow-hidden z-10 border border-[#2D2D2D] shadow-2xl bg-[#1A1A1A]">
          <img 
            src="https://images.unsplash.com/photo-1635542532037-ac1e1b3a360a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBjbHViJTIwc29jaWFsJTIwc3Vubnl8ZW58MXx8fHwxNzc1NTE5NDk2fDA&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Club Social" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
          />
        </div>

        {/* BOTTOM RIGHT IMAGE (Padel Group) */}
        {/* Above the CAMP/FAST part, so z-30 */}
        <div className="absolute bottom-[10%] right-[15%] xl:right-[18%] w-[28%] xl:w-[24%] aspect-square rounded-[32px] overflow-hidden z-30 border border-[#2D2D2D] shadow-2xl bg-[#1A1A1A]">
          <img 
            src="https://images.unsplash.com/photo-1767128890576-ecc5c643f9c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5ueSUyMGdyb3VwJTIwcGFkZWx8ZW58MXx8fHwxNzc1NTE5NTAwfDA&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Padel Group" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
          />
        </div>

        {/* BOTTOM LEFT BULLET POINTS */}
        <div className="absolute bottom-[8%] xl:bottom-[10%] left-[5%] xl:left-[8%] w-[26%] xl:w-[22%] z-40 flex flex-col items-center gap-1 text-center">
          <p className="text-[#8CC63F] text-[20px] xl:text-[22px] font-black uppercase leading-[1.1] tracking-tighter">
            Automatically fill courts
          </p>
          <p className="text-[#8CC63F] text-[20px] xl:text-[22px] font-black uppercase leading-[1.1] tracking-tighter">
            Manage members & events
          </p>
          <p className="text-[#8CC63F] text-[20px] xl:text-[22px] font-black uppercase leading-[1.1] tracking-tighter">
            Grow the community
          </p>
        </div>

        {/* 97 CLUBS ALREADY USE IT */}
        <div className="absolute bottom-[10%] xl:bottom-[12%] left-[44%] xl:left-[44%] -translate-x-1/2 z-50 flex flex-col items-center gap-6 w-full max-w-[350px]">
          <p className="text-[#FFFFFF] text-[18px] xl:text-[20px] font-black uppercase tracking-widest whitespace-nowrap">
            97 Clubs Already Use It
          </p>
          {/* Ghost button to preserve the exact height and push the text back to its original position */}
          <div className="px-12 py-5 w-full invisible pointer-events-none">
            <span className="text-[20px] font-black uppercase tracking-[0.1em] text-center m-0 block w-full">Learn More</span>
          </div>
        </div>

        {/* BOTTOM BUTTON */}
        <div className="absolute bottom-[-1%] xl:bottom-[-2%] left-[44%] xl:left-[44%] -translate-x-1/2 z-50 flex flex-col items-center w-full max-w-[350px]">
          <button className="bg-[#8CC63F] text-[#0A0A0A] hover:brightness-110 transition-all rounded-[32px] px-12 py-5 flex items-center justify-center w-full cursor-pointer shadow-[0_0_30px_rgba(140,198,63,0.2)]">
            <span className="text-[20px] font-black uppercase tracking-[0.1em] text-center m-0 block w-full">Learn More</span>
          </button>
        </div>

        {/* PICKLEBALL IMAGE / VIDEO */}
        <div className="absolute bottom-[10%] xl:bottom-[11%] left-[44%] xl:left-[44%] -translate-x-1/2 z-50 flex justify-center w-full pointer-events-none">
          <PingPongVideo className="w-14 h-14 xl:w-16 xl:h-16 object-contain pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
