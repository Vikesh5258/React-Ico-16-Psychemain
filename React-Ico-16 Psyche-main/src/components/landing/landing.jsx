import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import tokenlogo from "./../../assets/images/token-logo.png";
import roadmaplogo from "./../../assets/images/roadmap-logo.png";
import roadmapmainimg from "./../../assets/images/roadmap-dot-img.png";
import tokenmainimg from "./../../assets/images/token-main-img.png";
import roadmapStarImg from "./../../assets/images/roadmap-star-img.png";
import EarthVideo from "./../../assets/videos/earth-video.webm";
import CoinVideo from "./../../assets/videos/coin-video.webm";
import AsteroidVideo from "./../../assets/videos/asteroid-video.webm";
import TokenBgVideo from "./../../assets/videos/token-bg-video.webm";
import RoadmapstarVideo from "./../../assets/videos/roadmap-star-video.webm";
import FaqVideo from "./../../assets/videos/faq-video.webm";
import EarthlastVideo from "./../../assets/videos/earth-last-video.webm";

const roadmapItems = [
  {
    id: "P1",
    title: "Research and Development",
    top: "65%",
    left: "10%",
  },
  {
    id: "P2",
    title: "Initial Coin Offering",
    top: "45%",
    left: "35%",
  },
  {
    id: "P3",
    title: "Exploration and Partnerships",
    top: "55%",
    left: "65%",
  },
  {
    id: "P4",
    title: "Mining and Expansion",
    top: "10%",
    left: "70%",
  },
];

const hoverData = [
  {
    id: "P1",
    description: `Conduct a feasibility study regarding the technical aspects of mining and resource extraction on Asteroid 16 Psyche.
Develop smart contracts for 16PsycheToken on the Ethereum blockchain.
Build a community via social media platforms and initiate marketing campaigns.`,
  },

  {
    id: "P2",
    description: `Launch the ICO and initiate fundraising.
Start forming partnerships with space agencies and research organizations.
Release an MVP (Minimum Viable Product) for public interaction with the token.`,
  },
  {
    id: "P3",
    description: `Send a mission to 16Psyche alongside NASA or Space X to gather data on compositional resources.
Work with partners on the technological advancement needed for possible future mining operations.
Expand the community and engage with educational institutions to spread awareness about asteroid mining.`,
  },
  {
    id: "P4",
    description: `Analyze mission data and develop plans for potential resource extraction.
Explore the establishment of a mining consortium with industry partners.
Plan future Tokenomics for continued funding and project sustainability..`,
  },
];

const roadmapmobileItems = [
  {
    id: "P1",
    title: "Research and Development",
    description: `Conduct a feasibility study regarding the technical aspects of mining and resource extraction on Asteroid 16 Psyche.
Develop smart contracts for 16PsycheToken on the Ethereum blockchain.
Build a community via social media platforms and initiate marketing campaigns.`,
  },
  {
    id: "P2",
    title: "Initial Coin Offering",
    description: `Launch the ICO and initiate fundraising.
Start forming partnerships with space agencies and research organizations.
Release an MVP (Minimum Viable Product) for public interaction with the token.`,
  },
  {
    id: "P3",
    title: "Exploration and Partnerships",
    description: `Send a mission to 16Psyche alongside NASA or Space X to gather data on compositional resources.
Work with partners on the technological advancement needed for possible future mining operations.
Expand the community and engage with educational institutions to spread awareness about asteroid mining.`,
  },
  {
    id: "P4",
    title: "Mining and Expansion",
    description: `Analyze mission data and develop plans for potential resource extraction.
Explore the establishment of a mining consortium with industry partners.
Plan future Tokenomics for continued funding and project sustainability..`,
  },
];

const resourceData = [
  {
    title: "Abundant Resources",
    desc: "Asteroids contain metals, water, and rare elements vital for tech",
  },
  {
    title: "Environmental Relief",
    desc: "Reduces destructive mining and protects Earth's ecosystems",
  },
  {
    title: "Economic Growth",
    desc: "Creates new industries, jobs, and technological breakthroughs",
  },
  {
    title: "Space Exploration",
    desc: "Enables long-term missions and off-world infrastructure",
  },
  {
    title: "Global Collaboration",
    desc: "Encourages peaceful, shared use of extraterrestrial resources",
  },
];

