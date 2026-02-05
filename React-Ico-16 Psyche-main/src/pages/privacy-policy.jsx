import React, { useEffect } from "react";
import Header from "../components/landing/landing-header";
import Footer from "../components/landing/landing-footer";

import { motion } from "framer-motion";

const PrivacyPolicy = () => {
  // Ensure we start at the top of the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Simple header for policy page or use existing with restricted functionality */}
      {/* <Header isStatic={true} /> */}

      <main className="p-4 mt-25">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl uppercase tracking-tight text-center">
            PRIVACY POLICY FOR 16 PSYCHE
            <p className="text-sm mt-2">EFFECTIVE DATE: JANUARY 15, 2026</p>
          </h1>

          <div className="space-y-8 text-gray-300 leading-relaxed text-sm md:text-base mt-4">
            <section>
              <p>
                This Privacy Policy ("Policy") outlines how 16 Psyche, operated
                by 16PsycheToken LLC, a limited liability company registered in
                the state of Florida ("we," "us," or "our"), collects,
                processes, and protects your personal information when you
                access or use our website and services (collectively referred to
                as the "Website," herein referred to as "16PsycheAsteroid"). By
                using 16PsycheAsteroid, you acknowledge that you have read and
                agree to the terms outlined in this Policy. If you have any
                questions or concerns regarding this Policy, please contact us
                at{" "}
                <a className="text-blue-500" href="info@16psychetoken.com">
                  info@16psychetoken.com
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                1. Acceptance of Terms
              </h2>
              <p>
                By interacting with our Website and providing any personal
                information, you consent to our collection, use, and sharing of
                your personal data as outlined in this Policy. If you do not
                agree with these terms, we strongly advise you to refrain from
                using our Website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                2. Information We Collect
              </h2>
              <p>
                We may gather various types of personal information based on
                your interactions with us, which may include:
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                Information You Provide:
              </h2>

              <div className="space-y-4">
                <ul className="list-disc list-inside space-y-3">
                  <li>
                    <span className="font-medium text-white">
                      Communication Information:
                    </span>
                    <p className="mt-4">
                      When you contact us through feedback forms or inquiries,
                      we may collect your name, email address, wallet address,
                      and any information you include in your message.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Voluntary Information:
                    </span>
                    <p className="mt-4">
                      You may provide additional information such as
                      preferences, demographic details, or feedback. You are
                      solely responsible for this data.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Automatically Collected Information:
                    </span>
                    <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                      <li>
                        <span className="font-medium text-white">
                          Technical Data:
                        </span>{" "}
                        Device type, operating system, browser, and screen
                        resolution.
                      </li>
                      <li>
                        <span className="font-medium text-white">
                          Usage Data:
                        </span>{" "}
                        Pages visited, timestamps, interactions, and search
                        queries.
                      </li>
                    </ul>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Data from Third Parties:
                    </span>{" "}
                    <p className="mt-4">
                      Information received from partners or service providers
                      related to your interaction with our services.
                    </p>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                3. Purpose of Information Use
              </h2>
              <div className="space-y-4">
                <p>
                  The information we collect serves multiple purposes,
                  including:
                </p>
                <ul className="list-disc list-inside space-y-3">
                  <li>
                    <span className="font-medium text-white">
                      Service Delivery and Communication:
                    </span>
                    <p className="mt-4">
                      To provide our services, respond to your inquiries, and
                      keep you informed about significant updates related to
                      16Psyche and the 16Psyche token.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Website Management and Enhancement:
                    </span>
                    <p className="mt-4">
                      To operate, maintain, and improve the functionality of our
                      Website, ensuring it meets user needs while conducting
                      necessary technical maintenance and implementing security
                      measures.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Compliance and Integrity:
                    </span>
                    <p className="mt-4">
                      To comply with legal requirements, enforce our terms of
                      service, and protect against potential security risks.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Research and Development:
                    </span>{" "}
                    <p className="mt-4">
                      To conduct analyses that advance our scientific goals
                      related to the study of Asteroid 16 Psyche.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Data Protection:
                    </span>{" "}
                    <p className="mt-4">
                      To manage risks and ensure ongoing security against
                      unauthorized access or data breaches.
                    </p>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                4. Sharing of Information
              </h2>
              <div className="space-y-4">
                <p>
                  Your personal information may be shared per this Policy and
                  for the purposes stated, including:
                </p>
                <ul className="list-disc list-inside space-y-3">
                  <li>
                    <span className="font-medium text-white">
                      Affiliated Entities:
                    </span>
                    <p className="mt-4">
                      We may share data with our subsidiaries and affiliated
                      organizations for operational purposes.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Professional Advisors:
                    </span>
                    <p className="mt-4">
                      We may disclose your information to professional advisors
                      for audits, compliance, or strategic purposes.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      - Service Providers:
                    </span>
                    <p className="mt-4">
                      Your personal data may be shared with third-party service
                      providers assisting in our operations (e.g., analytics,
                      marketing, or IT services). These parties are bound to
                      process your data according to our instructions and are
                      obligated to protect such data.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Legal Compliance:
                    </span>{" "}
                    <p className="mt-4">
                      We may disclose your personal information when required by
                      law, in response to lawful requests by public authorities,
                      or to protect the rights and safety of 16 Psyche, our
                      users, or others.
                    </p>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                5. Third-Party Websites
              </h2>
              <div className="space-y-4">
                <p>
                  The Website may contain links to third-party websites or
                  services. Once you leave 16PsycheAsteroid, the data protection
                  practices of those parties will apply. We encourage you to
                  review their respective privacy policies to understand how
                  they handle your information.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                6. Use of Cookies
              </h2>
              <div className="space-y-4">
                <p>
                  We employ cookies and similar tracking technologies to enhance
                  the functionality and performance of our Website. Cookies are
                  small data files placed on your device that help us understand
                  how our Website is used and improve user experience. You can
                  manage your cookie preferences through your browser settings.
                  However, please note that blocking cookies may affect your
                  access to certain features of the Website.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                7. Data Security Measures
              </h2>
              <div className="space-y-4">
                <p>
                  We implement robust administrative, technical, and physical
                  safeguards to protect your personal information from
                  unauthorized access or misuse. These measures include:
                </p>
                <ul className="list-disc list-inside space-y-3">
                  <li>
                    <span className="font-medium text-white">Encryption:</span>
                    <p className="mt-4">
                      Sensitive information, including personal and financial
                      data, is encrypted during transmission to safeguard it
                      from unauthorized access.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Controlled Access:
                    </span>
                    <p className="mt-4">
                      Access to personal information is restricted to authorized
                      personnel who require it to perform their job functions.
                    </p>
                  </li>

                  <li>
                    <span className="font-medium text-white">
                      Regular Security Audits:
                    </span>
                    <p className="mt-4">
                      We conduct routine assessments and audits of our security
                      practices to identify vulnerabilities and strengthen our
                      overall data protection measures.
                    </p>
                  </li>
                  <p>
                    Please be aware that no method of transmission over the
                    internet or electronic storage guarantees absolute security.
                  </p>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                8. Data Retention Policy
              </h2>
              <div className="space-y-4">
                <p>
                  We retain your personal information only for as long as
                  necessary to fulfill the purposes outlined in this Policy or
                  as legally required. If you request deletion of your
                  information, we will comply with applicable regulations while
                  retaining certain data for compliance, legal, or regulatory
                  obligations.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                9. Your Rights
              </h2>
              <div className="space-y-4">
                <p>
                  Depending on your jurisdiction, you may have certain rights
                  concerning your personal data, including:
                </p>
                <ul className="list-disc list-inside space-y-3">
                  <li>The right to access your data.</li>

                  <li>
                    The right to correct inaccurate or incomplete information.
                  </li>

                  <li>
                    The right to request the deletion of your information.
                  </li>
                  <li>The right to limit the processing of your data.</li>
                  <p>
                    To exercise any of these rights, please contact us at{" "}
                    <a href="info@16psychetoken.com">
                      (info@16psychetoken.com)
                    </a>{" "}
                    and we will assist you accordingly.
                  </p>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                10. International Data Transfers
              </h2>
              <div className="space-y-4">
                <p>
                  Your personal information may be processed and stored in
                  jurisdictions outside of your home country. We ensure that any
                  transfers comply with applicable legal requirements and that
                  appropriate safeguards are in place to protect your data.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                11. Children’s Privacy Protection
              </h2>
              <div className="space-y-4">
                <p>
                  The Website is not intended for individuals under the age of
                  18, and we do not knowingly collect personal information from
                  children. If you are a guardian and believe we have collected
                  such information, please contact us for immediate removal.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                12. Amendments to This Privacy Policy
              </h2>
              <div className="space-y-4">
                <p>
                  We may revise this Privacy Policy periodically to reflect
                  changes in our practices or for operational, legal, or
                  regulatory reasons. We encourage you to review it regularly to
                  stay informed about how we protect your information.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                13. Contact Information
              </h2>
              <div className="space-y-4">
                <p>
                  For questions or concerns regarding this Privacy Policy or our
                  handling of your personal data, please reach us at
                  info@16psychetoken.com
                </p>
              </div>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
