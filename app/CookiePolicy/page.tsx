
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

export default function CookiePolicy() {
  return (
    <>
      {/* HEADER AND NAVIGATION */}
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

      {/* COOKIE POLICY CONTENT */}
      <main className="policy-page">
        <div className="policy-page__content">
          <h1>Cookie Policy</h1>
          <p className="policy-page__updated">
            Last updated: 4 December 2026
          </p>

          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies are small text files that websites may store on your
            device when you visit them. They help websites function correctly
            and can remember certain information about your visit.
          </p>

          <h2>2. How We Use Cookies</h2>
          <p>
            DCF Tech Service aims to keep its use of cookies and similar
            technologies to a minimum.
          </p>
          <p>
            We do not currently use cookies for advertising, behavioural
            tracking or website analytics.
          </p>
          <p>
            Our website hosting provider, Cloudflare, may use essential
            cookies or similar technologies to help maintain website security
            and performance.
          </p>
          <p>
            Our website may also use your browser's local storage to remember
            that you have dismissed our cookie information notice. This is
            stored on your device and is not used to track your browsing
            activity.
          </p>

          <h2>3. Third-Party Services</h2>
          <p>
            We use third-party services to help operate our website and
            process customer enquiries.
          </p>
          <ul>
            <li>
              <strong>Cloudflare:</strong> Website hosting, security and
              performance.
            </li>
            <li>
              <strong>Web3Forms:</strong> Processing and delivering website
              enquiry forms.
            </li>
          </ul>
          <p>
            These services may process technical information or use
            technologies necessary to provide their services. Their own
            privacy and cookie policies explain how they handle information.
          </p>

          <h2>4. Managing Cookies</h2>
          <p>
            You can manage or delete cookies through your browser settings.
            Most browsers allow you to block cookies or remove cookies that
            have already been stored.
          </p>
          <p>
            Please be aware that blocking essential cookies may affect how
            some websites function.
          </p>

          <h2>5. Changes to This Policy</h2>
          <p>
            We may update this Cookie Policy if our website or use of cookies
            changes. Any updates will be published on this page.
          </p>

          <h2>6. Contact Us</h2>
          <p>
            If you have any questions about this Cookie Policy, you can
            contact us:
          </p>
          <p>
            Email:{" "}
            <a href="mailto:dcftechservice@gmail.com">
              dcftechservice@gmail.com
            </a>
          </p>
          <p>Business: DCF Tech Service</p>
        </div>
      </main>
    </>
  );
}
