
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

// =========================================================
// SOCIAL MEDIA ACCOUNTS
// Add, remove or edit accounts here.
// Set featured to true for the main account.
// =========================================================

const socialAccounts = [
  {
    name: "Facebook",
    description:
      "Our main social media platform. Follow us on Facebook for updates, news, services and other information from DCF Tech Service.",
    username: "DCF Tech Service",
    url: "https://www.facebook.com/profile.php?id=61596404820462",
    featured: true,
    status: "Main Platform",
  },
  {
    name: "TikTok",
    description:
      "Follow us on TikTok for additional content, updates and technology-related posts.",
    username: "DCF Tech Service",
    url: "https://www.tiktok.com/@dcf.tech.service",
    featured: false,
    status: "Also Active",
  },
];

export default function Socials() {
  const featuredSocials = socialAccounts.filter(
    (social) => social.featured
  );

  const otherSocials = socialAccounts.filter(
    (social) => !social.featured
  );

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
        {navigation.map((item) => (
          <a key={item.name} href={item.href}>
            {item.name}
          </a>
        ))}
      </nav>

      {/* SOCIALS PAGE CONTENT */}
      <div className="socials-page">

        {/* SECTION 1: PAGE TITLE */}
        <section className="socials-heading">
          <h1>Find Us on Social Media</h1>
          <p>
            Follow DCF Tech Service to keep up with our latest updates,
            services, announcements and other content.
          </p>
        </section>

        {/* SECTION 2: MAIN SOCIAL ACCOUNT */}
        <section className="socials-section">
          <div className="socials-section__heading">
            <h2>Our Main Platform</h2>
            <p>
              Facebook is our main social media platform and the best place
              to keep up with DCF Tech Service.
            </p>
          </div>

          <div className="socials-featured-grid">
            {featuredSocials.map((social) => (
              <article
                className="social-card social-card--featured"
                key={social.name}
              >
                <div className="social-card__content">
                  <span className="social-card__status">
                    {social.status}
                  </span>

                  <h3>{social.name}</h3>
                  <p>{social.description}</p>

                  <span className="social-card__username">
                    {social.username}
                  </span>

                  {social.url ? (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-card__button"
                    >
                      Visit Our {social.name}
                    </a>
                  ) : (
                    <span className="social-card__placeholder">
                      Social link coming soon
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 3: OTHER SOCIAL ACCOUNTS */}
        <section className="socials-section socials-section--grey">
          <div className="socials-section__heading">
            <h2>Other Platforms</h2>
            <p>
              You can also find DCF Tech Service on these platforms.
            </p>
          </div>

          <div className="socials-other-grid">
            {otherSocials.map((social) => (
              <article className="social-card" key={social.name}>
                <div className="social-card__content">
                  <span className="social-card__status">
                    {social.status}
                  </span>

                  <h3>{social.name}</h3>
                  <p>{social.description}</p>

                  <span className="social-card__username">
                    {social.username}
                  </span>

                  {social.url ? (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-card__button"
                    >
                      Visit Our {social.name}
                    </a>
                  ) : (
                    <span className="social-card__placeholder">
                      Social link coming soon
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 4: CLOSING MESSAGE */}
        <section className="socials-footer">
          <h2>Stay Up to Date</h2>
          <p>
            Keep an eye on our social media pages for the latest from
            DCF Tech Service.
          </p>
        </section>

      </div>
    </main>
  );
}
