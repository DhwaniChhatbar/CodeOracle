import React from "react";

function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">

          {/* Logo */}
          <div className="logo">
            <div className="logo-symbol">◆</div>
            <div className="logo-text">
              Code<span>Oracle</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About</a>
          </div>

          {/* Button */}
          <button
            className="get-started-btn"
            onClick={() => {
              document
                .getElementById("upload")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Get Started
          </button>

        </div>
      </nav>

      {/* Navbar CSS */}
      <style>{`

        * {
          box-sizing: border-box;
        }

        .navbar {
          width: 100%;
          height: 72px;
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .navbar-container {
          max-width: 1200px;
          height: 100%;
          margin: 0 auto;
          padding: 0 24px;

          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* =========================
           LOGO
        ========================= */

        .logo {
          display: flex;
          align-items: center;
          gap: 9px;
          cursor: pointer;
        }

        .logo-symbol {
          width: 32px;
          height: 32px;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #2563eb;
          color: white;

          border-radius: 8px;

          font-size: 15px;
        }

        .logo-text {
          font-size: 21px;
          font-weight: 700;
          color: #111827;
          letter-spacing: -0.5px;
        }

        .logo-text span {
          color: #2563eb;
        }

        /* =========================
           NAVIGATION
        ========================= */

        .nav-links {
          display: flex;
          align-items: center;
          gap: 34px;
        }

        .nav-links a {
          text-decoration: none;
          color: #4b5563;

          font-size: 15px;
          font-weight: 500;

          transition: color 0.2s ease;
        }

        .nav-links a:hover {
          color: #2563eb;
        }

        /* =========================
           GET STARTED BUTTON
        ========================= */

        .get-started-btn {
          border: none;
          outline: none;

          background: #2563eb;
          color: white;

          padding: 10px 20px;

          border-radius: 8px;

          font-size: 14px;
          font-weight: 600;

          cursor: pointer;

          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .get-started-btn:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 850px) {

          .nav-links {
            gap: 18px;
          }

          .nav-links a {
            font-size: 14px;
          }

          .get-started-btn {
            padding: 9px 14px;
          }

        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 650px) {

          .navbar {
            height: auto;
          }

          .navbar-container {
            padding: 14px 18px;
            flex-wrap: wrap;
            gap: 15px;
          }

          .nav-links {
            order: 3;
            width: 100%;

            justify-content: center;

            gap: 20px;
            padding-bottom: 5px;
          }

          .nav-links a {
            font-size: 13px;
          }

          .logo-text {
            font-size: 19px;
          }

          .logo-symbol {
            width: 29px;
            height: 29px;
          }

          .get-started-btn {
            padding: 8px 13px;
            font-size: 13px;
          }

        }

      `}</style>
    </>
  );
}

export default Navbar;