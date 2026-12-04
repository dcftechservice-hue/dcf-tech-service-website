
"use client";

import { useEffect, useState } from "react";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem("dcf-cookie-notice-dismissed");

      if (!dismissed) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function dismissNotice() {
    try {
      localStorage.setItem("dcf-cookie-notice-dismissed", "true");
    } catch {
      // The notice can still be dismissed for this page view.
    }

    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie-notice" role="region" aria-label="Cookie information">
      <div className="cookie-notice__text">
        <p>
          We use essential cookies and similar technologies to help
          keep our website working and secure.
          {" "}
          <a href="/CookiePolicy">Cookie Policy</a>
        </p>
      </div>

      <button
        type="button"
        className="cookie-notice__button"
        onClick={dismissNotice}
      >
        Got it
      </button>
    </div>
  );
}
