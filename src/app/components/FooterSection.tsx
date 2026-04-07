import React from 'react';
import { Instagram, Send, MessageCircle, Facebook, ArrowUpRight } from 'lucide-react';
import logoImage from '../../assets/e5a85eb9de84317a056b2278adb0f1ef1ff4ec3e.png';

export function FooterSection() {
  return (
    <div id="footer-section" className="bg-transparent w-full pt-16">
      <footer 
        className="relative w-full bg-[#141414] py-12 md:py-16 px-6 md:px-12 lg:px-20 flex justify-center rounded-t-[32px] md:rounded-t-[40px] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="max-w-[1300px] w-full flex flex-col xl:flex-row gap-12 xl:gap-8 justify-between relative">
        
        {/* Left Section: Logo & Socials */}
        <div className="flex flex-col justify-between min-h-[120px] xl:w-[200px]">
          <img src={logoImage} alt="Pick2Play" className="h-[36px] md:h-[48px] w-auto object-contain self-start -ml-2" />
          <div className="flex gap-3 mt-8 xl:mt-0">
            <a href="#" className="w-10 h-10 rounded-full border border-[#333333] flex items-center justify-center text-white hover:bg-[#333333] transition-colors">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[#333333] flex items-center justify-center text-white hover:bg-[#333333] transition-colors">
              <Send size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[#333333] flex items-center justify-center text-white hover:bg-[#333333] transition-colors">
              <MessageCircle size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[#333333] flex items-center justify-center text-white hover:bg-[#333333] transition-colors">
              <Facebook size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Middle Left: Newsletter */}
        <div className="flex flex-col justify-between min-h-[120px] xl:w-[320px]">
          <p className="text-white text-[17px] md:text-[19px] font-normal leading-[1.4] tracking-tight -mt-1">
            Get in touch with us today<br />to start your racket journey!
          </p>
          
          <div className="mt-8 xl:mt-0 relative w-full h-[48px]">
            <input 
              type="email" 
              placeholder="name@email.com"
              className="w-full h-full bg-white rounded-full pl-6 pr-14 text-[#0A0A0A] text-[15px] outline-none placeholder:text-[#999999]"
            />
            <button className="absolute right-1 top-1 bottom-1 aspect-square bg-[#8CC63F] rounded-full flex items-center justify-center text-[#0A0A0A] hover:scale-105 transition-transform">
              <ArrowUpRight size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Divider 1 */}
        <div className="hidden xl:block w-[1px] bg-[#2A2A2A] h-[120px] my-auto self-center opacity-70"></div>

        {/* Middle Right: Links */}
        <div className="flex flex-col min-h-[120px] xl:w-[220px]">
          <h3 className="text-white text-[16px] mb-5 font-medium -mt-1">Menu</h3>
          <div className="flex gap-16 md:gap-20">
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-[#B0B0B0] hover:text-white transition-colors text-[14px]">About</a></li>
              <li><a href="#" className="text-[#B0B0B0] hover:text-white transition-colors text-[14px]">Features</a></li>
              <li><a href="#" className="text-[#B0B0B0] hover:text-white transition-colors text-[14px]">Team</a></li>
            </ul>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-[#B0B0B0] hover:text-white transition-colors text-[14px]">Bookings</a></li>
              <li><a href="#" className="text-[#B0B0B0] hover:text-white transition-colors text-[14px]">Partners</a></li>
              <li><a href="#" className="text-[#B0B0B0] hover:text-white transition-colors text-[14px]">FAQ</a></li>
            </ul>
          </div>
        </div>

        {/* Divider 2 */}
        <div className="hidden xl:block w-[1px] bg-[#2A2A2A] h-[120px] my-auto self-center opacity-70"></div>

        {/* Right Section: Contacts */}
        <div className="flex flex-col min-h-[120px] xl:w-[260px]">
          <h3 className="text-white text-[16px] mb-5 font-medium -mt-1">Contacts</h3>
          <ul className="flex flex-col gap-3">
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full border border-[#B0B0B0] flex-shrink-0"></span>
              <span className="text-[#B0B0B0] text-[14px]">142 Court St A, New York, USA</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full border border-[#B0B0B0] flex-shrink-0"></span>
              <span className="text-[#B0B0B0] text-[14px]">10 AM – 8 PM</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full border border-[#B0B0B0] flex-shrink-0"></span>
              <a href="mailto:hello@pick2play.com" className="text-[#B0B0B0] hover:text-white transition-colors text-[14px]">hello@pick2play.com</a>
            </li>
          </ul>
        </div>

      </div>
      </footer>
    </div>
  );
}
