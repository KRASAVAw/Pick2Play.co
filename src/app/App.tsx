import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SocialProofSection } from './components/SocialProofSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FullPlatformSection } from './components/FullPlatformSection';
import { ForPlayersSection } from './components/ForPlayersSection';
import { LeaguesEventsSection } from './components/LeaguesEventsSection';
import { ForClubsSection } from './components/ForClubsSection';
import { LaunchMapSection } from './components/LaunchMapSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FooterSection } from './components/FooterSection';
import { Navbar } from './components/Navbar';

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const scrollTargetRef = useRef<HTMLDivElement>(null);
  const [footerHeight, setFooterHeight] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollTargetRef,
    offset: ["start end", "end end"]
  });

  const footerY = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  useEffect(() => {
    if (footerRef.current) {
      setFooterHeight(footerRef.current.offsetHeight);
    }
    
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setFooterHeight(entry.contentRect.height);
      }
    });
    
    if (footerRef.current) {
      observer.observe(footerRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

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

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div 
      className="min-h-screen text-white bg-[#0A0A0A] selection:bg-[#A1E84C] selection:text-[#0B1120] font-sans relative"
      style={{ 
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}
    >
      {/* Ensure scroll container has a non-static position for Framer Motion useScroll offset calculation */}
      <style>{`
        html, body, #root {
          position: relative !important;
        }
      `}</style>

      {/* Main Content Wrapper */}
      <div 
        className="relative z-10 bg-[#0A0A0A]"
      >
        {/* Hero Container */}
        <div className="relative h-screen min-h-[700px] flex flex-col overflow-hidden">
          {/* Background Video Setup */}
          <div className="absolute inset-0 z-0 bg-black">
            <video
              ref={videoRef}
              muted
              autoPlay
              playsInline
              className="w-full h-full object-cover object-[85%_center] md:object-center"
              src="https://media.weavy.ai/video/upload/uploads/BerKJgZWjIQq6lBh2w2D6IJseaa2/zpwaxnfsmvdgbkk9vwpa.mp4"
            />
          </div>
          
          {/* Subtle overlay */}
          <div className="absolute inset-0 z-0 bg-[#0B1120]/10 mix-blend-multiply pointer-events-none" />

          {/* Navigation Header */}
          <Navbar />

          {/* Hero Section */}
          <main className="relative z-10 flex-1 flex flex-col justify-center w-full px-6 md:px-12 lg:pl-[10%] max-w-[1600px] mx-auto -mt-8">
            <div className="flex flex-col items-start text-left max-w-[700px] mt-16 md:mt-0">
              
              <h1 className="text-[48px] sm:text-[64px] md:text-[84px] leading-[1.05] tracking-tight font-normal text-white mb-6 md:mb-8">
                <span className="block">Perfect</span>
                <span className="block">Match</span>
              </h1>

              <p className="text-[15px] sm:text-[16px] leading-[1.6] font-medium text-white/95 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] md:font-light md:text-[#9CA3AF] md:drop-shadow-none mb-8 md:mb-10 max-w-[500px]">
                From beginner lessons to exclusive events and premium racket clubs, Pick2Play brings everything you need to enjoy the game. Your racket sports marketplace.
              </p>
              
              <div className="flex flex-col sm:flex-row flex-wrap justify-start gap-4 w-full sm:w-auto">
                <button className="w-full sm:w-auto bg-gradient-to-r from-[#66BB6A] to-[#A1E84C] hover:brightness-110 text-[#0B1120] px-8 py-3.5 rounded-full text-[15px] font-semibold transition-all text-center">
                  Get Started
                </button>
                <button className="w-full sm:w-auto border border-[#1F2937] hover:border-[#66BB6A] text-white px-8 py-3.5 rounded-full text-[15px] font-medium transition-all hover:bg-[#141E30] text-center">
                  Explore Matches
                </button>
              </div>
              
            </div>

            {/* Global Presence Hint */}
            <div className="absolute bottom-6 md:bottom-10 left-6 md:left-[10%] flex items-center gap-3 md:gap-4">
              <div className="flex -space-x-2">
                <img src="https://flagcdn.com/w40/us.png" alt="USA" className="w-8 h-8 rounded-full object-cover ring-2 ring-[#0A0A0A] shadow-sm z-[4] relative" />
                <img src="https://flagcdn.com/w40/gb.png" alt="UK" className="w-8 h-8 rounded-full object-cover ring-2 ring-[#0A0A0A] shadow-sm z-[3] relative" />
                <img src="https://flagcdn.com/w40/es.png" alt="Spain" className="w-8 h-8 rounded-full object-cover ring-2 ring-[#0A0A0A] shadow-sm z-[2] relative" />
                <img src="https://flagcdn.com/w40/jp.png" alt="Japan" className="w-8 h-8 rounded-full object-cover ring-2 ring-[#0A0A0A] shadow-sm z-[1] relative" />
              </div>
              <p className="text-[13px] text-white/95 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] md:text-[#B0B0B0] md:drop-shadow-none font-medium tracking-wide">
                12+ languages <span className="mx-1.5 opacity-50">|</span> 35 countries
              </p>
            </div>
          </main>
        </div>

        <LaunchMapSection />
        <HowItWorksSection />
        <FullPlatformSection />
        <ForPlayersSection />
        <LeaguesEventsSection />
        <ForClubsSection />
        <SocialProofSection />
        
        {/* Sticky Container for Final CTA + Spacer */}
        <div className="relative w-full">
          <div className="sticky bottom-0 w-full z-0">
            <FinalCtaSection />
          </div>
          {/* Transparent Spacer that allows scroll to continue while CTA is pinned */}
          <div ref={scrollTargetRef} className="relative w-full bg-transparent pointer-events-none" style={{ height: `${footerHeight}px` }} />
        </div>

        {/* Trigger for Navbar to hide when footer is revealed */}
        <div id="footer-reveal-trigger" className="absolute bottom-0 w-full h-[10px] pointer-events-none" />
      </div>

      <motion.div 
        className="fixed bottom-0 left-0 w-full z-50 pointer-events-auto bg-transparent"
        style={{ y: footerY }}
      >
        <div ref={footerRef} className="w-full">
          <FooterSection />
        </div>
      </motion.div>
    </div>
  );
}
