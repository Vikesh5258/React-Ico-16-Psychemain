import React, { useEffect } from "react";

import { motion } from "framer-motion";

const RiskDisclosures = () => {
  // Ensure we start at the top of the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-black min-h-screen text-white">

      <main className="p-4 mt-25">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl uppercase tracking-tight text-center">
            16 PSYCHE RISK DISCLOSURE STATEMENT
            <p className="text-sm mt-2">EFFECTIVE DATE: JANUARY 15, 2026</p>
          </h1>

          <div className="space-y-8 text-gray-300 leading-relaxed text-sm md:text-base mt-4">
            <section>
              <p>
                This document outlines the potential risks associated with
                participating in the 16 Psyche project, operated by
                16PsycheToken LLC ("we," "us," or "our"). By engaging with our
                services through the 16PsycheAsteroid website (the "Website"),
                you acknowledge and accept the potential risks outlined below
                related to governance, personal information disclosure, and
                operational functionality.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                1. Limited Operating History
              </h2>
              <p>
                As a recently established entity, 16PsycheToken LLC has a
                limited operational history. Users should be cognizant of the
                fact that, similar to other nascent projects, we may encounter
                challenges common among emerging organizations, which could
                impact our stability and long-term success.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                2. Restricted Governance Rights
              </h2>
              <p>
                The governance rights conferred by the 16Psyche tokens are
                specifically related to decisions regarding the 16Psyche
                governance protocol ("the Protocol"). These rights come with
                inherent limitations and do not encompass control over the
                operations of 16PsycheToken LLC or its affiliates. We retain the
                discretion to decline the implementation of proposals that pose
                substantial legal or security risks.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                3. Nature of Information Collected
              </h2>

              <p>
                To deliver our services and enhance user experience on
                16PsycheAsteroid, we collect various types of personal
                information. This may include your name, email address, wallet
                address, and other identifiers as stated in our Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                4. Potential for Additional Token Issuance
              </h2>

              <p>
                16PsycheToken LLC reserves the right to issue new tokens in the
                future. Such actions may affect the value of existing tokens by
                creating potential dilution. Users should not expect any rights
                concerning future token issuances or benefits derived from them.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                5. Risk of Insufficient Engagement
              </h2>
              <div className="space-y-4">
                <p>
                  Active participation in the 16 Psyche project is crucial for
                  its sustainability. A decline in user involvement could
                  adversely affect operational capacity, funding availability,
                  and overall project viability.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                6. Token Upgrade Vulnerabilities
              </h2>
              <div className="space-y-4">
                <p>
                  The 16Psyche token may undergo upgrades, which could lead to
                  modifications in its operational features. Users who choose
                  not to engage with these upgrades may lose access to certain
                  functionalities, which could lead to potential confusion or
                  dissatisfaction.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                7. Indemnity Responsibilities
              </h2>
              <div className="space-y-4">
                <p>
                  By participating in the 16 Psyche project, users may accept
                  indemnity responsibilities, meaning they could be held liable
                  for legal issues arising from their use of the tokens or
                  engagement with the Protocol. This introduces a risk of
                  unexpected legal consequences for users.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                8. Conflicts of Interest in Director Compensation
              </h2>
              <div className="space-y-4">
                <p>
                  The compensation structures for directors and key personnel
                  could lead to conflicts of interest. Decisions made by these
                  individuals may not always align with the best interests of
                  the token holders, potentially impacting user trust in the
                  governance of the project.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                9. Regulatory Landscape Changes
              </h2>
              <div className="space-y-4">
                <p>
                  The legal environment surrounding digital assets and
                  cryptocurrencies is subject to rapid evolution. Changes in
                  laws and regulations may introduce new requirements that could
                  affect the functionality, governance, and overall operational
                  capabilities of the 16 Psyche project.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                10. Reliance on External Services
              </h2>
              <div className="space-y-4">
                <p>
                  Certain features of the 16Psyche protocol may depend upon
                  third-party services for execution. Users should be aware that
                  disruptions to these services might limit access to critical
                  functionalities or impact project operations.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                11. Public Sharing Risks
              </h2>
              <div className="space-y-4">
                <p>
                  Users should exercise caution when sharing personal
                  information in open forums associated with 16PsycheAsteroid,
                  as this data can be accessed and misused by others, thus
                  increasing exposure to potential risks.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                12. Unanticipated Developments
              </h2>
              <div className="space-y-4">
                <p>
                  Users should stay vigilant regarding potential unforeseen
                  risks that could emerge as the project evolves. The dynamic
                  nature of the digital landscape may present new challenges
                  that are not explicitly outlined in this document.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                13. Financial Sustainability Risks
              </h2>
              <div className="space-y-4">
                <p>
                  The long-term viability of the 16 Psyche project relies on
                  user engagement and economic stability. If market conditions
                  fluctuate, or if participation dwindles, the operational
                  capacity and success of the project may be jeopardized.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                14. Security Breach Vulnerabilities
              </h2>
              <div className="space-y-4">
                <p>
                  As a digital asset project, 16 Psyche faces security threats,
                  including potential hacking attempts or data breaches. Such
                  incidents could lead to the loss of tokens, personal data, or
                  compromise the operational integrity of the protocol.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                15. Token Compatibility Risks
              </h2>
              <div className="space-y-4">
                <p>
                  In order to participate in the 16Psyche ecosystem, users must
                  utilize compatible wallets and technologies. Users must be
                  meticulous in ensuring that they input accurate wallet
                  addresses, as mistakes may lead to permanent loss of tokens or
                  access.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                16. Market Adoption and Interest Fluctuations
              </h2>
              <div className="space-y-4">
                <p>
                  The success of the 16 Psyche protocol is contingent upon
                  widespread adoption by users. If there is insufficient
                  interest, or if competing platforms gain traction, the growth
                  and relevance of the project may be hindered.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                17. Conclusion
              </h2>
              <div className="space-y-4">
                <p>
                  By engaging with 16PsycheAsteroid, you acknowledge the risks
                  associated with participation and the disclosure of personal
                  information. We encourage you to seek independent legal advice
                  to fully understand your rights and obligations within the
                  framework of the 16 Psyche project.
                </p>
              </div>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default RiskDisclosures;
