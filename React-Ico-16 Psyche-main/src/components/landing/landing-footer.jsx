import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import contactimg from "./../../assets/images/contact-img.png";
import { FaXTwitter, FaDiscord } from "react-icons/fa6";

const Footer = () => {
  const [openContact, setOpenContact] = useState(false);
  const navigate = useNavigate();
  //   {
  //     name: "X",
  //     url: "https://x.com/16psyche778794?s=21",
  //     icon: (
  //       <svg
  //         className="w-5 h-5 text-white"
  //         fill="currentColor"
  //         viewBox="0 0 24 24"
  //       >
  //         <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.494h2.039L6.486 3.24H4.298l13.311 17.407z" />
  //       </svg>
  //     ),
  //   },
  //   {
  //     name: "Discord",
  //     url: "https://discord.gg/aGKkcKq5",
  //     icon: (
  //       <svg
  //         className="w-5 h-5"
  //         fill="currentColor"
  //         viewBox="0 0 24 24"
  //       >
  //         <path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495a18.2672 18.2672 0 0 0-5.4872 0c-.1636-.3847-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.3198 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561 19.9 19.9 0 0 0 5.993 3.03.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1063 13.1072 13.1072 0 0 1-1.8722-.8923.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7937 8.1806 1.7937 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.0991.246.1981.3718.2914a.077.077 0 0 1-.0066.1277 12.299 12.299 0 0 1-1.8732.8923.0766.0766 0 0 0-.0407.1063c.3604.6989.7719 1.3638 1.225 1.9942a.0765.0765 0 0 0 .0842.0286 19.8392 19.8392 0 0 0 6.0023-3.03.077.077 0 0 0 .0313-.0561c.5004-5.177-.8385-9.6738-3.5485-13.6604a.061.061 0 0 0-.0312-.0306z" />
  //       </svg>
  //     ),
  //   },
  // ];

  const socialLinks = [
    {
      name: "X",
      url: "https://x.com/16psyche778794?s=21",
      icon: <FaXTwitter className="w-5 h-5" />,
    },
    {
      name: "Discord",
      url: "https://discord.gg/aGKkcKq5",
      icon: <FaDiscord className="w-5 h-5" />,
    },
  ];

  return (
    <>
      {/* FOOTER */}
      <footer className="footer-bg px-6 py-10 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-y-6">
          {/* LEFT */}
          <div className="flex-1 text-[#FFFFFF80] text-sm text-center md:text-left order-3 md:order-1">
            © 2025 16Psyche. All rights reserved.
          </div>

          {/* CENTER */}
          <div className="flex-1 flex justify-center gap-4 text-xs font-medium order-2">
            <button
              onClick={() => setOpenContact(true)}
              className="text-white hover:opacity-80 transition"
            >
              Contact
            </button>

            <button
              onClick={() => navigate("/privacy-policy")}
              className="text-white hover:opacity-80 transition"
            >
              Privacy Policy
            </button>

            <button
              onClick={() => navigate("/terms-conditions")}
              className="text-white hover:opacity-80 transition"
            >
              Terms & Conditions
            </button>

            <button
              onClick={() => navigate("/risk-disclosure")}
              className="text-white hover:opacity-80 transition"
            >
              Risk Disclosure
            </button>
          </div>

          {/* RIGHT */}
          <div className="flex-1 flex justify-center md:justify-end items-center gap-3 order-1 md:order-3">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-white border border-white p-3 rounded-lg hover:bg-white/10 transition"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* CONTACT MODAL */}
      {openContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="relative w-full max-w-4xl bg-[#0A0A0A] border-2 border-[#EEF4FF] rounded-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">
            {/* FORM */}
            <div className="p-8 text-white">
              <h2 className="text-2xl font-semibold mb-6">Contact Us</h2>

              <form className="space-y-4">
                <div>
                  <label className="text-sm">Name</label>
                  <input
                    className="w-full bg-transparent border border-white/30 rounded-lg px-4 py-3 outline-none focus:border-white"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label className="text-sm">Email</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border border-white/30 rounded-lg px-4 py-3 outline-none focus:border-white"
                    placeholder="Email Address"
                  />
                </div>

                <div>
                  <label className="text-sm">Message</label>
                  <textarea
                    rows="4"
                    className="w-full bg-transparent border border-white/30 rounded-lg px-4 py-3 outline-none focus:border-white"
                    placeholder="Your Message"
                  />
                </div>

                <button className="w-[168px] bg-white text-black py-3 rounded-lg font-medium hover:opacity-90 transition">
                  Send Message
                </button>
              </form>
            </div>

            {/* IMAGE */}
            <div className="hidden md:block">
              <img
                src={contactimg}
                alt="Contact"
                className="w-full h-full object-contain"
              />
            </div>

            {/* CLOSE */}
            <button
              onClick={() => setOpenContact(false)}
              className="absolute top-4 right-4 text-white text-xl hover:opacity-70"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
