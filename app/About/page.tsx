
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

const serviceAreas = [
  {
    title: "Device Repairs",
    description:
      "Help with common problems affecting mobile phones, tablets, computers, laptops and other electronic devices.",
  },
  {
    title: "Software Support",
    description:
      "Assistance with software issues, operating systems, errors, installations, updates and general troubleshooting.",
  },
  {
    title: "Data & Storage",
    description:
      "Support with storage problems, data transfers, backups and exploring possible data recovery options.",
  },
  {
    title: "Networking & Connectivity",
    description:
      "Help with internet connections, Wi-Fi, networking equipment and devices that are having trouble connecting.",
  },
  {
    title: "Websites & Applications",
    description:
      "Support with website and application-related services, including troubleshooting and development work.",
  },
  {
    title: "General Tech Support",
    description:
      "General assistance with everyday technology problems, setup, configuration and getting devices working as they should.",
  },
];

const principles = [
  {
    title: "Clear Communication",
    description:
      "We aim to explain problems and possible solutions clearly, keeping you informed throughout the process.",
  },
  {
    title: "Straightforward Quotes",
    description:
      "We aim to provide an estimate before work begins and discuss any changes before carrying out additional work.",
  },
  {
    title: "Finding the Right Solution",
    description:
      "Every issue is different. We look at the problem and consider the most suitable way to help.",
  },
];

export default function About() {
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

      {/* ABOUT PAGE CONTENT */}
      <div className="about-page">

        {/* SECTION 1: INTRODUCTION */}
        <section className="about-hero">
          <div className="about-hero__content">
            <p className="about-eyebrow">GET TO KNOW US</p>
            <h1>About DCF Tech Service</h1>
            <p>
              Technology is an important part of everyday life, but when
              something goes wrong, finding the right help can be difficult.
              DCF Tech Service aims to make getting technology support simpler,
              with practical assistance for a wide range of devices and
              technical issues.
            </p>
          </div>
        </section>

        {/* SECTION 2: WHO WE ARE */}
        <section className="about-section">
          <div className="about-section__heading">
            <p className="about-eyebrow">WHO WE ARE</p>
            <h2>Technology Support Made Simpler</h2>
          </div>

          <div className="about-intro-card">
            <p>
              DCF Tech Service provides support for a variety of technology
              needs, from device repairs and software troubleshooting to
              general technical assistance.
            </p>
            <p>
              Whether you are dealing with a faulty device, a software problem
              or simply need a hand getting something set up, our aim is to
              help you understand the issue and work towards a suitable
              solution.
            </p>
            <p>
              We want the process to be straightforward, with clear
              communication from your initial enquiry through to the
              completion of the work.
            </p>
          </div>
        </section>

        {/* SECTION 3: SERVICES OFFERED */}
        <section className="about-section about-section--grey">
          <div className="about-section__heading">
            <p className="about-eyebrow">WHAT WE DO</p>
            <h2>How We Can Help</h2>
            <p>
              We cover a range of technology services. The areas below provide
              an overview of the support available.
            </p>
          </div>

          <div className="about-services-grid">
            {serviceAreas.map((service) => (
              <article
                className="about-service-card"
                key={service.title}
              >
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 4: OUR APPROACH */}
        <section className="about-section">
          <div className="about-section__heading">
            <p className="about-eyebrow">OUR APPROACH</p>
            <h2>A Straightforward Service</h2>
          </div>

          <div className="about-principles-grid">
            {principles.map((principle) => (
              <article
                className="about-principle-card"
                key={principle.title}
              >
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 5: CONTACT CALLOUT */}
        <section className="about-contact">
          <div>
            <p className="about-eyebrow">NEED A HAND?</p>
            <h2>Let's Get Your Tech Working</h2>
            <p>
              If you have a question or need help with a device or technical
              issue, get in touch and tell us a little about what you need.
            </p>
          </div>

          <a href="/Contact" className="about-contact__button">
            Contact Us
          </a>
        </section>

      </div>
    </main>
  );
}
