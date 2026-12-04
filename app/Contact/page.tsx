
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
// CONTACT DETAILS
// Add, remove or edit contact methods here.
// =========================================================

const contactDetails = [
  {
    name: "Email",
    value: "dcftechservice@gmail.com",
    description: "Send us an email with your questions or enquiries.",
    href: "mailto:dcftechservice@gmail.com",
    action: "Send an Email",
  },
  {
    name: "Phone",
    value: "07368 965262",
    description: "Give us a call to discuss your enquiry.",
    href: "tel:07368965262",
    action: "Call Us",
  },
  {
    name: "Facebook",
    value: "DCFTECHSERVICE",
    description:
      "Follow our Facebook page for updates and other information.",
    href: "https://www.facebook.com/profile.php?id=61596404820462",
    action: "Visit Facebook",
  },
];

export default function Contact() {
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

      {/* CONTACT PAGE CONTENT */}
      <div className="contact-page">

        {/* SECTION 1: PAGE HEADING */}
        <section className="contact-heading">
          <h1>Contact Us</h1>
          <p>
            Have a question, need some help or want to discuss a service?
            Get in touch using one of the contact methods below.
          </p>
        </section>

        {/* SECTION 2: CONTACT DETAILS */}
        <section className="contact-details">
          {contactDetails.map((contact) => (
            <article
              className={`contact-card ${
                contact.name === "Facebook"
                  ? "contact-card--facebook"
                  : ""
              }`}
              key={contact.name}
            >
              <div className="contact-card__information">
                <h2>{contact.name}</h2>
                <p className="contact-card__value">
                  {contact.value}
                </p>
                <p className="contact-card__description">
                  {contact.description}
                </p>
              </div>

              {contact.href ? (
                <a
                  className="contact-card__button"
                  href={contact.href}
                  target={
                    contact.name === "Facebook" ? "_blank" : undefined
                  }
                  rel={
                    contact.name === "Facebook"
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {contact.action}
                </a>
              ) : (
                <span className="contact-card__placeholder">
                  Link to be added
                </span>
              )}
            </article>
          ))}
        </section>

        {/* SECTION 3: CLOSING INFORMATION */}
        <section className="contact-note">
          <h2>Not Sure Where to Start?</h2>
          <p>
            If you're unsure which service you need, just get in touch and
            explain what you're experiencing. We'll do our best to point
            you in the right direction.
          </p>
        </section>

      </div>
    </main>
  );
}
