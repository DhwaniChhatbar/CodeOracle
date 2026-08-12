import React, { useState } from "react";

function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleGetStarted = () => {
    scrollToSection("upload");
  };

  return (
    <div className="home-page">

      {/* =====================================================
          HERO SECTION
      ====================================================== */}

      <section className="hero-section">

        <div className="hero-grid"></div>

        <div className="hero-content">

          <div className="hero-badge">
            <span className="badge-dot"></span>
            AI-POWERED LEGACY CODE MODERNIZATION
          </div>

          <h1>
            Understand.
            <br />

            <span>Modernize.</span>

            <br />

            Ship with confidence.
          </h1>

          <p className="hero-description">
            CodeOracle transforms complex legacy codebases into
            understandable, testable and modern code using AI.
            Upload your project or connect a GitHub repository
            and let CodeOracle analyze it automatically.
          </p>


          {/* HERO BUTTONS */}

          <div className="hero-buttons">

            <button
              className="primary-button"
              onClick={handleGetStarted}
            >
              Analyze Your Code
              <span>→</span>
            </button>

            <button
              className="secondary-button"
              onClick={() =>
                scrollToSection("how-it-works")
              }
            >
              See How It Works
            </button>

          </div>


          {/* SUPPORTED LANGUAGES */}

          <div className="supported-languages">

            <span>SUPPORTED:</span>

            <div className="language-pill">
              Python
            </div>

            <div className="language-pill">
              Java
            </div>

            <div className="language-pill">
              JavaScript
            </div>

            <div className="language-pill">
              C++
            </div>

          </div>

        </div>


        {/* ===================================================
            HERO CODE PREVIEW
        ==================================================== */}

        <div className="hero-code-wrapper">

          <div className="code-card">

            <div className="code-card-header">

              <div className="window-controls">

                <span></span>
                <span></span>
                <span></span>

              </div>

              <span className="code-file-name">
                legacy_code.py
              </span>

              <span className="ai-label">
                ✦ AI
              </span>

            </div>


            <div className="code-card-body">

              <div className="mini-line-numbers">

                {[
                  1, 2, 3, 4, 5,
                  6, 7, 8, 9, 10,
                  11, 12, 13, 14,
                ].map((number) => (

                  <span key={number}>
                    {number}
                  </span>

                ))}

              </div>


              <pre>
                <code>
{`def process_order(data):
    result = []

    for item in data:
        if item["active"]:
            value = (
                item["price"]
                * item["quantity"]
            )

            result.append(value)

    return sum(result)`}
                </code>
              </pre>

            </div>


            <div className="ai-analysis-preview">

              <div className="analysis-icon">
                ✦
              </div>

              <div>

                <strong>
                  CodeOracle Analysis
                </strong>

                <span>
                  Legacy function detected
                </span>

              </div>

              <div className="analysis-status">
                ✓
              </div>

            </div>

          </div>


          {/* FLOATING CARDS */}

          <div className="floating-card explanation-float">

            <div className="float-icon">
              AI
            </div>

            <div>

              <strong>
                Explanation
              </strong>

              <span>
                Function analyzed
              </span>

            </div>

            <div className="float-check">
              ✓
            </div>

          </div>


          <div className="floating-card test-float">

            <div className="float-icon test">
              ✓
            </div>

            <div>

              <strong>
                Tests Generated
              </strong>

              <span>
                84% coverage
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          TRUST / STATS
      ====================================================== */}

      <section className="stats-section">

        <div className="stat-item">

          <strong>
            10K+
          </strong>

          <span>
            Lines supported
          </span>

        </div>


        <div className="stat-divider"></div>


        <div className="stat-item">

          <strong>
            4
          </strong>

          <span>
            Languages
          </span>

        </div>


        <div className="stat-divider"></div>


        <div className="stat-item">

          <strong>
            60%+
          </strong>

          <span>
            Target test coverage
          </span>

        </div>


        <div className="stat-divider"></div>


        <div className="stat-item">

          <strong>
            AI
          </strong>

          <span>
            Code intelligence
          </span>

        </div>

      </section>


      {/* =====================================================
          OVERVIEW
      ====================================================== */}

      <section className="overview-section">

        <div className="section-heading">

          <div className="section-badge">
            WHY CODEORACLE?
          </div>

          <h2>
            Legacy code shouldn't be
            <span> a mystery.</span>
          </h2>

          <p>
            CodeOracle helps development teams understand
            existing systems before they modernize them.
            Instead of manually reading thousands of lines,
            get an AI-generated engineering overview in minutes.
          </p>

        </div>


        <div className="feature-grid">

          {/* FEATURE 1 */}

          <div className="feature-card">

            <div className="feature-number">
              01
            </div>

            <div className="feature-icon">
              AI
            </div>

            <h3>
              Understand
            </h3>

            <p>
              Get clear natural-language explanations
              of modules, classes and functions.
            </p>

            <button
              onClick={() =>
                scrollToSection("explanation")
              }
            >
              View explanations →
            </button>

          </div>


          {/* FEATURE 2 */}

          <div className="feature-card">

            <div className="feature-number">
              02
            </div>

            <div className="feature-icon">
              ↗
            </div>

            <h3>
              Visualize
            </h3>

            <p>
              Automatically generate dependency graphs
              to understand how your codebase is connected.
            </p>

            <button
              onClick={() =>
                scrollToSection("dependency-graph")
              }
            >
              View dependencies →
            </button>

          </div>


          {/* FEATURE 3 */}

          <div className="feature-card">

            <div className="feature-number">
              03
            </div>

            <div className="feature-icon">
              ✓
            </div>

            <h3>
              Test
            </h3>

            <p>
              Generate unit tests automatically and
              measure coverage before refactoring.
            </p>

            <button
              onClick={() =>
                scrollToSection("generated-tests")
              }
            >
              View tests →
            </button>

          </div>


          {/* FEATURE 4 */}

          <div className="feature-card">

            <div className="feature-number">
              04
            </div>

            <div className="feature-icon">
              &lt;/&gt;
            </div>

            <h3>
              Modernize
            </h3>

            <p>
              Receive AI-proposed refactored code with
              safety checks and breaking-change warnings.
            </p>

            <button
              onClick={() =>
                scrollToSection("refactored-code")
              }
            >
              View refactoring →
            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          HOW IT WORKS
      ====================================================== */}

      <section
        className="how-section"
        id="how-it-works"
      >

        <div className="section-heading">

          <div className="section-badge">
            HOW IT WORKS
          </div>

          <h2>
            From legacy code to
            <span> modern insight.</span>
          </h2>

          <p>
            A simple four-step pipeline turns an unfamiliar
            codebase into actionable engineering knowledge.
          </p>

        </div>


        <div className="steps-container">

          <div className="step-line"></div>


          {/* STEP 1 */}

          <div className="step">

            <div className="step-number">
              01
            </div>

            <div className="step-content">

              <span>
                INPUT
              </span>

              <h3>
                Upload your code
              </h3>

              <p>
                Upload a ZIP file containing your project
                or connect a GitHub repository.
              </p>

            </div>

          </div>


          {/* STEP 2 */}

          <div className="step">

            <div className="step-number">
              02
            </div>

            <div className="step-content">

              <span>
                ANALYZE
              </span>

              <h3>
                AI understands it
              </h3>

              <p>
                CodeOracle parses files, functions,
                dependencies and relationships.
              </p>

            </div>

          </div>


          {/* STEP 3 */}

          <div className="step">

            <div className="step-number">
              03
            </div>

            <div className="step-content">

              <span>
                GENERATE
              </span>

              <h3>
                Build engineering insights
              </h3>

              <p>
                Generate explanations, dependency graphs
                and automated unit tests.
              </p>

            </div>

          </div>


          {/* STEP 4 */}

          <div className="step">

            <div className="step-number">
              04
            </div>

            <div className="step-content">

              <span>
                MODERNIZE
              </span>

              <h3>
                Refactor safely
              </h3>

              <p>
                Receive modern code and breaking-change
                warnings before making production changes.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          OUTPUT TABS
      ====================================================== */}

      <section className="outputs-section">

        <div className="section-heading">

          <div className="section-badge">
            ONE CODEBASE. FOUR INSIGHTS.
          </div>

          <h2>
            Everything you need to
            <span> modernize.</span>
          </h2>

        </div>


        <div className="output-tabs">

          <button
            className={
              activeTab === "overview"
                ? "output-tab active"
                : "output-tab"
            }
            onClick={() =>
              setActiveTab("overview")
            }
          >
            Overview
          </button>

          <button
            className={
              activeTab === "explanation"
                ? "output-tab active"
                : "output-tab"
            }
            onClick={() =>
              setActiveTab("explanation")
            }
          >
            Explanation
          </button>

          <button
            className={
              activeTab === "tests"
                ? "output-tab active"
                : "output-tab"
            }
            onClick={() =>
              setActiveTab("tests")
            }
          >
            Tests
          </button>

          <button
            className={
              activeTab === "refactor"
                ? "output-tab active"
                : "output-tab"
            }
            onClick={() =>
              setActiveTab("refactor")
            }
          >
            Refactoring
          </button>

        </div>


        <div className="output-preview">

          {activeTab === "overview" && (

            <div className="preview-content">

              <div className="preview-icon">
                AI
              </div>

              <div>

                <span>
                  CODEBASE OVERVIEW
                </span>

                <h3>
                  Your legacy project, explained.
                </h3>

                <p>
                  CodeOracle maps the architecture,
                  identifies important modules and
                  explains what each component does.
                </p>

              </div>

            </div>

          )}


          {activeTab === "explanation" && (

            <div className="preview-content">

              <div className="preview-icon">
                ✦
              </div>

              <div>

                <span>
                  AI EXPLANATION
                </span>

                <h3>
                  process_order()
                </h3>

                <p>
                  Calculates the total value of active
                  order items by multiplying price and
                  quantity and aggregating the results.
                </p>

              </div>

            </div>

          )}


          {activeTab === "tests" && (

            <div className="preview-content">

              <div className="preview-icon success">
                ✓
              </div>

              <div>

                <span>
                  GENERATED TESTS
                </span>

                <h3>
                  84% estimated coverage
                </h3>

                <p>
                  CodeOracle generated unit tests covering
                  normal inputs, edge cases and invalid data.
                </p>

              </div>

            </div>

          )}


          {activeTab === "refactor" && (

            <div className="preview-content">

              <div className="preview-icon">
                &lt;/&gt;
              </div>

              <div>

                <span>
                  AI REFACTOR
                </span>

                <h3>
                  Modern code + safety warnings
                </h3>

                <p>
                  Receive cleaner code together with
                  detected breaking changes and recommended
                  migration actions.
                </p>

              </div>

            </div>

          )}

        </div>

      </section>


      {/* =====================================================
          CTA
      ====================================================== */}

      <section className="cta-section">

        <div className="cta-glow"></div>

        <div className="cta-content">

          <div className="section-badge cta-badge">
            START YOUR ANALYSIS
          </div>

          <h2>
            Your legacy code has
            <br />
            a story. <span>Let's decode it.</span>
          </h2>

          <p>
            Upload your codebase and let CodeOracle
            turn thousands of lines of legacy code
            into clear engineering insight.
          </p>

          <button
            className="cta-button"
            onClick={handleGetStarted}
          >
            Start Analyzing
            <span>→</span>
          </button>

        </div>

      </section>


      {/* =====================================================
          CSS
      ====================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }


        /* =================================================
           HOME
        ================================================= */

        .home-page {
          width: 100%;

          overflow: hidden;

          background: #ffffff;

          color: #111827;
        }


        /* =================================================
           HERO
        ================================================= */

        .hero-section {
          position: relative;

          min-height: 680px;

          padding:
            110px
            max(30px, 7vw)
            100px;

          display: grid;

          grid-template-columns:
            1fr 1fr;

          align-items: center;

          gap: 70px;

          overflow: hidden;

          background: #f8fafc;
        }

        .hero-grid {
          position: absolute;

          inset: 0;

          opacity: 0.45;

          background-image:
            linear-gradient(
              #e2e8f0 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              #e2e8f0 1px,
              transparent 1px
            );

          background-size:
            55px 55px;

          mask-image:
            linear-gradient(
              to bottom,
              black,
              transparent
            );
        }

        .hero-content {
          position: relative;

          z-index: 2;

          max-width: 650px;
        }

        .hero-badge {
          display: inline-flex;

          align-items: center;

          gap: 7px;

          padding: 7px 12px;

          margin-bottom: 22px;

          border: 1px solid #bfdbfe;

          border-radius: 20px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;

          letter-spacing: 1px;
        }

        .badge-dot {
          width: 6px;
          height: 6px;

          border-radius: 50%;

          background: #2563eb;
        }

        .hero-content h1 {
          margin: 0;

          font-size:
            clamp(42px, 5vw, 72px);

          line-height: 1.02;

          letter-spacing: -3px;

          font-weight: 800;
        }

        .hero-content h1 span {
          color: #2563eb;
        }

        .hero-description {
          max-width: 580px;

          margin: 24px 0 0;

          color: #64748b;

          font-size: 15px;

          line-height: 1.8;
        }


        /* =================================================
           HERO BUTTONS
        ================================================= */

        .hero-buttons {
          display: flex;

          align-items: center;

          gap: 10px;

          margin-top: 28px;
        }

        .primary-button,
        .secondary-button {
          padding: 12px 18px;

          border-radius: 7px;

          font-size: 10px;

          font-weight: 700;

          cursor: pointer;
        }

        .primary-button {
          display: flex;

          align-items: center;

          gap: 10px;

          border: 1px solid #2563eb;

          background: #2563eb;

          color: #ffffff;

          box-shadow:
            0 8px 20px
            rgba(37, 99, 235, 0.18);
        }

        .primary-button:hover {
          background: #1d4ed8;
        }

        .primary-button span {
          font-size: 14px;
        }

        .secondary-button {
          border: 1px solid #d1d5db;

          background: #ffffff;

          color: #475569;
        }

        .secondary-button:hover {
          border-color: #93c5fd;

          color: #2563eb;
        }


        /* =================================================
           LANGUAGES
        ================================================= */

        .supported-languages {
          display: flex;

          align-items: center;

          flex-wrap: wrap;

          gap: 6px;

          margin-top: 22px;
        }

        .supported-languages > span {
          margin-right: 3px;

          color: #94a3b8;

          font-size: 7px;

          font-weight: 700;
        }

        .language-pill {
          padding: 5px 8px;

          border: 1px solid #e2e8f0;

          border-radius: 5px;

          background: #ffffff;

          color: #64748b;

          font-family: monospace;

          font-size: 7px;
        }


        /* =================================================
           HERO CODE
        ================================================= */

        .hero-code-wrapper {
          position: relative;

          z-index: 2;

          min-height: 460px;

          display: flex;

          align-items: center;

          justify-content: center;
        }

        .code-card {
          width: 100%;

          max-width: 510px;

          overflow: hidden;

          border:
            1px solid
            #1e293b;

          border-radius: 11px;

          background: #0f172a;

          box-shadow:
            0 30px 70px
            rgba(15, 23, 42, 0.2);

          transform:
            perspective(1000px)
            rotateY(-4deg);
        }

        .code-card-header {
          height: 46px;

          padding: 0 13px;

          display: flex;

          align-items: center;

          gap: 10px;

          background: #111827;

          border-bottom:
            1px solid
            #1e293b;
        }

        .window-controls {
          display: flex;

          gap: 4px;
        }

        .window-controls span {
          width: 7px;
          height: 7px;

          border-radius: 50%;

          background: #475569;
        }

        .code-file-name {
          flex: 1;

          color: #64748b;

          font-family: monospace;

          font-size: 8px;
        }

        .ai-label {
          padding: 4px 7px;

          border-radius: 4px;

          background: #1e3a8a;

          color: #93c5fd;

          font-size: 7px;

          font-weight: 700;
        }

        .code-card-body {
          display: flex;

          min-height: 340px;

          padding: 17px 0;

          overflow: hidden;
        }

        .mini-line-numbers {
          width: 42px;

          flex-shrink: 0;

          padding-right: 9px;

          text-align: right;

          color: #334155;

          font-family: monospace;

          font-size: 8px;

          line-height: 1.9;
        }

        .mini-line-numbers span {
          display: block;
        }

        .code-card-body pre {
          margin: 0;

          padding-left: 10px;

          overflow: hidden;

          color: #bfdbfe;

          font-family: monospace;

          font-size: 9px;

          line-height: 1.9;
        }

        .ai-analysis-preview {
          min-height: 62px;

          padding: 11px 15px;

          display: flex;

          align-items: center;

          gap: 9px;

          background: #111827;

          border-top:
            1px solid
            #1e293b;
        }

        .analysis-icon {
          width: 29px;
          height: 29px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 6px;

          background: #1e3a8a;

          color: #93c5fd;

          font-size: 8px;

          font-weight: 700;
        }

        .ai-analysis-preview div:nth-child(2) {
          flex: 1;
        }

        .ai-analysis-preview strong {
          display: block;

          color: #e2e8f0;

          font-size: 8px;
        }

        .ai-analysis-preview span {
          display: block;

          margin-top: 3px;

          color: #64748b;

          font-size: 7px;
        }

        .analysis-status {
          color: #4ade80;

          font-size: 12px;
        }


        /* =================================================
           FLOATING CARDS
        ================================================= */

        .floating-card {
          position: absolute;

          display: flex;

          align-items: center;

          gap: 8px;

          padding: 9px 11px;

          border:
            1px solid
            #e2e8f0;

          border-radius: 8px;

          background: #ffffff;

          box-shadow:
            0 15px 30px
            rgba(15, 23, 42, 0.12);
        }

        .explanation-float {
          top: 35px;

          left: -25px;
        }

        .test-float {
          right: -20px;

          bottom: 35px;
        }

        .float-icon {
          width: 27px;
          height: 27px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 6px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 7px;

          font-weight: 700;
        }

        .float-icon.test {
          background: #f0fdf4;

          color: #16a34a;
        }

        .floating-card strong {
          display: block;

          color: #374151;

          font-size: 8px;
        }

        .floating-card span {
          display: block;

          margin-top: 2px;

          color: #94a3b8;

          font-size: 7px;
        }

        .float-check {
          color: #16a34a;

          font-size: 11px;
        }


        /* =================================================
           STATS
        ================================================= */

        .stats-section {
          min-height: 100px;

          padding: 20px 7%;

          display: flex;

          align-items: center;

          justify-content: space-around;

          gap: 20px;

          border-bottom:
            1px solid
            #e5e7eb;

          background: #ffffff;
        }

        .stat-item {
          text-align: center;
        }

        .stat-item strong {
          display: block;

          color: #2563eb;

          font-size: 20px;

          font-weight: 800;
        }

        .stat-item span {
          display: block;

          margin-top: 3px;

          color: #94a3b8;

          font-size: 8px;
        }

        .stat-divider {
          width: 1px;

          height: 30px;

          background: #e5e7eb;
        }


        /* =================================================
           SECTIONS
        ================================================= */

        .overview-section,
        .how-section,
        .outputs-section {
          padding:
            100px
            max(20px, 7vw);
        }

        .section-heading {
          max-width: 700px;

          margin: 0 auto 45px;

          text-align: center;
        }

        .section-badge {
          display: inline-block;

          margin-bottom: 12px;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;

          letter-spacing: 1px;
        }

        .section-heading h2 {
          margin: 0;

          color: #111827;

          font-size:
            clamp(30px, 4vw, 45px);

          line-height: 1.15;

          letter-spacing: -1.5px;
        }

        .section-heading h2 span {
          color: #2563eb;
        }

        .section-heading p {
          margin: 15px auto 0;

          color: #64748b;

          font-size: 13px;

          line-height: 1.7;
        }


        /* =================================================
           FEATURES
        ================================================= */

        .feature-grid {
          max-width: 1100px;

          margin: 0 auto;

          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 12px;
        }

        .feature-card {
          position: relative;

          padding: 22px;

          border:
            1px solid
            #e5e7eb;

          border-radius: 9px;

          background: #ffffff;

          transition:
            transform 0.2s,
            border-color 0.2s;
        }

        .feature-card:hover {
          transform: translateY(-4px);

          border-color: #bfdbfe;
        }

        .feature-number {
          position: absolute;

          top: 16px;

          right: 16px;

          color: #cbd5e1;

          font-family: monospace;

          font-size: 9px;
        }

        .feature-icon {
          width: 38px;
          height: 38px;

          display: flex;

          align-items: center;
          justify-content: center;

          margin-bottom: 20px;

          border-radius: 8px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 9px;

          font-weight: 700;
        }

        .feature-card h3 {
          margin: 0 0 8px;

          color: #374151;

          font-size: 14px;
        }

        .feature-card p {
          min-height: 65px;

          margin: 0;

          color: #6b7280;

          font-size: 9px;

          line-height: 1.7;
        }

        .feature-card button {
          margin-top: 16px;

          padding: 0;

          border: none;

          background: transparent;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;

          cursor: pointer;
        }


        /* =================================================
           HOW IT WORKS
        ================================================= */

        .how-section {
          background: #f8fafc;
        }

        .steps-container {
          position: relative;

          max-width: 900px;

          margin: 0 auto;
        }

        .step {
          position: relative;

          display: grid;

          grid-template-columns: 70px 1fr;

          gap: 20px;

          padding-bottom: 35px;
        }

        .step-number {
          position: relative;

          z-index: 2;

          width: 45px;
          height: 45px;

          display: flex;

          align-items: center;
          justify-content: center;

          border:
            1px solid
            #bfdbfe;

          border-radius: 50%;

          background: #ffffff;

          color: #2563eb;

          font-family: monospace;

          font-size: 8px;

          font-weight: 700;
        }

        .step-line {
          position: absolute;

          left: 22px;

          top: 40px;

          bottom: 45px;

          width: 1px;

          background: #bfdbfe;
        }

        .step-content span {
          color: #2563eb;

          font-size: 7px;

          font-weight: 700;

          letter-spacing: 1px;
        }

        .step-content h3 {
          margin: 5px 0 5px;

          color: #374151;

          font-size: 15px;
        }

        .step-content p {
          max-width: 550px;

          margin: 0;

          color: #64748b;

          font-size: 9px;

          line-height: 1.7;
        }


        /* =================================================
           OUTPUTS
        ================================================= */

        .outputs-section {
          background: #ffffff;
        }

        .output-tabs {
          max-width: 600px;

          margin: 0 auto 15px;

          padding: 4px;

          display: flex;

          gap: 3px;

          border-radius: 7px;

          background: #f1f5f9;
        }

        .output-tab {
          flex: 1;

          padding: 9px 10px;

          border: none;

          border-radius: 5px;

          background: transparent;

          color: #64748b;

          font-size: 8px;

          cursor: pointer;
        }

        .output-tab.active {
          background: #ffffff;

          color: #2563eb;

          font-weight: 700;

          box-shadow:
            0 1px 5px
            rgba(0, 0, 0, 0.08);
        }

        .output-preview {
          max-width: 800px;

          min-height: 180px;

          margin: 0 auto;

          padding: 35px;

          display: flex;

          align-items: center;

          border:
            1px solid
            #e5e7eb;

          border-radius: 10px;

          background: #f8fafc;
        }

        .preview-content {
          display: flex;

          align-items: flex-start;

          gap: 15px;
        }

        .preview-icon {
          width: 42px;
          height: 42px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 8px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 9px;

          font-weight: 700;
        }

        .preview-icon.success {
          background: #f0fdf4;

          color: #16a34a;
        }

        .preview-content > div:last-child > span {
          color: #2563eb;

          font-size: 7px;

          font-weight: 700;

          letter-spacing: 0.7px;
        }

        .preview-content h3 {
          margin: 5px 0 6px;

          color: #374151;

          font-size: 16px;
        }

        .preview-content p {
          max-width: 580px;

          margin: 0;

          color: #64748b;

          font-size: 10px;

          line-height: 1.7;
        }


        /* =================================================
           CTA
        ================================================= */

        .cta-section {
          position: relative;

          overflow: hidden;

          padding:
            100px
            20px;

          background: #0f172a;

          text-align: center;
        }

        .cta-glow {
          position: absolute;

          width: 500px;
          height: 500px;

          left: 50%;
          top: 50%;

          transform:
            translate(-50%, -50%);

          border-radius: 50%;

          background:
            radial-gradient(
              circle,
              rgba(37, 99, 235, 0.18),
              transparent 65%
            );
        }

        .cta-content {
          position: relative;

          z-index: 2;

          max-width: 700px;

          margin: 0 auto;
        }

        .cta-badge {
          color: #60a5fa;
        }

        .cta-content h2 {
          margin: 0;

          color: #f8fafc;

          font-size:
            clamp(32px, 5vw, 50px);

          line-height: 1.1;

          letter-spacing: -2px;
        }

        .cta-content h2 span {
          color: #60a5fa;
        }

        .cta-content p {
          max-width: 560px;

          margin: 18px auto 0;

          color: #94a3b8;

          font-size: 12px;

          line-height: 1.8;
        }

        .cta-button {
          margin-top: 25px;

          padding: 12px 19px;

          display: inline-flex;

          align-items: center;

          gap: 10px;

          border: 1px solid #60a5fa;

          border-radius: 7px;

          background: #2563eb;

          color: #ffffff;

          font-size: 10px;

          font-weight: 700;

          cursor: pointer;
        }

        .cta-button:hover {
          background: #1d4ed8;
        }

        .cta-button span {
          font-size: 14px;
        }


        /* =================================================
           TABLET
        ================================================= */

        @media (max-width: 950px) {

          .hero-section {
            grid-template-columns: 1fr;

            padding-top: 80px;

            text-align: center;
          }

          .hero-content {
            margin: 0 auto;
          }

          .hero-description {
            margin-left: auto;

            margin-right: auto;
          }

          .hero-buttons,
          .supported-languages {
            justify-content: center;
          }

          .hero-code-wrapper {
            min-height: 400px;
          }

          .feature-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

        }


        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 600px) {

          .hero-section {
            padding:
              70px
              18px
              60px;
          }

          .hero-content h1 {
            font-size: 42px;

            letter-spacing: -2px;
          }

          .hero-description {
            font-size: 13px;
          }

          .hero-buttons {
            flex-direction: column;

            width: 100%;
          }

          .primary-button,
          .secondary-button {
            width: 100%;

            justify-content: center;
          }

          .hero-code-wrapper {
            min-height: 330px;
          }

          .code-card {
            transform: none;
          }

          .floating-card {
            display: none;
          }

          .stats-section {
            display: grid;

            grid-template-columns:
              repeat(2, 1fr);

            padding: 25px 20px;

            gap: 20px;
          }

          .stat-divider {
            display: none;
          }

          .overview-section,
          .how-section,
          .outputs-section {
            padding:
              70px
              18px;
          }

          .feature-grid {
            grid-template-columns: 1fr;
          }

          .feature-card p {
            min-height: auto;
          }

          .output-tabs {
            overflow-x: auto;
          }

          .output-tab {
            min-width: 90px;
          }

          .output-preview {
            padding: 22px;
          }

          .preview-content {
            flex-direction: column;
          }

          .step {
            grid-template-columns: 55px 1fr;
          }

          .step-line {
            left: 22px;
          }

          .cta-section {
            padding:
              80px
              18px;
          }

        }

      `}</style>

    </div>
  );
}

export default Home;