const faqData = [
  {
    id: 1,
    question: "1. What does the PSY token represent?",
    answer:
      "PSY is a digital token created to support ecosystem development, governance, and future mission-aligned initiatives related to space exploration and research. It does not represent ownership of celestial bodies or physical materials.",
  },
  {
    id: 2,
    question: "2. Is this token backed by actual metals from 16 Psyche?",
    answer:
      "No. While 16 Psyche inspires the project, no token represents physical mineral rights or ownership of asteroid resources. All participation is speculative and aligned with space-exploration initiatives, not commodity claims.",
  },
  {
    id: 3,
    question: "3. How can I acquire PSY tokens?",
    answer:
      "Individuals can acquire PSY tokens through various cryptocurrency exchanges that list the token, or by participating in community initiatives and events organized by the project team",
  },
  {
    id: 4,
    question: "4. What is the total supply of PSY tokens?",
    answer:
      "The total supply of PSY tokens is capped at 16 billion, designed to ensure scarcity and encourage a healthy market for trading and investment.",
  },
  {
    id: 5,
    question: "5. Are there any staking opportunities with PSY?",
    answer:
      "Yes, holders of PSY tokens can participate in staking programs to earn rewards, contribute to network security, and take part in governance decisions.",
  },
];

const Hero = ({ sectionRefs = {}, isStatic = false }) => {
  const { homeRef, psyRef, aboutRef, roadmapRef, tokenomicsRef, faqsRef } =
    sectionRefs;
  const [activeFaq, setActiveFaq] = useState(null);

  // Roadmap video ref
  const roadmapVideoRef = useRef(null);

  useEffect(() => {
    const video = roadmapVideoRef.current;
    if (!video) return;

    const smoothLoop = () => {
      if (video.currentTime >= video.duration - 0.15) {
        video.currentTime = 0;
        video.play();
      }
    };

    video.addEventListener("timeupdate", smoothLoop);

    return () => {
      video.removeEventListener("timeupdate", smoothLoop);
    };
  }, []);

  const toggleFaq = (id) => {
    setActiveFaq(activeFaq === id ? null : id);
  };
  return (
    <section
      ref={homeRef}
      className="min-h-screen items-center justify-center overflow-hidden px-4"
    >
      {/* Content */}
      <div className="z-20 text-center mt-[120px] md:mt-[200px] max-w-5xl mx-auto">
        {/* Heading */}
        <motion.h1
          className="
            text-2xl
            sm:text-4xl   
            lg:text-[60px] 
            text-white 
          "
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="block">INVEST IN THE FIRST ASSET</span>
          <span className="block bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
            BACKED SPACE TOKEN.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          className="
            text-sm 
            sm:text-base 
            md:text-lg 
            text-[#F0F0FA] 
            my-6 
            md:my-8 
            max-w-xl 
            md:max-w-3xl 
            mx-auto
          "
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          A blockchain-backed path to participate in future asteroid resource
          ventures
        </motion.p>

        {/* CTA */}
        <button
          className="
            group 
            inline-flex 
            items-center 
            gap-3 
            px-6 
            md:px-8 
            py-3 
            md:py-4 
            bg-transparent 
            border-2 
            border-white 
            text-white 
            rounded-lg 
            text-sm 
            md:text-lg 
            font-medium 
            hover:bg-white 
            hover:text-black 
            transition-all 
            duration-300 
            backdrop-blur-sm
          "
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Join Pre-Sale
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
            />
          </svg>
        </button>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute left-0 right-0 h-24 md:h-32 bg-[linear-gradient(360deg,rgba(0,0,0,0)_0%,#000_65.87%)]" />

      {/* Background Video */}
      <motion.video
        src={EarthVideo}
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        autoPlay
        loop
        muted
        playsInline
        className="inset-0 w-full object-cover pt-[30px]"
      />

      {/* ================= TOKEN INFO SECTION ================= */}
      <div
        ref={psyRef}
        className="relative z-30 md:mt-20 lg:mt-32 px-4 md:px-10 lg:px-20 scroll-mt-28"
      >
        {/* ================= MOBILE / TABLET ================= */}
        <div className="lg:hidden flex flex-col gap-10">
          {/* CONTENT – TOP */}
          <div className="flex flex-col gap-8">
            {/* STATS */}
            <div className="border border-gray-700 divide-y divide-gray-700">
              {[
                ["Total Supply", "16,000,000,000"],
                ["Current Phase", "Pre-Sale"],
                ["Pre-Sale Price", "$0.01"],
                ["Raised So Far", "14,000,000,000"],
              ].map(([label, value]) => (
                <div key={label} className="p-6">
                  <p className="text-gray-400 text-sm mb-1 tracking-wide">
                    {label}
                  </p>
                  <p className="text-xl font-bold text-white">{value}</p>
                </div>
              ))}
            </div>

            {/* BUTTONS */}
            {/* <div className="flex justify-center gap-4">
              <button className="px-6 py-3 w-32 border border-[#262626] bg-[#262626] text-white text-center">
                PSY
              </button>

              <button className="px-6 py-3 w-32 border border-[#262626] bg-[#262626] text-white text-center">
                Phase 1
              </button>
            </div> */}
          </div>

          {/* VIDEO – BOTTOM */}
          <div className="flex justify-center p-8">
            <motion.video
              src={CoinVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full object-contain"
            />
          </div>
        </div>

        {/* ================= DESKTOP ================= */}
        <div className="hidden lg:block">
          <div className="border-t border-b border-gray-700">
            <div className="grid grid-cols-[300px_1fr_80px] xl:grid-cols-[400px_1fr_80px]">
              {/* LEFT: Coin */}
              <div className="flex items-center justify-center border-r border-gray-700">
                <motion.video
                  src={CoinVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full object-fit"
                />
              </div>

              {/* MIDDLE: Stats 2x2 */}
              <div className="grid grid-cols-2 grid-rows-2">
                {/* Top Left */}
                <div className="relative p-10 border-b border-gray-700">
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 h-28 w-px bg-gray-700" />
                  <p className="text-gray-400 text-sm mb-8 tracking-wide">
                    Total Supply
                  </p>
                  <p className="text-[25px] font-bold text-white">
                    16,000,000,000
                  </p>
                </div>

                {/* Top Right */}
                <div className="relative p-10 border-b border-gray-700">
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 h-28 w-px bg-gray-700" />
                  <p className="text-gray-400 text-sm mb-8 tracking-wide">
                    Current Phase
                  </p>
                  <p className="text-[25px] font-bold text-white">Pre-Sale</p>
                </div>

                {/* Bottom Left */}
                <div className="relative p-10 border-b border-gray-700">
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 h-28 w-px bg-gray-700" />
                  <p className="text-gray-400 text-sm mb-8 tracking-wide">
                    Pre-Sale Price
                  </p>
                  <p className="text-[25px] font-bold text-white">$0.01</p>
                </div>

                {/* Bottom Right */}
                <div className="relative p-10 border-b border-gray-700">
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 h-28 w-px bg-gray-700" />
                  <p className="text-gray-400 text-sm mb-8 tracking-wide">
                    Raised So Far
                  </p>
                  <p className="text-[25px] font-bold text-white">
                    14,000,000,000
                  </p>
                </div>
              </div>

              {/* RIGHT: Vertical Buttons */}
              <div className="relative grid grid-rows-2 items-stretch">
                <button className="ms-8 my-6 border border-[#262626] bg-[#262626] text-white flex items-center justify-center hover:bg-gray-800 transition">
                  <span
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                    className="tracking-widest font-semibold text-sm"
                  >
                    PSY
                  </span>
                </button>

                <span className="absolute z-[1] left-0 right-px top-[calc(50%-0.75px)] h-px bg-gray-700" />

                <button className="ms-8 my-6 border border-[#262626] bg-[#262626] text-white flex items-center justify-center hover:bg-gray-800 transition">
                  <span
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                    className="tracking-widest font-semibold text-sm"
                  >
                    Phase 1
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What is 16 Psyche Section */}
      <div ref={aboutRef} className="z-30 my-20 max-w-7xl mx-auto scroll-mt-28">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center">
          {/* Left Side: Text Content with Border */}
          <div className="">
            <motion.div
              className="bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Heading */}
              <h2 className="text-2xl md:text-5xl lg:text-[48px] text-center text-white mb-8 uppercase">
                What is 16 Psyche?
              </h2>

              {/* Description Text */}
              <p className="text-gray-300 text-[12px]  leading-relaxed text-center">
                16 Psyche is one of the most unusual objects in our solar system
                a large asteroid composed primarily of metal rather than rock or
                ice. Discovered in 1852, it orbits the Sun between Mars and
                Jupiter in the main asteroid belt and spans roughly 220
                kilometers in diameter. Unlike most asteroids, which are
                mixtures of silicates and carbon-rich material, Psyche contains
                high concentrations of iron and nickel, making it a unique
                window into the early formation of planetary cores.
              </p>
            </motion.div>
          </div>

          {/* Right Side: Asteroid Video */}
          <motion.div
            className="flex justify-center lg:justify-end z-[1]"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <video
              src={AsteroidVideo}
              className="w-full max-w-[900px] md:max-w-[1116px] object-center"
              autoPlay
              loop
              muted
              playsInline
            />
          </motion.div>
        </div>
      </div>

      {/* ================= TOKEN UTILITY SECTION ================= */}
      <div className="token-sec relative z-30 max-w-7xl mx-auto overflow-hidden">
        {/* Background Video for this section */}
        <div className="absolute inset-0 z-0">
          <video
            src={TokenBgVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        <div className="token-card relative z-10">
          {/* Section Header */}
          <div className="pl-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block border-2 border-white p-1"
            >
              <img className="max-w-[204px]" src={tokenlogo} alt="token-logo" />
            </motion.div>
          </div>

          {/* Cards Grid */}
          <div className="grid xl:grid-cols-3 gap-1 lg:gap-2 px-20 py-20">
            {/* ================= CARD 1 ================= */}
            <motion.div
              className="token-con relative border-white rounded-[8px] p-4 lg:p-6 flex flex-col justify-between overflow-hidden transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative z-10">
                <span className="text-[100px] font-light text-white leading-none block">
                  1
                </span>
                <h3 className="text-2xl text-white my-20 uppercase">
                  Governance Rights
                </h3>
                <p className="text-gray-400 text-[15px] leading-relaxed">
                  Token holders will have voting privileges on significant
                  project decisions, including development strategies and
                  partnership selections.
                </p>
              </div>
            </motion.div>

            {/* ================= CARD 2 ================= */}
            <motion.div
              className="token-con relative  rounded-[8px] p-4 lg:p-6 flex flex-col justify-between overflow-hidden transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative z-10">
                <span className="text-[100px] font-light text-white leading-none block">
                  2
                </span>
                <h3 className="text-2xl text-white my-20 uppercase">
                  Investment Access
                </h3>
                <p className="text-gray-400 text-[15px] leading-relaxed">
                  Holders can invest in future mining operations or share in the
                  successes of 16PsycheToken-related ventures.
                </p>
              </div>
            </motion.div>

            {/* ================= CARD 3 ================= */}
            <motion.div
              className="token-con relative  rounded-[8px] p-4 lg:p-6 flex flex-col justify-between overflow-hidden transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="relative z-10">
                <span className="text-[100px] font-light text-white leading-none block">
                  3
                </span>
                <h3 className="text-2xl text-white my-20 uppercase">Staking</h3>
                <p className="text-gray-400 text-[15px] leading-relaxed">
                  Users can stake their PSY tokens to earn additional tokens as
                  rewards, promoting long term holding and community commitment.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Tokennomics Section */}
      <div
        ref={tokenomicsRef}
        className="z-30 my-20 max-w-7xl mx-auto scroll-mt-28"
      >
        <h2 className="text-[60px] text-center text-white uppercase">
          Tokenomics
        </h2>
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className=""
          >
            <img
              className="w-full p-16"
              src={tokenmainimg}
              alt="roadmap-logo"
            />
          </motion.div>

          <div className="max-w-3xl mx-auto px-6 py-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
              {/* Token Name */}
              <div className="md:col-span-5 border border-white p-[2px]">
                <div className="bg-[#EEF4FF] border border-black h-full py-4 flex items-center justify-center text-black px-4">
                  <p className="text-sm md:text-base lg:text-lg">
                    <span className="font-black uppercase tracking-tight">
                      Token Name
                    </span>
                    <span className="mx-2 text-gray-400">|</span>
                    <span className="font-medium">16Psyche</span>
                  </p>
                </div>
              </div>

              {/* Blockchain Platform */}
              <div className="md:col-span-7 border border-white p-[2px]">
                <div className="bg-[#EEF4FF] border border-black h-full py-4 flex items-center justify-center text-black px-4">
                  <p className="text-sm md:text-base lg:text-lg">
                    <span className="font-black uppercase tracking-tight">
                      Blockchain Platform
                    </span>
                    <span className="mx-2 text-gray-400">|</span>
                    <span className="font-medium">ERC-20 Standard</span>
                  </p>
                </div>
              </div>

              {/* Total Supply */}
              <div className="md:col-span-7 border border-white p-[2px]">
                <div className="bg-[#EEF4FF] border border-black h-full py-4 flex items-center justify-center text-black px-4">
                  <p className="text-sm md:text-base lg:text-lg">
                    <span className="font-black uppercase tracking-tight">
                      Total Supply
                    </span>
                    <span className="mx-2 text-gray-400">|</span>
                    <span className="font-medium">16 billion PSY Tokens</span>
                  </p>
                </div>
              </div>

              {/* Token Symbol */}
              <div className="md:col-span-5 border border-white p-[2px]">
                <div className="bg-[#EEF4FF] border border-black h-full py-4 flex items-center justify-center text-black px-4">
                  <p className="text-sm md:text-base lg:text-lg">
                    <span className="font-black uppercase tracking-tight">
                      Token Symbol
                    </span>
                    <span className="mx-2 text-gray-400">|</span>
                    <span className="font-medium">PSY</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap Section */}
      <div
        ref={roadmapRef}
        className="relative z-30 max-w-7xl mx-auto overflow-hidden pb-10 md:pb-20 mt-20 scroll-mt-28"
      >
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            ref={roadmapVideoRef}
            src={RoadmapstarVideo}
            autoPlay
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Wrapper */}
        <div className="relative z-10 h-full">
          {/* Logo & Section Title */}
          <div className="absolute top-6 left-6 flex flex-col items-start gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="border-2 border-white p-1"
            >
              <img
                className="max-w-[124px] md:max-w-[164px]"
                src={roadmaplogo}
                alt="roadmap-logo"
              />
            </motion.div>
          </div>

          

          {/* DESKTOP VIEW (Paths and Markers) */}
          <div className="hidden md:block w-full relative ">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="w-full pt-20"
            >
              <img
                className="w-full opacity-60 p-16"
                src={roadmapmainimg}
                alt="roadmap-main"
              />
            </motion.div>

            {roadmapItems.map((item, index) => {
              const hoverItem = hoverData.find((h) => h.id === item.id);

              return (
                <motion.div
                  key={index}
                  className="absolute flex flex-col items-center"
                  style={{ top: item.top, left: item.left }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                >
                  {/* Marker Box */}
                  <div className="bg-white text-black font-black px-3 py-1.5 rounded-[2px] text-base shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                    {item.id}
                  </div>

                  {/* Connector Line */}
                  <div className="w-[1px] h-10 lg:h-14 bg-gradient-to-b from-white to-transparent opacity-80" />

                  {/* Label Box */}
                  <div className="group relative border border-white/40 backdrop-blur-md px-6 py-3 rounded-[4px] min-w-[220px] text-center shadow-xl transition-all duration-300 cursor-pointer hover:bg-white">
                    {/* Title */}
                    <p className="text-white text-sm lg:text-base font-medium tracking-wide transition-colors duration-300 group-hover:text-black">
                      {item.title}
                    </p>

                    {/* Hover Content */}
                    {hoverItem && (
                      <div
                        className="absolute left-1/2 -translate-x-1/2 top-full mt-4
      w-full rounded-lg border border-white/30
      backdrop-blur-md p-4

      opacity-0 translate-y-2 scale-95
      pointer-events-none
      transition-all duration-300 ease-out
      group-hover:opacity-100
      group-hover:translate-y-0
      group-hover:scale-100
      group-hover:pointer-events-auto"
                      >
                        <ul className="list-disc space-y-1 text-justify">
                          {hoverItem.description
                            .split("\n")
                            .filter(Boolean)
                            .map((line, i) => (
                              <li key={i} className="text-white text-[10px]">
                                {line}
                              </li>
                            ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* MOBILE VIEW (Vertical Flow) */}
          <div className="md:hidden pt-24 px-6 pb-20 relative z-20">
            <div className="space-y-10">
              {roadmapmobileItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex gap-5"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  {/* LEFT NUMBER + LINE */}
                  <div className="flex flex-col items-center">
                    <div className="bg-white text-black h-10 w-10 flex items-center justify-center rounded-md text-sm shrink-0">
                      {item.id}
                    </div>

                    {index !== roadmapmobileItems.length - 5 && (
                      <div className="w-[1px] flex-1 bg-gradient-to-b from-white/60 to-transparent my-2" />
                    )}
                  </div>

                  {/* CONTENT */}
                  <div className="flex-1 pb-6 border-b border-white/15">
                    <h4 className="text-white text-base">{item.title}</h4>

                    <p className="text-white/70 text-xs">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      

      {/* Future of Resources Section */}
      <section className="relative z-30 py-24 px-6 flex items-center justify-center">
        {/* Background Image Layer */}
        <div
          className="absolute inset-0 z-0 pointer-events-none w-full"
          style={{
            backgroundImage: `url(${roadmapStarImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Bottom Gradient */}
          <div className="absolute left-0 right-0 top-0 h-24 md:h-32 bg-[linear-gradient(360deg,rgba(0,0,0,0)_0%,#000_65.87%)]" />

        <div className="relative z-10 text-center">
          <div className="bg-[#000000] max-w-[787px] m-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-[56px] text-white uppercase leading-tight"
            >
              The Future of Resources
              <br />
              Lies Beyond Earth
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[#F0F0F0] max-w-2xl mx-auto text-sm md:text-base m-6 leading-relaxed"
            >
              As Earth's resources face growing pressure, space offers a
              sustainable path forward one that enables progress without
              destruction
            </motion.p>
          </div>

          {/* Top 3 Cards Row */}
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
            {resourceData.slice(0, 3).map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-black/40 border border-white/20 rounded-xl p-8 backdrop-blur-sm hover:border-white/40 transition-all group"
              >
                <h3 className="text-white text-xl md:text-2xl mb-4 uppercase tracking-wide group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom 2 Cards Row (Centered) */}
          <div className=" flex flex-wrap justify-center gap-4">
            {resourceData.slice(3).map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 3) * 0.1 }}
                className="bg-black/40 border border-white/20 rounded-xl p-8 backdrop-blur-sm hover:border-white/40 transition-all group w-full md:max-w-[calc(50%-12px)] lg:max-w-[420px]"
              >
                <h3 className="text-white text-xl md:text-2xl mb-4 uppercase tracking-wide group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <div ref={faqsRef} className="z-30 px-6 max-w-7xl mx-auto scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT: Video Background and Heading */}
          <div className="relative min-h-[300px] md:min-h-[500px] flex items-center justify-center overflow-hiddengroup">
            <video
              src={FaqVideo}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
            />
            <div className="absolute inset-0 bg-black/40" />
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10 text-7xl md:text-[250px] lg:text-[180px] text-white tracking-widest uppercase"
            >
              FAQs
            </motion.h1>
          </div>

          {/* RIGHT: Accordion Content */}
          <div className="space-y-4">
            {faqData.map((faq) => (
              <div
                key={faq.id}
                className="border border-white/20 rounded-lg overflow-hidden transition-all duration-300 hover:border-white/40"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full h-[66px] px-6 text-left flex items-center justify-between bg-black/40 backdrop-blur-md group"
                >
                  <span className="text-white text-sm md:text-base">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{
                      rotate: activeFaq === faq.id ? 144 : 0,
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      stroke="white"
                      strokeWidth="2"
                      fill={activeFaq === faq.id ? "white" : "none"} // ⭐ key line
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </motion.span>
                </button>

                <AnimatePresence>
                  {activeFaq === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 text-gray-400 text-sm md:text-base leading-relaxed border-white/10 bg-black/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Beyond Our Planet Earth Section */}
        <div className="py-10 px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            {/* LEFT: Video */}
            <div className="relative aspect-video overflow-hidden rounded-2xl shadow-2xl shadow-white/5">
              <video
                src={EarthlastVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent" />
            </div>

            {/* RIGHT: Content */}
            <div className="text-center">
              <motion.h2
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-6xl lg:text-[40px] text-white uppercase leading-tight mb-2"
              >
                Beyond Our Planet Earth
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-[#F0F0F0] text-sm md:text-base lg:text-[12px] lg:mx-0 mb-10"
              >
                Embark on a pivotal journey beyond the confines of our planet,
                as we aim to explore and unlock the untapped resources of
                celestial bodies to transform the future of energy and
                innovation.
              </motion.p>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-white/40 text-white rounded-lg hover:bg-white hover:text-black hover:border-white transition-all duration-300"
              >
                <span className="font-medium">Join Pre-Sale</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                  />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
