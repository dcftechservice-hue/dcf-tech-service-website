
"use client";

import { useState, type FormEvent } from "react";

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

export default function Support() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // =========================================================
  // HANDLE FORM SUBMISSION - WEB3FORMS
  // =========================================================

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitted(false);
    setError("");

    const form = event.currentTarget;

    try {
      const formData = new FormData(form);

      formData.append(
        "subject",
        "New Support Request - DCF Tech Service"
      );

      formData.append("from_name", "DCF Tech Service Website");

      const formDataObject = Object.fromEntries(formData.entries());

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formDataObject),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        form.reset();
      } else {
        setError(
          "Sorry, there was a problem submitting your request. Please try again."
        );
      }
    } catch {
      setError(
        "Sorry, something went wrong. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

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

      {/* SUPPORT PAGE CONTENT */}
      <div className="support-page">

        {/* SECTION 1: PAGE HEADING */}
        <section className="support-heading">
          <h1>Support & Enquiries</h1>
          <p>
            Need help with something? Fill in the form below and tell us
            what you need assistance with. Provide as much detail as you
            can so we can understand your enquiry.
          </p>
        </section>

        {/* SECTION 2: SUPPORT FORM */}
        <section className="support-form-section">
          <div className="support-form-heading">
            <h2>Submit a Support Request</h2>
            <p>
              Enter your details and describe the issue or reason for
              contacting us. We'll use this information to understand
              how best to help.
            </p>
          </div>

          <form
            className="support-form"
            onSubmit={handleSubmit}
          >
            {/* WEB3FORMS SETTINGS */}
            <input
              type="hidden"
              name="access_key"
              value="91cbe709-99da-45a8-81bc-51d4ad9e1cbf"
            />

            <input
              type="checkbox"
              name="botcheck"
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            {/* CUSTOMER NAME */}
            <div className="support-form__field">
              <label htmlFor="support-name">Full Name *</label>
              <input
                id="support-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                maxLength={100}
                required
              />
            </div>

            {/* EMAIL ADDRESS */}
            <div className="support-form__field">
              <label htmlFor="support-email">Email Address *</label>
              <input
                id="support-email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                autoComplete="email"
                maxLength={254}
                required
              />
            </div>

            {/* PHONE NUMBER */}
            <div className="support-form__field">
              <label htmlFor="support-phone">
                Phone Number <span>(Optional)</span>
              </label>
              <input
                id="support-phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                autoComplete="tel"
                maxLength={30}
              />
            </div>

            {/* SUBJECT */}
            <div className="support-form__field">
              <label htmlFor="support-subject">Subject *</label>
              <input
                id="support-subject"
                name="enquiry_subject"
                type="text"
                placeholder="Briefly describe what you need help with"
                maxLength={150}
                required
              />
            </div>

            {/* MESSAGE */}
            <div className="support-form__field">
              <label htmlFor="support-message">
                How Can We Help? *
              </label>
              <textarea
                id="support-message"
                name="message"
                placeholder="Please explain the issue, problem or reason for your enquiry. Include any useful details that might help us understand what you need."
                rows={9}
                maxLength={5000}
                required
              />
              <span className="support-form__hint">
                Please do not include passwords or other sensitive
                account information.
              </span>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="support-form__submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Submitting..."
                : "Submit Support Request"}
            </button>

            {/* SUCCESS MESSAGE */}
            {submitted && (
              <div
                className="support-form__notice"
                role="status"
              >
                <strong>Support request submitted successfully!</strong>
                <p>
                  Thank you for contacting DCF Tech Service.
                  We have received your request and will be in touch.
                </p>
              </div>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <div
                className="support-form__notice"
                role="alert"
              >
                <strong>Submission unsuccessful</strong>
                <p>{error}</p>
                <a href="/Contact">View Contact Details</a>
              </div>
            )}
          </form>
        </section>

        {/* SECTION 3: ADDITIONAL INFORMATION */}
        <section className="support-note">
          <h2>Not Sure What to Include?</h2>
          <p>
            Don't worry if you're unsure of the technical details.
            Just explain what has happened, what you were trying to do
            and what you need help with. We'll take it from there.
          </p>
        </section>

      </div>
    </main>
  );
}
