import React, { useMemo, useState } from "react";

function CodeViewer({
  originalCode = `def calculate_total(items):
    total = 0

    for item in items:
        if item["price"] > 0:
            total += item["price"]

    return total


def apply_discount(total, discount):
    if discount > 0:
        total = total - (total * discount / 100)

    return total`,
  refactoredCode = `def calculate_total(items):
    """Calculate total price of valid items."""
    return sum(
        item["price"]
        for item in items
        if item["price"] > 0
    )


def apply_discount(total, discount):
    """Apply percentage discount to total."""
    if discount <= 0:
        return total

    return total * (1 - discount / 100)`,
  fileName = "main.py",
  language = "Python",
}) {
  const [view, setView] = useState("refactored");
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [fontSize, setFontSize] = useState(12);

  // ---------------------------------------------------------
  // Current code
  // ---------------------------------------------------------

  const currentCode =
    view === "original"
      ? originalCode
      : refactoredCode;

  // ---------------------------------------------------------
  // Search results
  // ---------------------------------------------------------

  const searchCount = useMemo(() => {
    if (!search.trim()) return 0;

    const matches =
      currentCode.match(
        new RegExp(
          search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
          "gi"
        )
      );

    return matches ? matches.length : 0;
  }, [currentCode, search]);

  // ---------------------------------------------------------
  // Copy
  // ---------------------------------------------------------

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch (error) {
      console.error("Unable to copy code:", error);
    }
  };

  // ---------------------------------------------------------
  // Download
  // ---------------------------------------------------------

  const downloadCode = () => {
    const blob = new Blob(
      [currentCode],
      { type: "text/plain" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download =
      view === "original"
        ? `original-${fileName}`
        : `refactored-${fileName}`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // ---------------------------------------------------------
  // Highlight search text
  // ---------------------------------------------------------

  const highlightSearch = (line) => {
    if (!search.trim()) {
      return line;
    }

    const escapedSearch = search.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const parts = line.split(
      new RegExp(`(${escapedSearch})`, "gi")
    );

    return parts.map((part, index) => {
      if (
        part.toLowerCase() ===
        search.toLowerCase()
      ) {
        return (
          <mark
            key={index}
            className="search-highlight"
          >
            {part}
          </mark>
        );
      }

      return (
        <React.Fragment key={index}>
          {part}
        </React.Fragment>
      );
    });
  };

  // ---------------------------------------------------------
  // Lines
  // ---------------------------------------------------------

  const lines = currentCode.split("\n");

  return (
    <section
      className="code-viewer-section"
      id="code-viewer"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="code-viewer-header">

        <div>

          <div className="code-viewer-badge">
            SOURCE CODE ANALYZER
          </div>

          <h2>
            Code
            <span> Viewer</span>
          </h2>

          <p>
            Inspect your legacy and modernized code
            side by side with searchable source,
            line numbers and quick actions.
          </p>

        </div>

      </div>


      {/* =====================================================
          MAIN VIEWER
      ====================================================== */}

      <div className="viewer-container">

        {/* ===================================================
            TOP TOOLBAR
        ==================================================== */}

        <div className="viewer-toolbar">

          {/* File information */}

          <div className="file-information">

            <div className="file-icon">
              {language === "Python"
                ? "PY"
                : language === "Java"
                ? "JA"
                : "JS"}
            </div>

            <div>

              <strong>
                {fileName}
              </strong>

              <span>
                {language} source file
              </span>

            </div>

          </div>


          {/* View buttons */}

          <div className="code-view-buttons">

            <button
              className={
                view === "original"
                  ? "code-view-button active"
                  : "code-view-button"
              }
              onClick={() =>
                setView("original")
              }
            >
              Original
            </button>

            <button
              className={
                view === "refactored"
                  ? "code-view-button active"
                  : "code-view-button"
              }
              onClick={() =>
                setView("refactored")
              }
            >
              Refactored
            </button>

          </div>


          {/* Actions */}

          <div className="viewer-actions">

            <button
              className="viewer-action"
              onClick={() =>
                setShowLineNumbers(
                  !showLineNumbers
                )
              }
              title="Toggle line numbers"
            >
              #
            </button>

            <button
              className="viewer-action"
              onClick={() =>
                setFontSize(
                  Math.min(fontSize + 1, 18)
                )
              }
              title="Increase font size"
            >
              A+
            </button>

            <button
              className="viewer-action"
              onClick={() =>
                setFontSize(
                  Math.max(fontSize - 1, 9)
                )
              }
              title="Decrease font size"
            >
              A-
            </button>

            <button
              className="viewer-action"
              onClick={copyCode}
            >
              {copied ? "✓" : "Copy"}
            </button>

            <button
              className="viewer-action"
              onClick={downloadCode}
            >
              ↓
            </button>

          </div>

        </div>


        {/* ===================================================
            SEARCH BAR
        ==================================================== */}

        <div className="search-toolbar">

          <div className="search-box">

            <span className="search-icon">
              ⌕
            </span>

            <input
              type="text"
              placeholder="Search code..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            {search && (
              <span className="search-count">
                {searchCount} match
                {searchCount !== 1
                  ? "es"
                  : ""}
              </span>
            )}

            {search && (
              <button
                className="clear-search"
                onClick={() =>
                  setSearch("")
                }
              >
                ×
              </button>
            )}

          </div>

          <div className="viewer-status">

            <span className="status-dot"></span>

            <span>
              Analysis complete
            </span>

          </div>

        </div>


        {/* ===================================================
            CODE HEADER
        ==================================================== */}

        <div className="code-window-header">

          <div className="window-dots">

            <span></span>
            <span></span>
            <span></span>

          </div>

          <span className="window-title">
            {view === "original"
              ? "Legacy implementation"
              : "AI modernized implementation"}
          </span>

          <span className="window-version">
            {view === "original"
              ? "LEGACY"
              : "MODERNIZED"}
          </span>

        </div>


        {/* ===================================================
            CODE AREA
        ==================================================== */}

        <div className="code-area">

          {showLineNumbers && (
            <div className="line-numbers">

              {lines.map((_, index) => (

                <span key={index}>
                  {index + 1}
                </span>

              ))}

            </div>
          )}


          <pre
            className="code-content"
            style={{
              fontSize: `${fontSize}px`,
            }}
          >

            {lines.map((line, index) => (

              <div
                className="code-line"
                key={index}
              >

                {highlightSearch(line)}

              </div>

            ))}

          </pre>

        </div>


        {/* ===================================================
            FOOTER
        ==================================================== */}

        <div className="code-window-footer">

          <div className="footer-info">

            <span>
              {language}
            </span>

            <span>
              UTF-8
            </span>

            <span>
              {lines.length} lines
            </span>

          </div>

          <div className="footer-info">

            <span>
              {view === "original"
                ? "Original"
                : "AI Refactored"}
            </span>

            <span className="safe">
              ● Ready for review
            </span>

          </div>

        </div>

      </div>


      {/* =====================================================
          CODE SUMMARY
      ====================================================== */}

      <div className="code-summary">

        <div className="summary-card">

          <div className="summary-icon">
            #
          </div>

          <div>

            <span>
              LINES
            </span>

            <strong>
              {lines.length}
            </strong>

          </div>

        </div>


        <div className="summary-card">

          <div className="summary-icon">
            JS
          </div>

          <div>

            <span>
              LANGUAGE
            </span>

            <strong>
              {language}
            </strong>

          </div>

        </div>


        <div className="summary-card">

          <div className="summary-icon">
            AI
          </div>

          <div>

            <span>
              ANALYSIS
            </span>

            <strong>
              Complete
            </strong>

          </div>

        </div>


        <div className="summary-card">

          <div className="summary-icon">
            ✓
          </div>

          <div>

            <span>
              STATUS
            </span>

            <strong>
              Review Ready
            </strong>

          </div>

        </div>

      </div>


      {/* =====================================================
          LEGEND
      ====================================================== */}

      <div className="viewer-legend">

        <div className="legend-title">
          VIEWER FEATURES
        </div>

        <div className="legend-items">

          <span>
            <b>⌕</b>
            Search
          </span>

          <span>
            <b>#</b>
            Line Numbers
          </span>

          <span>
            <b>↕</b>
            Font Size
          </span>

          <span>
            <b>↓</b>
            Download
          </span>

          <span>
            <b>✓</b>
            Review Ready
          </span>

        </div>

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

        .code-viewer-section {
          width: 100%;

          padding: 90px 20px;

          background: #f8fafc;

          color: #111827;
        }


        /* =========================================
           HEADER
        ========================================= */

        .code-viewer-header {
          max-width: 760px;

          margin: 0 auto 35px;

          text-align: center;
        }

        .code-viewer-badge {
          display: inline-block;

          padding: 7px 14px;

          margin-bottom: 15px;

          border-radius: 20px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 10px;

          font-weight: 700;

          letter-spacing: 1px;
        }

        .code-viewer-header h2 {
          margin: 0;

          font-size: 40px;

          line-height: 1.2;

          letter-spacing: -1px;
        }

        .code-viewer-header h2 span {
          color: #2563eb;
        }

        .code-viewer-header p {
          margin-top: 15px;

          color: #6b7280;

          font-size: 15px;

          line-height: 1.7;
        }


        /* =========================================
           VIEWER
        ========================================= */

        .viewer-container {
          max-width: 1100px;

          margin: 0 auto;

          overflow: hidden;

          border: 1px solid #1e293b;

          border-radius: 11px;

          background: #0f172a;

          box-shadow:
            0 12px 35px
            rgba(15, 23, 42, 0.14);
        }


        /* =========================================
           TOOLBAR
        ========================================= */

        .viewer-toolbar {
          min-height: 65px;

          padding: 11px 15px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          background: #ffffff;

          border-bottom: 1px solid #e5e7eb;
        }


        /* FILE */

        .file-information {
          display: flex;

          align-items: center;

          gap: 9px;

          min-width: 150px;
        }

        .file-icon {
          width: 34px;
          height: 34px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 8px;

          font-weight: 800;
        }

        .file-information strong {
          display: block;

          color: #374151;

          font-family: monospace;

          font-size: 10px;
        }

        .file-information span {
          display: block;

          margin-top: 3px;

          color: #9ca3af;

          font-size: 8px;
        }


        /* VIEW */

        .code-view-buttons {
          display: flex;

          gap: 3px;

          padding: 3px;

          background: #f1f5f9;

          border-radius: 6px;
        }

        .code-view-button {
          padding: 7px 12px;

          border: none;

          border-radius: 4px;

          background: transparent;

          color: #64748b;

          font-size: 8px;

          cursor: pointer;
        }

        .code-view-button.active {
          background: #ffffff;

          color: #2563eb;

          font-weight: 700;

          box-shadow:
            0 1px 4px
            rgba(0, 0, 0, 0.08);
        }


        /* ACTIONS */

        .viewer-actions {
          display: flex;

          align-items: center;

          gap: 4px;
        }

        .viewer-action {
          min-width: 29px;

          height: 28px;

          padding: 0 7px;

          border: 1px solid #d1d5db;

          border-radius: 5px;

          background: #ffffff;

          color: #64748b;

          font-size: 8px;

          cursor: pointer;
        }

        .viewer-action:hover {
          color: #2563eb;

          border-color: #93c5fd;

          background: #eff6ff;
        }


        /* =========================================
           SEARCH
        ========================================= */

        .search-toolbar {
          min-height: 50px;

          padding: 9px 15px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          background: #111827;

          border-bottom: 1px solid #1e293b;
        }

        .search-box {
          width: 300px;

          height: 30px;

          display: flex;

          align-items: center;

          gap: 7px;

          padding: 0 8px;

          border: 1px solid #334155;

          border-radius: 5px;

          background: #0f172a;
        }

        .search-icon {
          color: #64748b;

          font-size: 13px;
        }

        .search-box input {
          flex: 1;

          min-width: 0;

          border: none;

          outline: none;

          background: transparent;

          color: #cbd5e1;

          font-family: monospace;

          font-size: 9px;
        }

        .search-box input::placeholder {
          color: #475569;
        }

        .search-count {
          color: #60a5fa;

          font-size: 7px;

          white-space: nowrap;
        }

        .clear-search {
          border: none;

          background: transparent;

          color: #64748b;

          font-size: 13px;

          cursor: pointer;
        }

        .viewer-status {
          display: flex;

          align-items: center;

          gap: 6px;

          color: #64748b;

          font-size: 8px;
        }

        .status-dot {
          width: 6px;
          height: 6px;

          border-radius: 50%;

          background: #22c55e;
        }


        /* =========================================
           CODE WINDOW HEADER
        ========================================= */

        .code-window-header {
          min-height: 42px;

          padding: 0 15px;

          display: flex;

          align-items: center;

          gap: 12px;

          background: #0b1120;

          border-bottom: 1px solid #1e293b;
        }

        .window-dots {
          display: flex;

          gap: 4px;
        }

        .window-dots span {
          width: 7px;
          height: 7px;

          border-radius: 50%;

          background: #475569;
        }

        .window-title {
          flex: 1;

          color: #64748b;

          font-family: monospace;

          font-size: 8px;
        }

        .window-version {
          padding: 4px 7px;

          border-radius: 4px;

          background: #143323;

          color: #86efac;

          font-size: 7px;

          font-weight: 700;
        }


        /* =========================================
           CODE AREA
        ========================================= */

        .code-area {
          min-height: 450px;

          max-height: 600px;

          display: flex;

          overflow: auto;

          background: #0f172a;
        }

        .line-numbers {
          width: 55px;

          flex-shrink: 0;

          padding: 20px 10px;

          text-align: right;

          border-right: 1px solid #1e293b;

          color: #475569;

          font-family: monospace;

          font-size: 10px;

          line-height: 1.75;

          user-select: none;
        }

        .line-numbers span {
          display: block;

          height: 1.75em;
        }

        .code-content {
          flex: 1;

          min-width: max-content;

          margin: 0;

          padding: 20px;

          color: #cbd5e1;

          font-family:
            "Courier New",
            monospace;

          line-height: 1.75;
        }

        .code-line {
          min-height: 1.75em;

          white-space: pre;
        }

        .code-line:hover {
          background: rgba(
            255,
            255,
            255,
            0.025
          );
        }

        .search-highlight {
          padding: 1px 2px;

          border-radius: 2px;

          background: #facc15;

          color: #111827;
        }


        /* =========================================
           CODE FOOTER
        ========================================= */

        .code-window-footer {
          min-height: 42px;

          padding: 0 15px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          background: #0b1120;

          border-top: 1px solid #1e293b;
        }

        .footer-info {
          display: flex;

          align-items: center;

          gap: 15px;

          color: #475569;

          font-family: monospace;

          font-size: 7px;
        }

        .footer-info .safe {
          color: #4ade80;
        }


        /* =========================================
           SUMMARY
        ========================================= */

        .code-summary {
          max-width: 1100px;

          margin: 18px auto 0;

          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 10px;
        }

        .summary-card {
          padding: 14px;

          display: flex;

          align-items: center;

          gap: 9px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 8px;
        }

        .summary-icon {
          width: 31px;
          height: 31px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 6px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;
        }

        .summary-card span {
          display: block;

          color: #9ca3af;

          font-size: 7px;

          font-weight: 700;

          margin-bottom: 3px;
        }

        .summary-card strong {
          color: #374151;

          font-size: 11px;
        }


        /* =========================================
           LEGEND
        ========================================= */

        .viewer-legend {
          max-width: 1100px;

          margin: 15px auto 0;

          padding: 13px 15px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 20px;

          border: 1px solid #e5e7eb;

          border-radius: 8px;

          background: #ffffff;
        }

        .legend-title {
          color: #9ca3af;

          font-size: 7px;

          font-weight: 700;

          letter-spacing: 0.7px;
        }

        .legend-items {
          display: flex;

          align-items: center;

          flex-wrap: wrap;

          gap: 15px;
        }

        .legend-items span {
          display: flex;

          align-items: center;

          gap: 4px;

          color: #6b7280;

          font-size: 8px;
        }

        .legend-items b {
          color: #2563eb;
        }


        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 900px) {

          .viewer-toolbar {
            flex-wrap: wrap;
          }

          .file-information {
            flex: 1;
          }

          .code-view-buttons {
            order: 3;

            width: 100%;
          }

          .code-view-button {
            flex: 1;
          }

          .code-summary {
            grid-template-columns:
              repeat(2, 1fr);
          }

        }


        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 600px) {

          .code-viewer-section {
            padding: 60px 15px;
          }

          .code-viewer-header h2 {
            font-size: 30px;
          }

          .code-viewer-header p {
            font-size: 14px;
          }

          .viewer-toolbar {
            align-items: flex-start;

            flex-direction: column;
          }

          .file-information {
            width: 100%;
          }

          .viewer-actions {
            width: 100%;
          }

          .viewer-action {
            flex: 1;
          }

          .search-toolbar {
            align-items: flex-start;

            flex-direction: column;
          }

          .search-box {
            width: 100%;
          }

          .viewer-status {
            width: 100%;
          }

          .code-area {
            min-height: 350px;
          }

          .code-summary {
            grid-template-columns: 1fr;
          }

          .viewer-legend {
            align-items: flex-start;

            flex-direction: column;
          }

        }

      `}</style>

    </section>
  );
}

export default CodeViewer;