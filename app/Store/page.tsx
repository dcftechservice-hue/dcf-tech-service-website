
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

export default function Store() {
  return (
    <main className="store-page">

      {/* HEADER */}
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

      {/* COMING SOON CONTENT */}
      <section className="store-coming-soon">
        <div className="store-coming-soon__content">
          <h1>Our Store Is Coming Soon</h1>

          <p>
            We are working on bringing you an online store where you will
            be able to browse a range of technology, devices, accessories
            and more.
          </p>

          <p>
            Check back soon for updates!
          </p>

          <a href="/Contact" className="store-coming-soon__button">
            Contact Us
          </a>
        </div>
      </section>

    </main>
  );
}
