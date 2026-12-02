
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

// ======================================================
// SERVICE CATEGORY DATA
// Add or remove services here whenever required.
// ======================================================

const serviceCategories = [
  {
    id: "repairs",
    title: "Repairs & Hardware",
    services: [
      "Screen Repair / Replacement",
      "Battery Replacement",
      "Charging & Port Repairs",
      "Hardware Repair / Replacement",
      "Camera, Speaker & Button Repairs",
      "Console & Controller Repairs",
    ],
  },
  {
    id: "software",
    title: "Software & Troubleshooting",
    services: [
      "Software Installation",
      "Operating System Problems",
      "Virus & Malware Removal",
      "Application Troubleshooting",
      "System Errors & Performance",
    ],
  },
  {
    id: "data",
    title: "Data & Upgrades",
    services: [
      "Data Transfers",
      "Data Recovery",
      "File Backups",
      "SSD & RAM Upgrades",
      "Storage Replacement",
    ],
  },
  {
    id: "other",
    title: "Other Technical Services",
    services: [
      "Networking & Wi-Fi",
      "Website Development & Maintenance",
      "Device Setup & Configuration",
      "General Technical Support",
    ],
  },
];

// ======================================================
// SERVICE LINK
// Passes the selected category and service to the form.
// ======================================================

function ServiceLink({
  service,
  categoryId,
}: {
  service: string;
  categoryId: string;
}) {
  const serviceRequestHref =
    `/ServiceRequest?category=${encodeURIComponent(categoryId)}` +
    `&service=${encodeURIComponent(service)}`;

  return (
    <a
      className="service-option"
      href={serviceRequestHref}
    >
      <span>{service}</span>
      <span className="service-option__arrow">→</span>
    </a>
  );
}

// ======================================================
// SERVICE CATEGORY
// ======================================================

function ServiceCategory({
  category,
}: {
  category: (typeof serviceCategories)[number];
}) {
  return (
    <section className="services-category" id={category.id}>
      <h2>{category.title}</h2>

      <div className="services-grid">
        {category.services.map((service) => (
          <ServiceLink
            key={service}
            service={service}
            categoryId={category.id}
          />
        ))}
      </div>
    </section>
  );
}

// ======================================================
// ALL SERVICES PAGE
// ======================================================

export default function AllServices() {
  return (
    <>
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

      {/* MAIN NAVIGATION */}
      <nav className="navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.name}
          </a>
        ))}
      </nav>

      {/* ALL SERVICES CONTENT */}
      <main className="all-services-page">
        <div className="services-intro">
          <h1>All Services</h1>
        </div>

        {/* CATEGORY QUICK LINKS */}
        <nav
          className="services-subnav"
          aria-label="Service categories"
        >
          {serviceCategories.map((category) => (
            <a key={category.id} href={`#${category.id}`}>
              {category.title}
            </a>
          ))}
        </nav>

        {/* SERVICE CATEGORIES */}
        <div className="services-categories">
          {serviceCategories.map((category) => (
            <ServiceCategory
              key={category.id}
              category={category}
            />
          ))}
        </div>
      </main>
    </>
  );
}
