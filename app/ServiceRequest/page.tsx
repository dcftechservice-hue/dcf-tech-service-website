
"use client";

import { useEffect, useState, FormEvent } from "react";

// ======================================================
// NAVIGATION
// ======================================================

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
// SERVICE CATEGORIES
// Keep these IDs matching the All Services page.
// ======================================================

const categories = [
  { id: "mobile", name: "Mobile Phones" },
  { id: "tablets", name: "Tablets" },
  { id: "computers", name: "Computers & Laptops" },
  { id: "consoles", name: "Gaming Consoles" },
  { id: "software", name: "Software & Troubleshooting" },
  { id: "data", name: "Data & Storage" },
  { id: "networking", name: "Networking & Connectivity" },
  { id: "websites", name: "Websites & Applications" },
  { id: "support", name: "General Tech Support" },
];

// ======================================================
// SERVICE REQUEST PAGE
// ======================================================

export default function ServiceRequest() {
  const [category, setCategory] = useState("");
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [moreInformation, setMoreInformation] = useState("");
  const [message, setMessage] = useState("");

  // Read the selected category and service from the URL.
  useEffect(() => {
    const parameters = new URLSearchParams(window.location.search);

    const selectedCategory = parameters.get("category") || "";
    const selectedService = parameters.get("service") || "";

    if (categories.some((item) => item.id === selectedCategory)) {
      setCategory(selectedCategory);
    }

    setService(selectedService);
  }, []);

  // ====================================================
  // FORM SUBMISSION
  // Email connection will be added later.
  // ====================================================

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "Your form is ready, but email submission has not been connected yet."
    );
  }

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

      {/* NAVIGATION */}
      <nav className="navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.name}
          </a>
        ))}
      </nav>

      {/* SERVICE REQUEST CONTENT */}
      <main className="service-request-page">

        <div className="service-request-intro">
          <h1>Service Request</h1>
          <p>
            Tell us a little about what you need help with.
            Complete the form below and we will be able to look into
            your request.
          </p>
        </div>

        {/* REQUEST FORM */}
        <section className="service-request-form-container">

          <form
            className="service-request-form"
            onSubmit={handleSubmit}
          >

            {/* SERVICE DETAILS */}
            <div className="service-request-section">
              <h2>Service Details</h2>

              <div className="service-request-field">
                <label htmlFor="request-category">
                  Service Category *
                </label>

                <select
                  id="request-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  required
                >
                  <option value="">Select a category</option>

                  {categories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="service-request-field">
                <label htmlFor="request-service">
                  Service Required *
                </label>

                <input
                  id="request-service"
                  type="text"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  placeholder="Enter the service you need"
                  required
                />
              </div>
            </div>

            {/* PERSONAL DETAILS */}
            <div className="service-request-section">
              <h2>Your Details</h2>

              <div className="service-request-field">
                <label htmlFor="request-name">Full Name *</label>
                <input
                  id="request-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="service-request-field">
                <label htmlFor="request-email">Email Address *</label>
                <input
                  id="request-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="service-request-field">
                <label htmlFor="request-phone">
                  Phone Number
                </label>
                <input
                  id="request-phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Your phone number (optional)"
                  autoComplete="tel"
                />
              </div>
            </div>

            {/* MORE INFORMATION */}
            <div className="service-request-section">
              <h2>More Information</h2>

              <div className="service-request-field">
                <label htmlFor="request-information">
                  Tell us about your request *
                </label>

                <textarea
                  id="request-information"
                  value={moreInformation}
                  onChange={(event) =>
                    setMoreInformation(event.target.value)
                  }
                  placeholder="Describe the issue, device, or what you need help with..."
                  rows={7}
                  required
                />
              </div>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="service-request-submit"
            >
              Submit Request
            </button>

            {message && (
              <p className="service-request-message">
                {message}
              </p>
            )}

            <p className="service-request-note">
              Fields marked with * are required.
            </p>

          </form>
        </section>
      </main>
    </>
  );
}
