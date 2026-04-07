import React from 'react';
import { ArrowRight } from 'lucide-react';

export function LeaguesEventsSection() {
  return (
    <section className="relative w-full bg-[#0A0A0A] pt-24 pb-32 flex flex-col items-center justify-start overflow-hidden border-t border-[#2D2D2D]">
      
      {/* Header */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-6 md:px-8 flex flex-col items-center text-center mb-16 md:mb-24">
        <h2 className="text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] tracking-tighter font-normal text-[#FFFFFF] mb-6 uppercase">
          Leagues & Events
        </h2>
        <p className="text-[14px] md:text-[16px] text-[#8CC63F] tracking-[0.2em] uppercase font-bold">
          Compete, organize, and win.
        </p>
      </div>

      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
          
          {/* Large Left Card - Ticketed Events */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row rounded-[32px] overflow-hidden bg-[#131313] border border-[#2D2D2D] hover:border-[#8CC63F] transition-colors group">
            <div className="w-full sm:w-1/2 p-8 md:p-12 flex flex-col justify-center gap-6 z-10 bg-[#131313]">
              <h3 className="text-[40px] md:text-[56px] font-black text-[#FFFFFF] tracking-tighter uppercase leading-[1.05] group-hover:text-[#8CC63F] transition-colors">
                Ticketed<br/>Events
              </h3>
              <p className="text-[#B0B0B0] text-[16px] md:text-[18px] leading-[1.6]">
                From casual social games to high-stakes tournaments. Find exactly the kind of match you're looking for and secure your spot instantly.
              </p>
            </div>
            <div className="w-full sm:w-1/2 relative min-h-[300px] sm:min-h-full bg-[#1A1A1A] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1665223471595-4077d43dc5b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlnaHQlMjBzdW5ueSUyMHRlbm5pcyUyMHRvdXJuYW1lbnR8ZW58MXx8fHwxNzc1NTE4MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Tennis Tournament"
                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-all duration-700"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Top Right Card - Leagues */}
            <div className="flex-1 rounded-[32px] overflow-hidden bg-[#131313] border border-[#2D2D2D] hover:border-[#8CC63F] transition-colors group p-6 md:p-8 flex flex-col sm:flex-row items-stretch justify-between min-h-[280px] gap-6">
              <div className="w-full sm:w-[55%] flex flex-col justify-center">
                <h3 className="text-[32px] md:text-[40px] font-black text-[#FFFFFF] tracking-tighter uppercase leading-[1.1] mb-4 group-hover:text-[#8CC63F] transition-colors">
                  Prize<br/>Leagues
                </h3>
                <p className="text-[#B0B0B0] text-[15px] leading-[1.5]">
                  Join competitive leagues with massive prize pools. Battle your way from the group stage through the playoffs.
                </p>
              </div>
              
              <div className="w-full sm:w-[45%] h-[200px] sm:h-auto relative overflow-hidden rounded-[20px] bg-[#1A1A1A]">
                 <img 
                  src="https://images.unsplash.com/photo-1757365225475-97bce502c296?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5ueSUyMHRlbm5pcyUyMHRyb3BoeXxlbnwxfHx8fDE3NzU1MTg0NDR8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                  alt="Trophy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
              </div>
            </div>

            {/* Bottom Right Card - Host Events */}
            <div className="flex-1 rounded-[32px] overflow-hidden bg-[#8CC63F] text-[#0A0A0A] hover:brightness-110 transition-all group p-8 md:p-10 flex flex-col justify-between relative cursor-pointer min-h-[280px]">
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-[32px] md:text-[40px] font-black tracking-tighter uppercase leading-[1.1] mb-4">
                    Host Your<br/>Own Events
                  </h3>
                  <p className="text-[#0A0A0A]/80 text-[16px] font-medium max-w-[320px]">
                    Create, manage, and launch your own tournaments or social brackets in just 2 clicks.
                  </p>
                </div>
                
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#0A0A0A] flex items-center justify-center text-[#8CC63F] group-hover:scale-110 transition-transform">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                  <span className="font-bold uppercase tracking-[0.1em] text-[14px]">Get Started</span>
                </div>
              </div>
              
              {/* Subtle background pattern or shine */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/20 blur-[80px] rounded-full pointer-events-none" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
