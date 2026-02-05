import React, { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import headerimg from "../../assets/images/16-psyche-logo.svg";
import { useNavigate } from "react-router-dom";

const Header = ({ scrollToSection, sectionRefs = {}, isStatic = false }) => {
  const { homeRef, psyRef, aboutRef, roadmapRef, tokenomicsRef, faqsRef } =
    sectionRefs;
  const [isOpen, setIsOpen] = useState(false);
  const canScroll = typeof scrollToSection === "function";
  const navigate = useNavigate();
  const handleClick = (key) => {
    if (canScroll && sectionRefs?.[`${key}Ref`]?.current) {
      scrollToSection(sectionRefs[`${key}Ref`]);
    } else {
      navigate("/", { state: { scrollTo: key } });
    }
  };

  return (
    <header className="text-white fixed top-0 left-0 right-0 backdrop-blur-[40px] z-50">
      <div className="flex items-center justify-between p-4 gap-[20px]">
        {/* Logo */}
        <div className="flex items-center">
          <img src={headerimg} alt="16 Psyche Asteroid" className="h-10" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10 text-[15px]">
          {/* Home */}
          <button
            onClick={() => handleClick("home")}
            className="relative group tracking-[2px] cursor-pointer"
          >
            Home
            <span
              className="
    absolute
    left-1/2
    -bottom-1
    h-[2px]
    w-0
    bg-white
    transition-all
    duration-300
    group-hover:w-full
    group-hover:left-0
  "
            />
          </button>

          {/* PSY */}
          <div className="relative group text-center">
            <button
              onClick={() => handleClick("psy")}
              className="relative group tracking-[2px] cursor-pointer"
            >
              PSY
              <span
                className="
    absolute
    left-1/2
    -bottom-1
    h-[2px]
    w-0
    bg-white
    transition-all
    duration-300
    group-hover:w-full
    group-hover:left-0
  "
              />
            </button>

            {/* Dropdown */}
            <div
              className="
      absolute left-1/2 top-full pt-2
      -translate-x-1/2
      opacity-0 invisible
      group-hover:opacity-100 group-hover:visible
      transition-all duration-300 z-50"
            >
              <div className="bg-black/90 backdrop-blur-xl border border-white rounded-xl p-2">
                <ul className="space-y-2 text-sm text-gray-300">
                  {["Invest", "Staking", "Governance"].map((item) => (
                    <li key={item}>
                      <button
                        onClick={() => handleClick("psy")}
                        className="w-full px-4 py-2 rounded-lg hover:bg-white hover:text-black transition"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* About */}
          <button
            onClick={() => handleClick("about")}
            className="relative group tracking-[2px] cursor-pointer"
          >
            About
            <span
              className="
    absolute
    left-1/2
    -bottom-1
    h-[2px]
    w-0
    bg-white
    transition-all
    duration-300
    group-hover:w-full
    group-hover:left-0
  "
            />
          </button>

          {/* Tokenomics */}
          <button
            onClick={() => handleClick("tokenomics")}
            className="relative group tracking-[2px] cursor-pointer"
          >
            Tokenomics
            <span
              className="
    absolute
    left-1/2
    -bottom-1
    h-[2px]
    w-0
    bg-white
    transition-all
    duration-300
    group-hover:w-full
    group-hover:left-0
  "
            />
          </button>

          {/* Roadmap */}
          <button
            onClick={() => handleClick("roadmap")}
            className="relative group tracking-[2px] cursor-pointer"
          >
            Roadmap
            <span
              className="
    absolute
    left-1/2
    -bottom-1
    h-[2px]
    w-0
    bg-white
    transition-all
    duration-300
    group-hover:w-full
    group-hover:left-0
  "
            />
          </button>

          {/* FAQs */}
          <button
            onClick={() => handleClick("faqs")}
            className="relative group tracking-[2px] cursor-pointer"
          >
            FAQs
            <span
              className="
    absolute
    left-1/2
    -bottom-1
    h-[2px]
    w-0
    bg-white
    transition-all
    duration-300
    group-hover:w-full
    group-hover:left-0
  "
            />
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden md:block px-6 py-3 border border-white rounded-md text-[15px] font-medium hover:bg-white hover:text-black transition-all">
            Get Started
          </button>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden h-[100vh] bg-black">
          <nav className="flex flex-col items-center gap-6 py-8 text-[16px]">
            {[
              { label: "Home", key: "home" },
              { label: "PSY", key: "psy" },
              { label: "About", key: "about" },
              { label: "Roadmap", key: "roadmap" },
              { label: "Tokenomics", key: "tokenomics" },
              { label: "FAQs", key: "faqs" },
            ].map(({ label, key }) => (
              <button
                key={key}
                onClick={() => {
                  handleClick(key);
                  setIsOpen(false); // close menu after click
                }}
                className="hover:text-gray-300 transition-colors tracking-[2px]"
              >
                {label}
              </button>
            ))}

            <button
              onClick={() => setIsOpen(false)}
              className="px-6 py-2 border border-white rounded-md text-[15px] font-medium hover:bg-white hover:text-black transition-all"
            >
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
