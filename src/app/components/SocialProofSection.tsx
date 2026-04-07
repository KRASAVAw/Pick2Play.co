import React, { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

export function SocialProofSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="relative w-full min-h-[1200px] md:min-h-[1000px] bg-[#0A0A0A] text-[#FFFFFF] overflow-hidden pt-12 pb-24" style={{ position: "relative" }}>
      {/* Background radial gradient to keep it looking atmospheric but minimalistic */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-[#1A1A1A] via-[#0A0A0A] to-[#0A0A0A] opacity-50" />

      {/* Elegant Arc SVG - Spans entire section width/height */}
      <div className="hidden md:block absolute inset-0 pointer-events-none z-0">
        <svg width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M -100 1000 Q 500 800 1600 300" 
            stroke="#2D2D2D" 
            strokeWidth="1" 
          />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 md:pl-[10%] h-full">
        {/* Top Left Content Block */}
        <div className="max-w-[700px] mb-20 md:absolute md:top-4 md:left-[10%] mt-8 md:mt-0">
          <h2 className="text-[48px] sm:text-[56px] md:text-[84px] leading-[1.05] tracking-tight font-normal text-[#FFFFFF] mb-6 md:mb-8 uppercase">
            <span className="block">Social</span>
            <span className="block">Proof</span>
          </h2>
          <p className="text-[16px] leading-[1.6] font-light text-[#B0B0B0] mb-10 max-w-[500px]">
            Don't just take our word for it. Join thousands of active players worldwide who have already found their perfect match and elevated their game.
          </p>
        </div>

        {/* Mobile Nodes Container (Hidden on MD and up) */}
        <div className="flex flex-col md:hidden w-full space-y-24 mt-24">
          
          {/* Node 1 */}
          <div className="flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, margin: "-15% 0px" }}
              className="mb-6"
            >
              <h3 className="text-[24px] font-normal text-[#FFFFFF] mb-2 tracking-tight">87,830+ players</h3>
              <p className="text-[13px] font-bold text-[#8CC63F] uppercase tracking-wider">Players ready to match</p>
            </motion.div>
            <div className="w-[240px] h-[240px] rounded-full overflow-hidden border border-[#2D2D2D] shadow-xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1677368738958-d402319331dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjB0ZW5uaXMlMjBwbGF5ZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzU1Njc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Players" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
          
          {/* Node 2 */}
          <div className="flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, margin: "-15% 0px" }}
              className="mb-6"
            >
              <h3 className="text-[24px] font-normal text-[#FFFFFF] mb-2 tracking-tight">97 clubs</h3>
              <p className="text-[13px] font-bold text-[#8CC63F] uppercase tracking-wider">Clubs growing daily</p>
            </motion.div>
            <div className="w-[240px] h-[240px] rounded-full overflow-hidden border border-[#2D2D2D] shadow-xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1761775446030-5e1fdd4166a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBjbHViJTIwZmFjaWxpdHl8ZW58MXx8fHwxNzc1NTc5OTE2fDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Clubs" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
          
          {/* Node 3 */}
          <div className="flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, margin: "-15% 0px" }}
              className="mb-6"
            >
              <h3 className="text-[24px] font-normal text-[#FFFFFF] mb-2 tracking-tight">35 countries</h3>
              <p className="text-[13px] font-bold text-[#8CC63F] uppercase tracking-wider">Cities launching soon</p>
            </motion.div>
            <div className="w-[240px] h-[240px] rounded-full overflow-hidden border border-[#2D2D2D] shadow-xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1773250743626-e438560f0eca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2VuaWMlMjB0ZW5uaXMlMjBjb3VydHxlbnwxfHx8fDE3NzU1Nzk5MjF8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Countries" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
          
          {/* Node 4 */}
          <div className="flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, margin: "-15% 0px" }}
              className="mb-6"
            >
              <h3 className="text-[24px] font-normal text-[#FFFFFF] mb-2 tracking-tight">Live matches daily</h3>
              <p className="text-[13px] font-bold text-[#8CC63F] uppercase tracking-wider">Open matches right now.</p>
            </motion.div>
            <div className="w-[240px] h-[240px] rounded-full overflow-hidden border border-[#2D2D2D] shadow-xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1749577298029-8df3bebac068?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRlbm5pcyUyMHBsYXllciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NTU2NzkzNXww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Matches daily" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Desktop Nodes Container - Maps exactly to SVG coordinates */}
      <div className="hidden md:block absolute inset-0 z-20 pointer-events-none">
        
        {/* Node 1: Matches (cx=350, cy=855) -> left: 21.875%, top: 85.5% */}
        <div className="absolute pointer-events-auto group" style={{ left: '21.875%', top: '85.5%' }}>
          <div className="relative -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              className="absolute bottom-full mb-6 flex flex-col items-center w-max"
            >
              <h3 className="text-[24px] font-normal text-[#FFFFFF] mb-2 tracking-tight">87,830+ players</h3>
              <p className="text-[13px] font-bold text-[#8CC63F] uppercase tracking-wider">Players ready to match</p>
            </motion.div>
            <div className="w-[240px] h-[240px] rounded-full overflow-hidden border border-[#2D2D2D] group-hover:border-[#8CC63F] group-hover:scale-105 transition-all duration-500 shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1677368738958-d402319331dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjB0ZW5uaXMlMjBwbGF5ZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzU1Njc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Players" 
                className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>

        {/* Node 2: Rating (cx=700, cy=735) -> left: 43.75%, top: 73.5% */}
        <div className="absolute pointer-events-auto group" style={{ left: '43.75%', top: '73.5%' }}>
          <div className="relative -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              className="absolute bottom-full mb-6 flex flex-col items-center w-max"
            >
              <h3 className="text-[24px] font-normal text-[#FFFFFF] mb-2 tracking-tight">97 clubs</h3>
              <p className="text-[13px] font-bold text-[#8CC63F] uppercase tracking-wider">Clubs growing daily</p>
            </motion.div>
            <div className="w-[240px] h-[240px] rounded-full overflow-hidden border border-[#2D2D2D] group-hover:border-[#8CC63F] group-hover:scale-105 transition-all duration-500 shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1761775446030-5e1fdd4166a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBjbHViJTIwZmFjaWxpdHl8ZW58MXx8fHwxNzc1NTc5OTE2fDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Clubs" 
                className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>

        {/* Node 3: Gamification (cx=1050, cy=590) -> left: 65.625%, top: 59% */}
        <div className="absolute pointer-events-auto group" style={{ left: '65.625%', top: '59%' }}>
          <div className="relative -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              className="absolute bottom-full mb-6 flex flex-col items-center w-max"
            >
              <h3 className="text-[24px] font-normal text-[#FFFFFF] mb-2 tracking-tight">35 countries</h3>
              <p className="text-[13px] font-bold text-[#8CC63F] uppercase tracking-wider">Cities launching soon</p>
            </motion.div>
            <div className="w-[240px] h-[240px] rounded-full overflow-hidden border border-[#2D2D2D] group-hover:border-[#8CC63F] group-hover:scale-105 transition-all duration-500 shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1773250743626-e438560f0eca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2VuaWMlMjB0ZW5uaXMlMjBjb3VydHxlbnwxfHx8fDE3NzU1Nzk5MjF8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Countries" 
                className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>

        {/* Node 4: History (cx=1350, cy=425) -> left: 84.375%, top: 42.5% */}
        <div className="absolute pointer-events-auto group" style={{ left: '84.375%', top: '42.5%' }}>
          <div className="relative -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              className="absolute bottom-full mb-6 flex flex-col items-center w-max"
            >
              <h3 className="text-[24px] font-normal text-[#FFFFFF] mb-2 tracking-tight">Live matches daily</h3>
              <p className="text-[13px] font-bold text-[#8CC63F] uppercase tracking-wider">Open matches right now.</p>
            </motion.div>
            <div className="w-[240px] h-[240px] rounded-full overflow-hidden border border-[#2D2D2D] group-hover:border-[#8CC63F] group-hover:scale-105 transition-all duration-500 shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1749577298029-8df3bebac068?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRlbm5pcyUyMHBsYXllciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NTU2NzkzNXww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Matches daily" 
                className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
