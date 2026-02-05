import React, { useEffect, useRef } from "react";
import Header from "../components/landing/Header";
import Hero from "../components/landing/Hero";
import Footer from "../components/landing/Footer";
import { useLocation } from "react-router-dom";

const Home = () => {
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
    if (target && scrollMap[target]) {
      scrollToSection(scrollMap[target]);
    }
  }, [location.state]);

  const sectionRefs = {
    homeRef,
    psyRef,
    aboutRef,
    roadmapRef,
    tokenomicsRef,
    faqsRef,
  };

  return (
    <>
      <Header scrollToSection={scrollToSection} sectionRefs={sectionRefs} />
      <Hero sectionRefs={sectionRefs} />
      <Footer />
    </>
  );
};

export default Home;
