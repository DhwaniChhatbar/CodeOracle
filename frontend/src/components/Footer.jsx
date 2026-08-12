import React from "react";

function Footer() {
  return (
    <footer className="footer">

      {/* Main Footer */}
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="footer-logo-symbol">◆</div>

            <div className="footer-logo-text">
              Code<span>Oracle</span>
            </div>
          </div>

          <p className="footer-description">
            AI-powered legacy codebase explainer and modernizer.
            Understand, test, and modernize your code with confidence.
          </p>
        </div>


        {/* Product Links */}
        <div className="footer-column">
          <h3>Product</h3>

          <a href="#features">Features</a>
          <a href="#explanation">Code Explanation</a>
          <a href="#dependency">Dependency Graph</a>
          <a href="#tests">Generated Tests</a>
          <a href="#refactor">Code Refactoring</a>
        </div>


        {/* Resources */}
        <div className="footer-column">
          <h3>Resources</h3>

          <a href="#how-it-works">How It Works</a>
          <a href="#documentation">Documentation</a>
          <a href="#github">GitHub</a>
          <a href="#about">About</a>
        </div>


        {/* Contact */}
        <div className="footer-column">
          <h3>Contact</h3>

          <a href="mailto:codeoracle@example.com">
            Email Us
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>

      </div>


      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} CodeOracle. All rights reserved.
        </p>

        <div className="footer-bottom-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>

      </div>


      {/* CSS */}
      <style>{`

        * {
          box-sizing: border-box;
        }

        /* =========================
           FOOTER
        ========================= */

        .footer {
          width: 100%;
          background: #111827;
          color: #ffffff;
          margin-top: 80px;
        }


        /* =========================
           MAIN CONTAINER
        ========================= */

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;

          padding: 60px 24px 50px;

          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;

          gap: 50px;
        }


        /* =========================
           BRAND
        ========================= */

        .footer-brand {
          max-width: 350px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 18px;
        }

        .footer-logo-symbol {
          width: 34px;
          height: 34px;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #2563eb;
          color: #ffffff;

          border-radius: 8px;

          font-size: 16px;
        }

        .footer-logo-text {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .footer-logo-text span {
          color: #60a5fa;
        }

        .footer-description {
          color: #9ca3af;

          font-size: 14px;
          line-height: 1.7;

          margin: 0;
        }


        /* =========================
           FOOTER COLUMNS
        ========================= */

        .footer-column {
          display: flex;
          flex-direction: column;

          gap: 13px;
        }

        .footer-column h3 {
          margin: 0 0 8px;

          font-size: 15px;
          font-weight: 600;

          color: #ffffff;
        }

        .footer-column a {
          text-decoration: none;

          color: #9ca3af;

          font-size: 14px;

          transition: color 0.2s ease;
        }

        .footer-column a:hover {
          color: #60a5fa;
        }


        /* =========================
           BOTTOM
        ========================= */

        .footer-bottom {
          max-width: 1200px;
          margin: 0 auto;

          padding: 20px 24px;

          border-top: 1px solid #374151;

          display: flex;
          align-items: center;
          justify-content: space-between;

          gap: 20px;
        }

        .footer-bottom p {
          margin: 0;

          color: #9ca3af;

          font-size: 13px;
        }


        /* =========================
           BOTTOM LINKS
        ========================= */

        .footer-bottom-links {
          display: flex;
          gap: 24px;
        }

        .footer-bottom-links a {
          color: #9ca3af;

          text-decoration: none;

          font-size: 13px;

          transition: color 0.2s ease;
        }

        .footer-bottom-links a:hover {
          color: #ffffff;
        }


        /* =========================
           TABLET
        ========================= */

        @media (max-width: 850px) {

          .footer-container {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }

        }


        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {

          .footer-container {
            grid-template-columns: 1fr;

            padding: 45px 20px 35px;

            gap: 35px;
          }

          .footer-brand {
            max-width: 100%;
          }

          .footer-bottom {
            padding: 20px;

            flex-direction: column;

            text-align: center;
          }

          .footer-bottom-links {
            justify-content: center;

            gap: 15px;
          }

        }

      `}</style>
    </>
  );
}

export default Footer;