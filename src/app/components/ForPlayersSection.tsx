import React from 'react';

export function ForPlayersSection() {
  return (
    <section className="relative w-full bg-[#0A0A0A] pt-24 pb-32 flex flex-col items-center justify-start overflow-hidden border-t border-[#2D2D2D]">
      
      {/* Header */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-6 md:px-8 flex flex-col items-center text-center mb-16 md:mb-24">
        <h2 className="text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] tracking-tighter font-normal text-[#FFFFFF] mb-6 uppercase">
          For Players
        </h2>
        <p className="text-[14px] md:text-[16px] text-[#8CC63F] tracking-[0.2em] uppercase font-bold">
          Everything you need to compete.
        </p>
      </div>

      {/* Masonry-Style Bento Box Grid */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-4 md:gap-6">
            {/* Short Text Tile */}
            <div className="rounded-[24px] overflow-hidden bg-[#8CC63F] text-[#0A0A0A] hover:brightness-110 transition-all group p-6 flex items-center justify-center relative cursor-pointer min-h-[160px] md:min-h-[180px]">
              <h3 className="relative z-10 text-[28px] md:text-[32px] font-black tracking-tighter uppercase leading-[1.1] text-center m-0">
                Find<br/>Matches
              </h3>
              <div className="absolute -right-12 -top-12 w-32 h-32 bg-white/20 blur-[40px] rounded-full pointer-events-none" />
            </div>
            {/* Tall Image Tile */}
            <div className="relative rounded-[24px] overflow-hidden h-[300px] md:h-[400px] bg-[#1A1A1A] border border-[#2D2D2D]">
              <img 
                src="https://images.unsplash.com/photo-1758314810740-9c18acdc0154?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlnaHQlMjBzdW5ueSUyMHRlbm5pcyUyMGNvdXJ0fGVufDF8fHx8MTc3NTUxNzk1NHww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Tennis Match" 
                className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
              />
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col-reverse md:flex-col gap-4 md:gap-6">
            {/* Tall Image Tile */}
            <div className="relative rounded-[24px] overflow-hidden h-[300px] md:h-[400px] bg-[#1A1A1A] border border-[#2D2D2D]">
              <img 
                src="https://images.unsplash.com/photo-1661474973419-fe000205d419?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBwbGF5ZXJzJTIwaGlnaCUyMGZpdmUlMjBzdW5ueXxlbnwxfHx8fDE3NzU1MTc5NTR8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Players Match" 
                className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
              />
            </div>
            {/* Short Text Tile */}
            <div className="rounded-[24px] overflow-hidden bg-[#8CC63F] text-[#0A0A0A] hover:brightness-110 transition-all group p-6 flex items-center justify-center relative cursor-pointer min-h-[160px] md:min-h-[180px]">
              <h3 className="relative z-10 text-[28px] md:text-[32px] font-black tracking-tighter uppercase leading-[1.1] text-center m-0">
                Opponents<br/>Nearby
              </h3>
              <div className="absolute -right-12 -top-12 w-32 h-32 bg-white/20 blur-[40px] rounded-full pointer-events-none" />
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4 md:gap-6">
            {/* Short Text Tile */}
            <div className="rounded-[24px] overflow-hidden bg-[#8CC63F] text-[#0A0A0A] hover:brightness-110 transition-all group p-6 flex items-center justify-center relative cursor-pointer min-h-[160px] md:min-h-[180px]">
              <h3 className="relative z-10 text-[28px] md:text-[32px] font-black tracking-tighter uppercase leading-[1.1] text-center m-0">
                DUPR<br/>Rating
              </h3>
              <div className="absolute -right-12 -top-12 w-32 h-32 bg-white/20 blur-[40px] rounded-full pointer-events-none" />
            </div>
            {/* Tall Image Tile (Replacing 0-100 score) */}
            <div className="relative rounded-[24px] overflow-hidden h-[300px] md:h-[400px] bg-[#1A1A1A] border border-[#2D2D2D]">
              <img 
                src="https://images.unsplash.com/photo-1737229471661-78a6a16f33bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlnaHQlMjBzdW5ueSUyMHBpY2tsZWJhbGwlMjBwbGF5ZXJzfGVufDF8fHx8MTc3NTUxODA3NXww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Pickleball Players" 
                className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
              />
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col-reverse md:flex-col gap-4 md:gap-6">
            {/* Tall Image Tile (Replacing Badges/Text) */}
            <div className="relative rounded-[24px] overflow-hidden h-[300px] md:h-[400px] bg-[#1A1A1A] border border-[#2D2D2D]">
              <img 
                src="https://images.unsplash.com/photo-1661474974389-2c1ad53c9ab0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBwbGF5ZXIlMjB3aW5uaW5nJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc1NTcwMjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                alt="Winning Player Celebration" 
                className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
              />
            </div>
            
            {/* Short Text Tile */}
            <div className="rounded-[24px] overflow-hidden bg-[#8CC63F] text-[#0A0A0A] hover:brightness-110 transition-all group p-6 flex items-center justify-center relative cursor-pointer min-h-[160px] md:min-h-[180px]">
              <h3 className="relative z-10 text-[28px] md:text-[32px] font-black tracking-tighter uppercase leading-[1.1] text-center m-0">
                Win<br/>Streaks
              </h3>
              <div className="absolute -right-12 -top-12 w-32 h-32 bg-white/20 blur-[40px] rounded-full pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}