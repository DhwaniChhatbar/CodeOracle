import React, { useState } from "react";

function RefactorCode() {
  const [activeView, setActiveView] = useState("refactored");
  const [copied, setCopied] = useState(false);
  const [language, setLanguage] = useState("Python");

  // =========================================================
  // DEMO ORIGINAL CODE
  // Later this will come from your backend.
  // =========================================================

  const originalPython = `def calculate_total(items):
    total = 0

    for item in items:
        if item["price"] > 0:
            total = total + item["price"]

    return total


def apply_discount(total, discount):
    if discount > 0:
        total = total - (total * discount / 100)

    return total


def process_order(items, discount):
    total = calculate_total(items)
    total = apply_discount(total, discount)

    return {
        "total": total,
        "status": "processed"
    }`;

  // =========================================================
  // DEMO REFACTORED CODE
  // =========================================================

  const refactoredPython = `from dataclasses import dataclass
from typing import List


@dataclass
class OrderItem:
    price: float


def calculate_total(items: List[OrderItem]) -> float:
    """Calculate the total price of valid order items."""
    return sum(
        item.price
        for item in items
        if item.price > 0
    )


def apply_discount(
    total: float,
    discount: float
) -> float:
    """Apply percentage discount to an order total."""

    if discount <= 0:
        return total

    return total * (1 - discount / 100)


def process_order(
    items: List[OrderItem],
    discount: float
) -> dict:
    """Calculate and process an order."""

    total = calculate_total(items)
    final_total = apply_discount(
        total,
        discount
    )

    return {
        "total": final_total,
        "status": "processed"
    }`;

  // =========================================================
  // DEMO JAVA CODE
  // =========================================================

  const originalJava = `public double calculateTotal(
        List<Item> items) {

    double total = 0;

    for (Item item : items) {
        if (item.getPrice() > 0) {
            total = total + item.getPrice();
        }
    }

    return total;
}`;

  const refactoredJava = `public double calculateTotal(
        List<Item> items) {

    return items.stream()
        .filter(item -> item.getPrice() > 0)
        .mapToDouble(Item::getPrice)
        .sum();
}`;

  const originalCode =
    language === "Python"
      ? originalPython
      : originalJava;

  const refactoredCode =
    language === "Python"
      ? refactoredPython
      : refactoredJava;

  const displayedCode =
    activeView === "original"
      ? originalCode
      : refactoredCode;

  // =========================================================
  // COPY CODE
  // =========================================================

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(
        displayedCode
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(
        "Copy failed:",
        error
      );
    }
  };

  // =========================================================
  // LANGUAGE CHANGE
  // =========================================================

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    setActiveView("refactored");
    setCopied(false);
  };

  // =========================================================
  // METRICS
  // =========================================================

  const originalLines =
    originalCode.split("\n").length;

  const refactoredLines =
    refactoredCode.split("\n").length;

  const lineReduction = Math.round(
    ((originalLines - refactoredLines) /
      originalLines) *
      100
  );

  return (
    <section
      className="refactor-section"
      id="refactored-code"
    >

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="refactor-header">

        <div className="refactor-badge">
          AI CODE MODERNIZATION
        </div>

        <h2>
          Refactored
          <span> Code</span>
        </h2>

        <p>
          CodeOracle analyzes legacy code and proposes
          a cleaner, safer and more maintainable version
          while identifying possible breaking changes.
        </p>

      </div>


      {/* =====================================================
          LANGUAGE SELECTOR
      ====================================================== */}

      <div className="language-row">

        <div className="language-label">
          LANGUAGE
        </div>

        <button
          className={
            language === "Python"
              ? "language-button active"
              : "language-button"
          }
          onClick={() =>
            changeLanguage("Python")
          }
        >
          Python
        </button>

        <button
          className={
            language === "Java"
              ? "language-button active"
              : "language-button"
          }
          onClick={() =>
            changeLanguage("Java")
          }
        >
          Java
        </button>

      </div>


      {/* =====================================================
          REFACTOR STATS
      ====================================================== */}

      <div className="refactor-stats">

        <div className="refactor-stat">

          <div className="refactor-stat-icon">
            AI
          </div>

          <div>

            <span>
              MODERNIZATION
            </span>

            <strong>
              {language === "Python"
                ? "High"
                : "Medium"}
            </strong>

          </div>

        </div>


        <div className="refactor-stat">

          <div className="refactor-stat-icon">
            ✓
          </div>

          <div>

            <span>
              SAFETY
            </span>

            <strong>
              Safe
            </strong>

          </div>

        </div>


        <div className="refactor-stat">

          <div className="refactor-stat-icon">
            ↓
          </div>

          <div>

            <span>
              LINE REDUCTION
            </span>

            <strong>
              {lineReduction > 0
                ? `${lineReduction}%`
                : "Optimized"}
            </strong>

          </div>

        </div>


        <div className="refactor-stat">

          <div className="refactor-stat-icon">
            !
          </div>

          <div>

            <span>
              BREAKING CHANGES
            </span>

            <strong>
              1 Warning
            </strong>

          </div>

        </div>

      </div>


      {/* =====================================================
          MAIN CODE CONTAINER
      ====================================================== */}

      <div className="refactor-container">

        {/* =================================================
            TOP TOOLBAR
        ================================================== */}

        <div className="refactor-toolbar">

          <div className="view-buttons">

            <button
              className={
                activeView === "original"
                  ? "view-button active"
                  : "view-button"
              }
              onClick={() =>
                setActiveView("original")
              }
            >
              Original Code
            </button>

            <button
              className={
                activeView === "refactored"
                  ? "view-button active"
                  : "view-button"
              }
              onClick={() =>
                setActiveView("refactored")
              }
            >
              Refactored Code
            </button>

          </div>


          <div className="toolbar-actions">

            <span className="ai-generated">
              ✦ AI Generated
            </span>

            <button
              className="copy-code-button"
              onClick={copyCode}
            >
              {copied
                ? "✓ Copied"
                : "Copy Code"}
            </button>

          </div>

        </div>


        {/* =================================================
            CODE HEADER
        ================================================== */}

        <div className="code-header">

          <div className="code-file">

            <div className="code-language-icon">
              {language === "Python"
                ? "PY"
                : "JA"}
            </div>

            <div>

              <strong>
                {language === "Python"
                  ? "order.py"
                  : "OrderService.java"}
              </strong>

              <span>
                {activeView === "original"
                  ? "Legacy implementation"
                  : "CodeOracle modernized version"}
              </span>

            </div>

          </div>


          <div
            className={
              activeView === "original"
                ? "version-badge original"
                : "version-badge modern"
            }
          >
            {activeView === "original"
              ? "LEGACY"
              : "MODERNIZED"}
          </div>

        </div>


        {/* =================================================
            CODE VIEWER
        ================================================== */}

        <div className="refactor-code-viewer">

          <div className="refactor-line-numbers">

            {displayedCode
              .split("\n")
              .map((_, index) => (

                <span key={index}>
                  {index + 1}
                </span>

              ))}

          </div>


          <pre>
            <code>
              {displayedCode}
            </code>
          </pre>

        </div>


        {/* =================================================
            CODE FOOTER
        ================================================== */}

        <div className="code-footer">

          <div>

            <span>
              FILE
            </span>

            <strong>
              {language === "Python"
                ? "order.py"
                : "OrderService.java"}
            </strong>

          </div>


          <div>

            <span>
              LINES
            </span>

            <strong>
              {displayedCode
                .split("\n")
                .length}
            </strong>

          </div>


          <div>

            <span>
              STATUS
            </span>

            <strong className="safe-status">
              ✓ Review Ready
            </strong>

          </div>

        </div>

      </div>


      {/* =====================================================
          IMPROVEMENTS
      ====================================================== */}

      <div className="improvements-section">

        <div className="section-small-title">
          AI MODERNIZATION CHANGES
        </div>

        <div className="improvement-grid">

          {/* Improvement 1 */}

          <div className="improvement-card">

            <div className="improvement-icon">
              ✓
            </div>

            <div>

              <h3>
                Improved readability
              </h3>

              <p>
                Added type hints, meaningful names and
                documentation to make the code easier
                to understand.
              </p>

            </div>

          </div>


          {/* Improvement 2 */}

          <div className="improvement-card">

            <div className="improvement-icon">
              ⚡
            </div>

            <div>

              <h3>
                Simplified logic
              </h3>

              <p>
                Replaced unnecessary loops and repetitive
                operations with cleaner modern constructs.
              </p>

            </div>

          </div>


          {/* Improvement 3 */}

          <div className="improvement-card">

            <div className="improvement-icon">
              #
            </div>

            <div>

              <h3>
                Added type safety
              </h3>

              <p>
                Modern type annotations reduce unexpected
                runtime errors and improve IDE support.
              </p>

            </div>

          </div>


          {/* Improvement 4 */}

          <div className="improvement-card">

            <div className="improvement-icon">
              ↗
            </div>

            <div>

              <h3>
                Better maintainability
              </h3>

              <p>
                Functions now have clear responsibilities,
                making future changes easier and safer.
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          BREAKING CHANGE WARNING
      ====================================================== */}

      <div className="breaking-warning">

        <div className="breaking-icon">
          !
        </div>

        <div className="breaking-content">

          <div className="breaking-title-row">

            <strong>
              Breaking Change Warning
            </strong>

            <span>
              MEDIUM RISK
            </span>

          </div>

          <p>
            The refactored version introduces
            <b> OrderItem</b> as a typed data structure.
            Existing callers that pass dictionaries
            directly may need to be updated.
          </p>

          <div className="warning-action">

            <span>
              Recommended action:
            </span>

            <strong>
              Run generated unit tests before deployment.
            </strong>

          </div>

        </div>

      </div>


      {/* =====================================================
          AI SAFETY ANALYSIS
      ====================================================== */}

      <div className="safety-analysis">

        <div className="safety-icon">
          AI
        </div>

        <div>

          <strong>
            Refactor Safety Analysis
          </strong>

          <p>
            CodeOracle compared the original and proposed
            implementation and detected one potential
            interface change. No database schema changes
            or external API changes were detected.
          </p>

        </div>

      </div>


      {/* =====================================================
          FINAL ACTIONS
      ====================================================== */}

      <div className="refactor-actions">

        <button
          className="secondary-action"
          onClick={() =>
            setActiveView("original")
          }
        >
          View Original
        </button>

        <button
          className="primary-action"
          onClick={() =>
            setActiveView("refactored")
          }
        >
          View Refactored
        </button>

      </div>


      {/* =====================================================
          CSS
      ====================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }


        /* =========================================
           SECTION
        ========================================= */

        .refactor-section {
          width: 100%;

          padding: 90px 20px;

          background: #f8fafc;

          color: #111827;
        }


        /* =========================================
           HEADER
        ========================================= */

        .refactor-header {
          max-width: 760px;

          margin: 0 auto 35px;

          text-align: center;
        }

        .refactor-badge {
          display: inline-block;

          padding: 7px 14px;

          border-radius: 20px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 10px;

          font-weight: 700;

          letter-spacing: 1px;

          margin-bottom: 15px;
        }

        .refactor-header h2 {
          margin: 0;

          font-size: 40px;

          line-height: 1.2;

          letter-spacing: -1px;
        }

        .refactor-header h2 span {
          color: #2563eb;
        }

        .refactor-header p {
          margin-top: 15px;

          color: #6b7280;

          font-size: 15px;

          line-height: 1.7;
        }


        /* =========================================
           LANGUAGE
        ========================================= */

        .language-row {
          max-width: 1100px;

          margin: 0 auto 18px;

          display: flex;

          align-items: center;

          gap: 7px;
        }

        .language-label {
          margin-right: 4px;

          color: #9ca3af;

          font-size: 9px;

          font-weight: 700;
        }

        .language-button {
          padding: 7px 13px;

          border: 1px solid #d1d5db;

          border-radius: 6px;

          background: #ffffff;

          color: #6b7280;

          font-size: 10px;

          cursor: pointer;
        }

        .language-button:hover {
          color: #2563eb;

          border-color: #93c5fd;
        }

        .language-button.active {
          background: #eff6ff;

          border-color: #2563eb;

          color: #2563eb;

          font-weight: 700;
        }


        /* =========================================
           STATS
        ========================================= */

        .refactor-stats {
          max-width: 1100px;

          margin: 0 auto 18px;

          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 12px;
        }

        .refactor-stat {
          display: flex;

          align-items: center;

          gap: 11px;

          padding: 16px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 10px;
        }

        .refactor-stat-icon {
          width: 38px;
          height: 38px;

          display: flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          border-radius: 8px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 10px;

          font-weight: 700;
        }

        .refactor-stat span {
          display: block;

          color: #9ca3af;

          font-size: 8px;

          font-weight: 700;

          margin-bottom: 3px;
        }

        .refactor-stat strong {
          color: #374151;

          font-size: 14px;
        }


        /* =========================================
           MAIN CONTAINER
        ========================================= */

        .refactor-container {
          max-width: 1100px;

          margin: 0 auto;

          border: 1px solid #1e293b;

          border-radius: 12px;

          overflow: hidden;

          background: #0f172a;

          box-shadow:
            0 10px 30px
            rgba(15, 23, 42, 0.12);
        }


        /* =========================================
           TOOLBAR
        ========================================= */

        .refactor-toolbar {
          min-height: 65px;

          padding: 12px 16px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          background: #ffffff;

          border-bottom: 1px solid #e5e7eb;
        }

        .view-buttons {
          display: flex;

          gap: 4px;

          padding: 3px;

          background: #f1f5f9;

          border-radius: 7px;
        }

        .view-button {
          padding: 7px 12px;

          border: none;

          border-radius: 5px;

          background: transparent;

          color: #64748b;

          font-size: 9px;

          cursor: pointer;
        }

        .view-button.active {
          background: #ffffff;

          color: #2563eb;

          box-shadow:
            0 1px 4px
            rgba(0, 0, 0, 0.08);

          font-weight: 700;
        }

        .toolbar-actions {
          display: flex;

          align-items: center;

          gap: 10px;
        }

        .ai-generated {
          color: #2563eb;

          font-size: 9px;

          font-weight: 700;
        }

        .copy-code-button {
          padding: 7px 11px;

          border: 1px solid #d1d5db;

          border-radius: 5px;

          background: #ffffff;

          color: #4b5563;

          font-size: 9px;

          cursor: pointer;
        }

        .copy-code-button:hover {
          background: #f8fafc;

          color: #2563eb;
        }


        /* =========================================
           CODE HEADER
        ========================================= */

        .code-header {
          min-height: 70px;

          padding: 12px 18px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          background: #111827;

          border-bottom: 1px solid #1f2937;
        }

        .code-file {
          display: flex;

          align-items: center;

          gap: 10px;
        }

        .code-language-icon {
          width: 34px;
          height: 34px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          background: #1e3a8a;

          color: #93c5fd;

          font-size: 8px;

          font-weight: 700;
        }

        .code-file strong {
          display: block;

          color: #f8fafc;

          font-family: monospace;

          font-size: 10px;
        }

        .code-file span {
          display: block;

          margin-top: 3px;

          color: #64748b;

          font-size: 8px;
        }

        .version-badge {
          padding: 5px 8px;

          border-radius: 4px;

          font-size: 7px;

          font-weight: 700;
        }

        .version-badge.original {
          background: #3f1d1d;

          color: #fca5a5;
        }

        .version-badge.modern {
          background: #143323;

          color: #86efac;
        }


        /* =========================================
           CODE VIEWER
        ========================================= */

        .refactor-code-viewer {
          min-height: 410px;

          max-height: 550px;

          display: flex;

          overflow: auto;

          background: #0f172a;
        }

        .refactor-line-numbers {
          width: 50px;

          padding: 20px 10px;

          flex-shrink: 0;

          text-align: right;

          border-right: 1px solid #1e293b;

          color: #475569;

          font-family: monospace;

          font-size: 10px;

          line-height: 1.75;

          user-select: none;
        }

        .refactor-line-numbers span {
          display: block;
        }

        .refactor-code-viewer pre {
          margin: 0;

          padding: 20px;

          min-width: max-content;

          color: #dbeafe;

          font-family:
            "Courier New",
            monospace;

          font-size: 11px;

          line-height: 1.75;
        }


        /* =========================================
           CODE FOOTER
        ========================================= */

        .code-footer {
          min-height: 62px;

          padding: 10px 18px;

          display: flex;

          align-items: center;

          gap: 35px;

          background: #111827;

          border-top: 1px solid #1f2937;
        }

        .code-footer span {
          display: block;

          color: #475569;

          font-size: 7px;

          font-weight: 700;

          margin-bottom: 3px;
        }

        .code-footer strong {
          display: block;

          color: #cbd5e1;

          font-size: 9px;

          font-family: monospace;
        }

        .code-footer .safe-status {
          color: #86efac;

          font-family: inherit;
        }


        /* =========================================
           IMPROVEMENTS
        ========================================= */

        .improvements-section {
          max-width: 1100px;

          margin: 30px auto 0;
        }

        .section-small-title {
          margin-bottom: 12px;

          color: #9ca3af;

          font-size: 9px;

          font-weight: 700;

          letter-spacing: 0.8px;
        }

        .improvement-grid {
          display: grid;

          grid-template-columns:
            repeat(2, 1fr);

          gap: 10px;
        }

        .improvement-card {
          padding: 16px;

          display: flex;

          align-items: flex-start;

          gap: 10px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 9px;
        }

        .improvement-icon {
          width: 29px;
          height: 29px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 6px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 10px;

          font-weight: 700;
        }

        .improvement-card h3 {
          margin: 0 0 4px;

          color: #374151;

          font-size: 11px;
        }

        .improvement-card p {
          margin: 0;

          color: #6b7280;

          font-size: 9px;

          line-height: 1.6;
        }


        /* =========================================
           BREAKING WARNING
        ========================================= */

        .breaking-warning {
          max-width: 1100px;

          margin: 15px auto 0;

          padding: 17px;

          display: flex;

          align-items: flex-start;

          gap: 11px;

          border: 1px solid #fed7aa;

          border-radius: 10px;

          background: #fffaf5;
        }

        .breaking-icon {
          width: 30px;
          height: 30px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #ffedd5;

          color: #ea580c;

          font-size: 12px;

          font-weight: 700;
        }

        .breaking-content {
          width: 100%;
        }

        .breaking-title-row {
          display: flex;

          align-items: center;

          gap: 8px;

          margin-bottom: 5px;
        }

        .breaking-title-row strong {
          color: #9a3412;

          font-size: 11px;
        }

        .breaking-title-row span {
          padding: 3px 6px;

          border-radius: 4px;

          background: #fed7aa;

          color: #9a3412;

          font-size: 7px;

          font-weight: 700;
        }

        .breaking-content > p {
          margin: 0;

          color: #9a3412;

          opacity: 0.78;

          font-size: 9px;

          line-height: 1.6;
        }

        .warning-action {
          margin-top: 8px;

          padding-top: 8px;

          border-top: 1px solid #fed7aa;

          font-size: 9px;
        }

        .warning-action span {
          color: #9a3412;

          margin-right: 4px;
        }

        .warning-action strong {
          color: #9a3412;
        }


        /* =========================================
           SAFETY ANALYSIS
        ========================================= */

        .safety-analysis {
          max-width: 1100px;

          margin: 15px auto 0;

          padding: 17px;

          display: flex;

          align-items: flex-start;

          gap: 11px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 10px;
        }

        .safety-icon {
          width: 31px;
          height: 31px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;
        }

        .safety-analysis strong {
          display: block;

          color: #374151;

          font-size: 11px;

          margin-bottom: 4px;
        }

        .safety-analysis p {
          margin: 0;

          color: #6b7280;

          font-size: 9px;

          line-height: 1.6;
        }


        /* =========================================
           ACTIONS
        ========================================= */

        .refactor-actions {
          max-width: 1100px;

          margin: 18px auto 0;

          display: flex;

          justify-content: flex-end;

          gap: 8px;
        }

        .secondary-action,
        .primary-action {
          padding: 9px 15px;

          border-radius: 6px;

          font-size: 9px;

          cursor: pointer;
        }

        .secondary-action {
          border: 1px solid #d1d5db;

          background: #ffffff;

          color: #4b5563;
        }

        .primary-action {
          border: 1px solid #2563eb;

          background: #2563eb;

          color: #ffffff;
        }

        .primary-action:hover {
          background: #1d4ed8;
        }


        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 850px) {

          .refactor-stats {
            grid-template-columns:
              repeat(2, 1fr);
          }

        }


        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 600px) {

          .refactor-section {
            padding: 60px 15px;
          }

          .refactor-header h2 {
            font-size: 30px;
          }

          .refactor-header p {
            font-size: 14px;
          }

          .refactor-toolbar {
            align-items: flex-start;

            flex-direction: column;
          }

          .toolbar-actions {
            width: 100%;

            justify-content: space-between;
          }

          .code-footer {
            gap: 20px;

            flex-wrap: wrap;
          }

          .improvement-grid {
            grid-template-columns: 1fr;
          }

          .breaking-warning {
            flex-direction: column;
          }

          .refactor-actions {
            justify-content: stretch;
          }

          .secondary-action,
          .primary-action {
            flex: 1;
          }

        }


        @media (max-width: 420px) {

          .refactor-stats {
            grid-template-columns: 1fr;
          }

          .language-row {
            flex-wrap: wrap;
          }

          .view-buttons {
            width: 100%;
          }

          .view-button {
            flex: 1;
          }

        }

      `}</style>

    </section>
  );
}

export default RefactorCode;