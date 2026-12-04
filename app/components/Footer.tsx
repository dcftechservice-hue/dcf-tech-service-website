
export default function Footer() {
  return (
    <footer className="site-footer">

      {/* FOOTER MAIN CONTENT */}
      <div className="site-footer__content">

        {/* BUSINESS INFORMATION */}
        <div className="site-footer__column site-footer__business">
          <h2>DCF Tech Service</h2>

          <p>
            Technology repairs, software support and practical
            technical solutions.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="site-footer__column">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/AllServices">All Services</a></li>
            <li><a href="/Repairs">Repairs</a></li>
            <li><a href="/Software">Software</a></li>
            <li><a href="/Store">Store</a></li>
            <li><a href="/About">About Us</a></li>
            <li><a href="/Support">Support</a></li>
          </ul>
        </div>

        {/* CONTACT INFORMATION */}
        <div className="site-footer__column">
          <h3>Contact Us</h3>

          <ul>
            <li>
              <a href="mailto:dcftechservice@gmail.com">
                dcftechservice@gmail.com
              </a>
            </li>

            <li>
              <a href="tel:07368965262">
                07368 965262
              </a>
            </li>

            <li>
              <a href="/Contact">Contact Page</a>
            </li>
          </ul>
        </div>

        {/* SOCIAL LINKS */}
        <div className="site-footer__column">
          <h3>Follow Us</h3>

          <ul>
            <li>
              <a
                href="https://www.facebook.com/profile.php?id=61596404820462"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </li>

            <li>
              <a
                href="https://www.tiktok.com/@dcf.tech.service"
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
            </li>

            <li><a href="/Socials">All Social Media</a></li>
          </ul>
        </div>

        {/* POLICIES AND LEGAL */}
        <div className="site-footer__column">
          <h3>Legal & Policies</h3>

          <ul>
            <li><a href="/PrivacyPolicy">Privacy Policy</a></li>
            <li><a href="/TermsAndConditions">Terms & Conditions</a></li>
            <li><a href="/CookiePolicy">Cookie Policy</a></li>
            <li><a href="/ReturnsPolicy">Returns & Refunds</a></li>
          </ul>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="site-footer__bottom">
        <p>
          © 2026 DCF Tech Service. All rights reserved.
        </p>
      </div>

    </footer>
  );
}
