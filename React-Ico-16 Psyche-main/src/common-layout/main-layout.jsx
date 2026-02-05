import React, { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Header from "./../components/landing/landing-header";
import Footer from "./../components/landing/landing-footer";

const MainLayout = () => {
const homeRef = useRef(null);
  const psyRef = useRef(null);
  const aboutRef = useRef(null);
  const roadmapRef = useRef(null);
  const tokenomicsRef = useRef(null);
  const faqsRef = useRef(null);

  const location = useLocation();

  const scrollToSection = (ref) => {
    ref?.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollMap = {
    home: homeRef,
    psy: psyRef,
    about: aboutRef,
    roadmap: roadmapRef,
    tokenomics: tokenomicsRef,
    faqs: faqsRef,
  };

  useEffect(() => {
  const target = location.state?.scrollTo;
  if (!target || !scrollMap[target]) return;

  const timer = setTimeout(() => {
    scrollMap[target].current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 100);

  return () => clearTimeout(timer);
}, [location.pathname]);


  const sectionRefs = {
    homeRef,
    psyRef,
    aboutRef,
    roadmapRef,
    tokenomicsRef,
    faqsRef,
  };
  return (
    <div className="min-h-dvh flex flex-col bg-[#0c0303] dark:bg-[#02070D]">
      {/* Header */}
      <Header scrollToSection={scrollToSection} sectionRefs={sectionRefs} />

      {/* Page Content */}
      <main className="flex-1 overflow-y-auto">
        <section className="p-4">
          <Outlet context={{ sectionRefs }} />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
