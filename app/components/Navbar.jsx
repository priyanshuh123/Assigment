"use client";

import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShow(false); // scroll down
      } else {
        setShow(true); // scroll up
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <header
  className={`fixed top-0 left-0 w-full 
  bg-[#F7F5F1]/60 backdrop-blur-lg border-b border-white/30
  flex justify-between items-center 
  px-[60px] py-[18px] 
  transition-transform duration-300 z-50
  ${show ? "translate-y-0" : "-translate-y-full"}`}
>

      <div className="text-[26px] font-medium text-[#1f3b1f]">
        Dr. Maya Reynolds
      </div>

      <div className="flex gap-10 text-[#1f3b1f] text-[18px] font-medium">
        <a href="#about" className="hover:opacity-70 transition duration-300">
          About
        </a>
        <a href="#services" className="hover:opacity-70 transition duration-300">
          Services
        </a>
        <a href="#cta" className="hover:opacity-70 transition duration-300">
          Contact
        </a>
      </div>
    </header>
  );
};

export default Navbar;
