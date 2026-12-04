
const navigation = [
  { name: "Home", href: "/" },
  { name: "All Services", href: "/AllServices" },
  { name: "Repairs", href: "/Repairs" },
  { name: "Software", href: "/Software" },
  { name: "Store", href: "/Store" },
  { name: "About", href: "/About" },
  { name: "Socials", href: "/Socials" },
  { name: "Contact", href: "/Contact" },
  { name: "Support", href: "/Support" },
];

export default function PrivacyPolicy() {
  return (
    <main>
      {/* HEADER / BANNER */}
      <header className="site-header">
        <div className="brand">
          <a href="/" aria-label="Go to homepage">
            <img
              src="/img/DCF_logo.png"
              alt="DCF Tech Service logo"
              className="site-logo"
            />
          </a>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className="navigation">
        <div
          className="navigation__links"
          style={{
            paddingLeft: "25px",
            paddingRight: "25px",
          }}
        >
          {navigation.map((item) => (
            <a key={item.name} href={item.href}>
              {item.name}
            </a>
          ))}
        </div>
      </nav>

      {/* PRIVACY POLICY CONTENT */}
      <div className="policy-page">
        <div className="policy-page__content">

          <h1>Privacy Policy</h1>
          <p className="policy-page__updated">
            Last updated: 4 December 2026
          </p>

          <p>
            DCF Tech Service respects your privacy and is committed to
            protecting the personal information you provide when using
            our website or contacting us about our services.
          </p>

          <p>
            This Privacy Policy explains what information we collect,
            how we use it, who we share it with and the rights you have
            regarding your personal information.
          </p>

          <h2>1. Who We Are</h2>

          <p>
            This website is operated by DCF Tech Service, a sole trader
            business providing technology repairs, software support
            and related technical services.
          </p>

          <p>
            For questions about this Privacy Policy or how your
            information is handled, contact us at:
          </p>

          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:dcftechservice@gmail.com">
              dcftechservice@gmail.com
            </a>
          </p>

          <h2>2. Information We Collect</h2>

          <p>
            When you use our website or contact us, we may collect
            the following information:
          </p>

          <ul>
            <li>Your name.</li>
            <li>Your email address.</li>
            <li>Your telephone number, if provided.</li>
            <li>The type of device or equipment you need help with.</li>
            <li>Details about repairs, software problems or other enquiries.</li>
            <li>Any additional information you choose to provide.</li>
          </ul>

          <p>
            We may also receive basic technical information when you
            visit the website, such as your IP address, browser type,
            device information and information contained in security
            or server logs.
          </p>

          <h2>3. How We Collect Your Information</h2>

          <p>We collect information when you:</p>

          <ul>
            <li>Submit a repair request.</li>
            <li>Submit a software support enquiry.</li>
            <li>Submit a general service request.</li>
            <li>Use the website's support form.</li>
            <li>Contact us directly by email or telephone.</li>
            <li>
              Browse our website, where technical information may be
              collected by hosting and security services.
            </li>
          </ul>

          <h2>4. How We Use Your Information</h2>

          <p>
            We use the information you provide for legitimate business
            purposes, including:
          </p>

          <ul>
            <li>Responding to questions and enquiries.</li>
            <li>Providing repair estimates and service information.</li>
            <li>Assessing and arranging requested repairs or services.</li>
            <li>Contacting you about your request or repair.</li>
            <li>Providing customer support.</li>
            <li>Keeping appropriate business records.</li>
            <li>Protecting the website against spam, misuse and security threats.</li>
          </ul>

          <p>
            We do not use information submitted through our forms
            for unsolicited marketing.
          </p>

          <h2>5. Our Lawful Basis for Processing</h2>

          <p>
            Where UK data protection law applies, we rely on the
            following lawful bases where appropriate:
          </p>

          <ul>
            <li>
              <strong>Steps before entering a contract:</strong>{" "}
              To respond to service enquiries, provide estimates and
              take steps requested by you before agreeing to provide
              a service.
            </li>
            <li>
              <strong>Contract:</strong>{" "}
              To provide services you have requested and fulfil our
              agreed responsibilities.
            </li>
            <li>
              <strong>Legitimate interests:</strong>{" "}
              To manage enquiries, maintain business records, protect
              our website and operate our business, where these
              interests do not override your rights.
            </li>
            <li>
              <strong>Legal obligation:</strong>{" "}
              Where we need to retain or disclose information to
              comply with applicable laws.
            </li>
          </ul>

          <h2>6. Who We Share Your Information With</h2>

          <p>
            We do not sell or rent your personal information.
            However, certain service providers help us operate
            the website and handle enquiries.
          </p>

          <p>These include:</p>

          <ul>
            <li>
              <strong>Web3Forms:</strong>{" "}
              Our website forms use Web3Forms to process submissions
              and forward them to our business email address.
            </li>
            <li>
              <strong>Cloudflare:</strong>{" "}
              Provides website hosting, DNS, content delivery and
              security services. It may process technical information
              to deliver and protect the website.
            </li>
            <li>
              <strong>Google:</strong>{" "}
              Our business email account is provided by Gmail. Google
              processes messages delivered to that account.
            </li>
          </ul>

          <p>
            These providers process information as necessary to
            provide their services. Their own privacy policies and
            data protection arrangements also apply.
          </p>

          <h2>7. International Data Transfers</h2>

          <p>
            Some of the service providers used by this website may
            process information outside the United Kingdom.
            For example, Web3Forms states that its infrastructure
            includes servers in the United States and service
            providers in other countries.
          </p>

          <p>
            Where personal information is transferred internationally,
            the relevant service provider is responsible for applying
            appropriate transfer safeguards where required by
            applicable data protection law.
          </p>

          <h2>8. How Long We Keep Your Information</h2>

          <p>
            We only keep personal information for as long as it is
            reasonably necessary for the purpose for which it was
            collected, including handling your enquiry, providing
            services, maintaining appropriate business records and
            meeting legal requirements.
          </p>

          <p>
            The length of time information is kept will depend on
            the nature of the enquiry, whether a service is provided
            and any applicable legal record-keeping requirements.
            When information is no longer needed, we will take
            reasonable steps to securely delete it.
          </p>

          <p>
            Third-party providers may have their own retention
            periods for information they process. Please refer to
            their privacy information for further details.
          </p>

          <h2>9. Cookies and Website Tracking</h2>

          <p>
            We do not currently use Google Analytics, advertising
            trackers or other additional visitor analytics services.
          </p>

          <p>
            Our hosting and security providers may use essential
            technical cookies or similar technologies where needed
            to operate, secure or protect the website.
          </p>

          <p>
            For more information, please see our{" "}
            <a href="/CookiePolicy">Cookie Policy</a>.
          </p>

          <h2>10. Keeping Your Information Secure</h2>

          <p>
            We take reasonable steps to protect personal information
            against unauthorised access, loss, misuse, alteration
            or disclosure.
          </p>

          <p>
            However, no method of transmitting or storing information
            electronically can be guaranteed to be completely secure.
          </p>

          <h2>11. Your Data Protection Rights</h2>

          <p>
            Depending on the circumstances and the applicable law,
            you may have the right to:
          </p>

          <ul>
            <li>Request access to the personal information we hold about you.</li>
            <li>Ask us to correct inaccurate or incomplete information.</li>
            <li>Request the deletion of your personal information.</li>
            <li>Ask us to restrict how we use your information.</li>
            <li>Object to certain types of processing.</li>
            <li>Request a copy of certain information in a portable format.</li>
            <li>Withdraw consent where processing is based on your consent.</li>
          </ul>

          <p>
            These rights are subject to applicable legal conditions
            and exemptions.
          </p>

          <p>
            To make a request, contact us at{" "}
            <a href="mailto:dcftechservice@gmail.com">
              dcftechservice@gmail.com
            </a>.
          </p>

          <h2>12. Complaints</h2>

          <p>
            If you have concerns about how your personal information
            is being handled, please contact us first so we can
            try to resolve the issue.
          </p>

          <p>
            If you are in the United Kingdom and remain unhappy,
            you can raise a complaint with the Information
            Commissioner's Office (ICO).
          </p>

          <p>
            <a
              href="https://ico.org.uk/make-a-complaint/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit the ICO complaints website
            </a>
          </p>

          <h2>13. Links to Other Websites</h2>

          <p>
            Our website may contain links to external websites
            and social media platforms. We are not responsible
            for the privacy practices or content of those websites.
            You should review their privacy policies when visiting them.
          </p>

          <h2>14. Changes to This Privacy Policy</h2>

          <p>
            We may update this Privacy Policy from time to time
            to reflect changes to our website, services or
            legal requirements.
          </p>

          <p>
            Any updates will be published on this page, with
            the updated date shown at the top.
          </p>

          <h2>15. Contact Us</h2>

          <p>
            If you have any questions about this Privacy Policy
            or how your personal information is handled, please
            contact DCF Tech Service:
          </p>

          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:dcftechservice@gmail.com">
              dcftechservice@gmail.com
            </a>
          </p>

        </div>
      </div>
    </main>
  );
}
