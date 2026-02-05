import React, { useEffect } from "react";

import { motion } from "framer-motion";

const TermsCondition = () => {
  // Ensure we start at the top of the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-black min-h-screen text-white">

      <main className="p-4 mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl uppercase tracking-tight text-center">
            TERMS OF SERVICE FOR 16 PSYCHE
            <p className="text-sm mt-2">EFFECTIVE DATE: JANUARY 15, 2026</p>
          </h1>

          <div className="space-y-8 text-gray-300 leading-relaxed text-sm md:text-base mt-4">
            <section>
              <p>
                Welcome to 16 Psyche ("we," "us," or "our"), operated by
                16PsycheToken LLC, a limited liability company registered in the
                state of Florida. By accessing or using our website and services
                (collectively referred to as the “Website” or
                "16PsycheAsteroid"), you agree to comply with and be bound by
                these Terms of Service ("Terms"). If you do not agree to these
                Terms, please do not use our website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                1. Acceptance of Terms
              </h2>
              <p>
                By using the Website, you affirm that you are at least 18 years
                old and have the legal capacity to enter into this agreement. If
                you are using the Website on behalf of an organization, you
                represent that you have authority to bind that organization to
                these Terms. If you are under the age of 18, you may not use the
                Website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                2. Changes to Terms
              </h2>
              <p>
                We may update these Terms from time to time. We will notify you
                of any significant changes by posting the new terms on our
                website with a new effective date. Your continued use of the
                Website following any changes constitutes your acceptance of the
                revised Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                3. Services Provided
              </h2>

              <p>
                16 Psyche provides a platform for individuals to engage in
                activities related to the study and exploration of Asteroid 16
                Psyche and the associated 16Psyche token. Our services may
                include information sharing, research coordination, and
                community participation in scientific endeavors.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                4. User Accounts
              </h2>

              <p>
                To access certain features of the Website, you may need to
                create an account. You agree to provide accurate, current, and
                complete information during the registration process and to
                update such information to keep it accurate, current, and
                complete.
              </p>

              <p>
                You are solely responsible for maintaining the confidentiality
                of your account credentials and for all activities that occur
                under your account. You must notify us immediately of any
                unauthorized use of your account or any other breach of
                security.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                5. Sharing of Information
              </h2>
              <div className="space-y-4">
                <p className="font-medium text-white">
                  You agree not to engage in any of the following prohibited
                  activities:
                </p>
                <ul className="list-disc list-inside space-y-3">
                  <li>
                    <span>
                      Using the Website for any unlawful purpose or any purpose
                      that could violate any applicable laws or regulations.
                    </span>
                  </li>

                  <li>
                    <span>
                      Impersonating any person or entity or misrepresenting your
                      affiliation with any person or entity.
                    </span>
                  </li>

                  <li>
                    <span>
                      Attempting to circumvent any security features of the
                      Website or interfering with the proper working of the
                      Website.
                    </span>
                  </li>

                  <li>
                    <span>
                      Transmitting any content that is harmful, abusive,
                      harassing, defamatory, obscene, vulgar, or otherwise
                      objectionable.
                    </span>
                  </li>

                  <li>
                    <span>
                      Collecting or harvesting personal data from any users or
                      attempting to gain unauthorized access to other computer
                      systems.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                6. Intellectual Property
              </h2>
              <div className="space-y-4">
                <p>
                  All content on the Website, including text, graphics, logos,
                  and software ("Content"), is the property of 16 Psyche or its
                  licensors and is protected by copyright, trademark, and other
                  intellectual property laws. You may not reproduce, distribute,
                  modify, or create derivative works based on any Content
                  without our prior written consent.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                7. Disclaimer of Warranties
              </h2>
              <div className="space-y-4">
                <p>
                  16 Psyche provides the Website on an "as-is" and
                  "as-available" basis. We make no representations or warranties
                  of any kind, express or implied, regarding the operation of
                  the Website or the information, content, materials, or
                  products included therein. To the fullest extent permissible
                  by law, we disclaim all warranties, express or implied,
                  including, but not limited to, implied warranties of
                  merchantability and fitness for a particular purpose.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                8. Limitation of Liability
              </h2>
              <div className="space-y-4">
                <p>
                  To the fullest extent permitted by law, 16 Psyche shall not be
                  liable for any direct, indirect, incidental, special,
                  consequential, or punitive damages, including loss of profits,
                  data, or use, arising out of or related to the use or
                  inability to use the Website, even if we had been advised of
                  the possibility of such damages.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                9. Indemnification
              </h2>
              <div className="space-y-4">
                <p>
                  You agree to indemnify and hold harmless 16 Psyche, its
                  affiliates, and their respective officers, directors,
                  employees, and agents from any claims, losses, liabilities,
                  damages, costs, or expenses (including reasonable attorneys'
                  fees) arising out of or related to your use of the Website,
                  your violation of these Terms, or your violation of any rights
                  of another party.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                10. Governing Law
              </h2>
              <div className="space-y-4">
                <p>
                  These Terms shall be governed by and construed in accordance
                  with the laws of the state of Florida, without regard to its
                  conflict of law principles.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                11. Dispute Resolution
              </h2>
              <div className="space-y-4">
                <p>
                  Any dispute arising from these Terms or your use of the
                  Website shall be resolved through binding arbitration in
                  accordance with the rules of an arbitration authority chosen
                  by us. You waive any right to a jury trial or class action in
                  connection with any dispute.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                12. Termination
              </h2>
              <div className="space-y-4">
                <p>
                  We reserve the right to terminate your access to the Website
                  at our discretion, without notice, for conduct that we believe
                  violates these Terms or is harmful to other users of the
                  Website, us, or third parties, or for any other reason.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                13. Contact Information
              </h2>
              <div className="space-y-4">
                <p>
                  For questionsabout theseTerms, please contact us at{" "}
                  <a
                     href="mailto:info@16psyshtoken.com"
                      className="text-blue-500"
                  >
                    info@16psyshtoken.com 
                  </a>

                </p>
              </div>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default TermsCondition;
