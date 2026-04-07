"use client" 

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Menu, X } from "lucide-react"
import logoImage from '../../assets/e5a85eb9de84317a056b2278adb0f1ef1ff4ec3e.png'

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  useEffect(() => {
    const trigger = document.getElementById('footer-reveal-trigger');
    if (!trigger) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsHidden(entries[0].isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);

  const navItems = ["Home", "About", "Matches", "Clubs", "Socials", "Contact"]

  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 flex justify-center w-full py-6 px-4 z-[100]"
      initial={{ y: 0 }}
      animate={{ y: isHidden ? -150 : 0, opacity: isHidden ? 0 : 1 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <div className="flex items-center justify-between px-6 py-3 bg-[#1A1A1A]/80 backdrop-blur-md border border-[#2D2D2D] rounded-full shadow-2xl w-full max-w-5xl relative z-10">
        <div className="flex items-center">
          <motion.div
            className="mr-8 flex items-center"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <img src={logoImage} alt="Pick2Play" className="h-[24px] md:h-[32px] w-auto object-contain" />
          </motion.div>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              <a href="#" className="text-[14px] text-[#B0B0B0] hover:text-[#8CC63F] transition-colors font-medium">
                {item}
              </a>
            </motion.div>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
        >
          <a
            href="#"
            className="inline-flex items-center justify-center px-6 py-2.5 text-[14px] font-semibold text-[#0A0A0A] bg-[#8CC63F] rounded-full hover:brightness-110 transition-all shadow-[0_0_15px_rgba(140,198,63,0.3)] hover:shadow-[0_0_20px_rgba(140,198,63,0.5)]"
          >
            Join Now
          </a>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button className="md:hidden flex items-center ml-auto" onClick={toggleMenu} whileTap={{ scale: 0.9 }}>
          <Menu className="h-6 w-6 text-white" />
        </motion.button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-[#0A0A0A] z-50 pt-24 px-6 md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <motion.button
              className="absolute top-6 right-6 p-2"
              onClick={toggleMenu}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <X className="h-6 w-6 text-[#B0B0B0]" />
            </motion.button>
            <div className="flex flex-col space-y-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.1 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <a href="#" className="text-xl text-white font-medium hover:text-[#8CC63F] transition-colors" onClick={toggleMenu}>
                    {item}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                exit={{ opacity: 0, y: 20 }}
                className="pt-6"
              >
                <a
                  href="#"
                  className="inline-flex items-center justify-center w-full px-5 py-4 text-lg font-bold text-[#0A0A0A] bg-[#8CC63F] rounded-full hover:brightness-110 transition-all shadow-[0_0_15px_rgba(140,198,63,0.3)]"
                  onClick={toggleMenu}
                >
                  Join Now
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
