import React, { useState } from "react";

function BreakingChanges() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);

  // =========================================================
  // DEMO BREAKING CHANGES
  // Later these will come from your backend / AI pipeline.
  // =========================================================

  const changes = [
    {
      id: 1,
      severity: "High",
      category: "API",
      title: "Function signature changed",
      file: "src/order.py",
      location: "process_order()",
      oldCode:
        "process_order(items, discount)",
      newCode:
        "process_order(items, discount, currency)",
      description:
        "The refactored function introduces a new required parameter. Existing callers that use the old two-argument signature will fail.",
      impact:
        "All modules calling process_order() must be updated before deployment.",
      recommendation:
        "Add a default value for currency or update all callers to pass the new argument.",
    },

    {
      id: 2,
      severity: "Medium",
      category: "Data Model",
      title: "Dictionary replaced with typed object",
      file: "src/customer.py",
      location: "Customer",
      oldCode:
        'customer["name"]',
      newCode:
        "customer.name",
      description:
        "The modernization changes customer data from a dictionary to a typed data class.",
      impact:
        "Code accessing customer fields using dictionary syntax may stop working.",
      recommendation:
        "Update existing field access or provide backward-compatible dictionary methods.",
    },

    {
      id: 3,
      severity: "Medium",
      category: "Behavior",
      title: "Invalid input handling changed",
      file: "src/transaction.py",
      location: "create_transaction()",
      oldCode:
        "return None",
      newCode:
        "raise ValueError",
      description:
        "Invalid transaction amounts now raise an exception instead of returning None.",
      impact:
        "Callers that do not handle ValueError may terminate unexpectedly.",
      recommendation:
        "Add exception handling to callers and update generated unit tests.",
    },

    {
      id: 4,
      severity: "Low",
      category: "Dependency",
      title: "Legacy dependency replaced",
      file: "requirements.txt",
      location: "dependency list",
      oldCode:
        "legacy-utils==1.4",
      newCode:
        "modern-utils>=2.0",
      description:
        "The old utility package was replaced with a modern maintained dependency.",
      impact:
        "Some helper functions may have different return types or behavior.",
      recommendation:
        "Run the complete test suite and verify all utility calls.",
    },

    {
      id: 5,
      severity: "Low",
      category: "Configuration",
      title: "Configuration key renamed",
      file: "config.py",
      location: "DATABASE_URL",
      oldCode:
        "DATABASE_URL",
      newCode:
        "DB_CONNECTION_STRING",
      description:
        "The refactored configuration uses a clearer variable name.",
      impact:
        "Deployment environments using the old variable name may not connect to the database.",
      recommendation:
        "Support both names temporarily or update deployment configuration.",
    },
  ];

  // =========================================================
  // FILTER
  // =========================================================

  const filteredChanges =
    filter === "All"
      ? changes
      : changes.filter(
          (change) => change.severity === filter
        );

  // =========================================================
  // COUNTS
  // =========================================================

  const highCount = changes.filter(
    (change) => change.severity === "High"
  ).length;

  const mediumCount = changes.filter(
    (change) => change.severity === "Medium"
  ).length;

  const lowCount = changes.filter(
    (change) => change.severity === "Low"
  ).length;

  // =========================================================
  // EXPAND / COLLAPSE
  // =========================================================

  const toggleChange = (id) => {
    if (expanded === id) {
      setExpanded(null);
    } else {
      setExpanded(id);
    }
  };

  // =========================================================
  // COMPONENT
  // =========================================================

  return (
    <section
      className="breaking-section"
      id="breaking-changes"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="breaking-header">

        <div className="breaking-badge">
          REFACTOR SAFETY
        </div>

        <h2>
          Breaking
          <span> Changes</span>
        </h2>

        <p>
          CodeOracle compares the legacy and refactored
          versions to identify changes that could affect
          existing applications, APIs, data models or
          deployment environments.
        </p>

      </div>


      {/* =====================================================
          SAFETY SUMMARY
      ====================================================== */}

      <div className="safety-summary">

        <div className="summary-main">

          <div className="shield-icon">
            !
          </div>

          <div>

            <span className="summary-label">
              REFACTOR SAFETY STATUS
            </span>

            <h3>
              Review Required
            </h3>

            <p>
              CodeOracle detected{" "}
              <strong>
                {changes.length} potential changes
              </strong>{" "}
              that should be reviewed before deployment.
            </p>

          </div>

        </div>


        <div className="risk-meter">

          <div className="risk-meter-label">

            <span>
              RISK LEVEL
            </span>

            <strong>
              MEDIUM
            </strong>

          </div>

          <div className="risk-bar">

            <div className="risk-progress"></div>

          </div>

          <div className="risk-scale">

            <span>LOW</span>

            <span>MEDIUM</span>

            <span>HIGH</span>

          </div>

        </div>

      </div>


      {/* =====================================================
          STAT CARDS
      ====================================================== */}

      <div className="change-stats">

        <div className="change-stat">

          <div className="stat-icon high">
            !
          </div>

          <div>

            <span>
              HIGH RISK
            </span>

            <strong>
              {highCount}
            </strong>

          </div>

        </div>


        <div className="change-stat">

          <div className="stat-icon medium">
            !
          </div>

          <div>

            <span>
              MEDIUM RISK
            </span>

            <strong>
              {mediumCount}
            </strong>

          </div>

        </div>


        <div className="change-stat">

          <div className="stat-icon low">
            ✓
          </div>

          <div>

            <span>
              LOW RISK
            </span>

            <strong>
              {lowCount}
            </strong>

          </div>

        </div>


        <div className="change-stat">

          <div className="stat-icon total">
            #
          </div>

          <div>

            <span>
              TOTAL CHANGES
            </span>

            <strong>
              {changes.length}
            </strong>

          </div>

        </div>

      </div>


      {/* =====================================================
          FILTERS
      ====================================================== */}

      <div className="changes-toolbar">

        <div>

          <h3>
            Detected Changes
          </h3>

          <p>
            Review each change before accepting the refactor.
          </p>

        </div>


        <div className="filter-buttons">

          {["All", "High", "Medium", "Low"].map(
            (item) => (

              <button
                key={item}
                className={
                  filter === item
                    ? "filter-button active"
                    : "filter-button"
                }
                onClick={() =>
                  setFilter(item)
                }
              >
                {item}
              </button>

            )
          )}

        </div>

      </div>


      {/* =====================================================
          CHANGE LIST
      ====================================================== */}

      <div className="changes-list">

        {filteredChanges.map(
          (change) => (

            <div
              className={
                expanded === change.id
                  ? "change-card expanded"
                  : "change-card"
              }
              key={change.id}
            >

              {/* =========================================
                  CARD HEADER
              ========================================== */}

              <button
                className="change-card-header"
                onClick={() =>
                  toggleChange(change.id)
                }
              >

                <div className="change-left">

                  <div
                    className={
                      `severity-icon ${change.severity.toLowerCase()}`
                    }
                  >
                    {change.severity === "Low"
                      ? "✓"
                      : "!"}
                  </div>

                  <div className="change-title">

                    <div className="title-row">

                      <h4>
                        {change.title}
                      </h4>

                      <span
                        className={
                          `severity-badge ${change.severity.toLowerCase()}`
                        }
                      >
                        {change.severity}
                      </span>

                      <span className="category-badge">
                        {change.category}
                      </span>

                    </div>

                    <div className="location-row">

                      <span>
                        {change.file}
                      </span>

                      <span>
                        •
                      </span>

                      <span>
                        {change.location}
                      </span>

                    </div>

                  </div>

                </div>


                <div
                  className={
                    expanded === change.id
                      ? "expand-icon rotated"
                      : "expand-icon"
                  }
                >
                  ↓
                </div>

              </button>


              {/* =========================================
                  EXPANDED DETAILS
              ========================================== */}

              {expanded === change.id && (

                <div className="change-details">

                  {/* Description */}

                  <div className="detail-description">

                    <span className="detail-label">
                      WHAT CHANGED
                    </span>

                    <p>
                      {change.description}
                    </p>

                  </div>


                  {/* Code comparison */}

                  <div className="code-comparison">

                    <div className="code-column">

                      <div className="code-column-header old">
                        <span>
                          ORIGINAL
                        </span>
                      </div>

                      <pre>
                        {change.oldCode}
                      </pre>

                    </div>


                    <div className="arrow-column">
                      →
                    </div>


                    <div className="code-column">

                      <div className="code-column-header new">
                        <span>
                          REFACTORED
                        </span>
                      </div>

                      <pre>
                        {change.newCode}
                      </pre>

                    </div>

                  </div>


                  {/* Impact */}

                  <div className="impact-box">

                    <div className="impact-icon">
                      !
                    </div>

                    <div>

                      <span className="detail-label">
                        POTENTIAL IMPACT
                      </span>

                      <p>
                        {change.impact}
                      </p>

                    </div>

                  </div>


                  {/* Recommendation */}

                  <div className="recommendation-box">

                    <div className="recommendation-icon">
                      ✓
                    </div>

                    <div>

                      <span className="detail-label">
                        RECOMMENDED ACTION
                      </span>

                      <p>
                        {change.recommendation}
                      </p>

                    </div>

                  </div>

                </div>

              )}

            </div>

          )
        )}

      </div>


      {/* =====================================================
          NO RESULTS
      ====================================================== */}

      {filteredChanges.length === 0 && (

        <div className="no-results">

          <div>
            ✓
          </div>

          <h3>
            No changes found
          </h3>

          <p>
            There are no breaking changes matching
            the selected severity.
          </p>

        </div>

      )}


      {/* =====================================================
          AI ANALYSIS
      ====================================================== */}

      <div className="ai-analysis">

        <div className="ai-analysis-icon">
          AI
        </div>

        <div>

          <strong>
            How CodeOracle detects breaking changes
          </strong>

          <p>
            The analysis compares function signatures,
            return types, data models, configuration keys,
            dependencies and externally visible behavior
            between the original and proposed code.
          </p>

        </div>

      </div>


      {/* =====================================================
          DEPLOYMENT CHECKLIST
      ====================================================== */}

      <div className="deployment-checklist">

        <div className="checklist-header">

          <div>

            <div className="checklist-badge">
              BEFORE DEPLOYMENT
            </div>

            <h3>
              Refactor Safety Checklist
            </h3>

          </div>

        </div>


        <div className="checklist-items">

          <div className="check-item">

            <span className="check">
              ✓
            </span>

            <span>
              Run all generated unit tests
            </span>

          </div>


          <div className="check-item">

            <span className="check">
              ✓
            </span>

            <span>
              Verify public API compatibility
            </span>

          </div>


          <div className="check-item">

            <span className="check">
              ✓
            </span>

            <span>
              Review dependency changes
            </span>

          </div>


          <div className="check-item">

            <span className="check">
              ✓
            </span>

            <span>
              Validate database and configuration changes
            </span>

          </div>


          <div className="check-item">

            <span className="check">
              ✓
            </span>

            <span>
              Perform integration testing
            </span>

          </div>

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

        .breaking-section {
          width: 100%;

          padding: 90px 20px;

          background: #ffffff;

          color: #111827;
        }


        /* =========================================
           HEADER
        ========================================= */

        .breaking-header {
          max-width: 760px;

          margin: 0 auto 35px;

          text-align: center;
        }

        .breaking-badge {
          display: inline-block;

          padding: 7px 14px;

          border-radius: 20px;

          background: #fff7ed;

          color: #ea580c;

          font-size: 10px;

          font-weight: 700;

          letter-spacing: 1px;

          margin-bottom: 15px;
        }

        .breaking-header h2 {
          margin: 0;

          font-size: 40px;

          line-height: 1.2;

          letter-spacing: -1px;
        }

        .breaking-header h2 span {
          color: #2563eb;
        }

        .breaking-header p {
          margin-top: 15px;

          color: #6b7280;

          font-size: 15px;

          line-height: 1.7;
        }


        /* =========================================
           SAFETY SUMMARY
        ========================================= */

        .safety-summary {
          max-width: 1100px;

          margin: 0 auto 18px;

          padding: 20px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 30px;

          background: #fffaf5;

          border: 1px solid #fed7aa;

          border-radius: 11px;
        }

        .summary-main {
          display: flex;

          align-items: center;

          gap: 12px;
        }

        .shield-icon {
          width: 43px;
          height: 43px;

          display: flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          border-radius: 10px;

          background: #ffedd5;

          color: #ea580c;

          font-weight: 800;

          font-size: 15px;
        }

        .summary-label {
          display: block;

          color: #c2410c;

          font-size: 8px;

          font-weight: 700;

          letter-spacing: 0.6px;
        }

        .summary-main h3 {
          margin: 3px 0;

          color: #9a3412;

          font-size: 16px;
        }

        .summary-main p {
          margin: 0;

          color: #9a3412;

          opacity: 0.75;

          font-size: 9px;
        }


        /* =========================================
           RISK METER
        ========================================= */

        .risk-meter {
          width: 260px;

          flex-shrink: 0;
        }

        .risk-meter-label {
          display: flex;

          align-items: center;

          justify-content: space-between;

          margin-bottom: 7px;
        }

        .risk-meter-label span {
          color: #9a3412;

          font-size: 8px;

          font-weight: 700;
        }

        .risk-meter-label strong {
          color: #ea580c;

          font-size: 9px;
        }

        .risk-bar {
          height: 7px;

          overflow: hidden;

          border-radius: 10px;

          background: #fed7aa;
        }

        .risk-progress {
          width: 58%;

          height: 100%;

          border-radius: 10px;

          background: #f97316;
        }

        .risk-scale {
          margin-top: 4px;

          display: flex;

          justify-content: space-between;

          color: #c2410c;

          font-size: 7px;
        }


        /* =========================================
           STATS
        ========================================= */

        .change-stats {
          max-width: 1100px;

          margin: 0 auto 25px;

          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 12px;
        }

        .change-stat {
          padding: 15px;

          display: flex;

          align-items: center;

          gap: 10px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 9px;
        }

        .stat-icon {
          width: 35px;
          height: 35px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          font-size: 11px;

          font-weight: 700;
        }

        .stat-icon.high {
          background: #fef2f2;

          color: #dc2626;
        }

        .stat-icon.medium {
          background: #fff7ed;

          color: #ea580c;
        }

        .stat-icon.low {
          background: #f0fdf4;

          color: #16a34a;
        }

        .stat-icon.total {
          background: #eff6ff;

          color: #2563eb;
        }

        .change-stat span {
          display: block;

          color: #9ca3af;

          font-size: 8px;

          font-weight: 700;

          margin-bottom: 3px;
        }

        .change-stat strong {
          color: #374151;

          font-size: 15px;
        }


        /* =========================================
           TOOLBAR
        ========================================= */

        .changes-toolbar {
          max-width: 1100px;

          margin: 0 auto 12px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 20px;
        }

        .changes-toolbar h3 {
          margin: 0;

          color: #374151;

          font-size: 14px;
        }

        .changes-toolbar p {
          margin: 4px 0 0;

          color: #9ca3af;

          font-size: 9px;
        }

        .filter-buttons {
          display: flex;

          gap: 4px;

          padding: 3px;

          background: #f1f5f9;

          border-radius: 7px;
        }

        .filter-button {
          padding: 6px 10px;

          border: none;

          border-radius: 5px;

          background: transparent;

          color: #64748b;

          font-size: 8px;

          cursor: pointer;
        }

        .filter-button.active {
          background: #ffffff;

          color: #2563eb;

          font-weight: 700;

          box-shadow:
            0 1px 4px
            rgba(0, 0, 0, 0.08);
        }


        /* =========================================
           LIST
        ========================================= */

        .changes-list {
          max-width: 1100px;

          margin: 0 auto;
        }

        .change-card {
          margin-bottom: 8px;

          overflow: hidden;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 9px;

          transition:
            border-color 0.2s;
        }

        .change-card.expanded {
          border-color: #bfdbfe;
        }


        /* =========================================
           CARD HEADER
        ========================================= */

        .change-card-header {
          width: 100%;

          padding: 15px;

          border: none;

          background: #ffffff;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          text-align: left;

          cursor: pointer;
        }

        .change-card-header:hover {
          background: #f8fafc;
        }

        .change-left {
          min-width: 0;

          display: flex;

          align-items: center;

          gap: 11px;
        }

        .severity-icon {
          width: 34px;
          height: 34px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          font-size: 11px;

          font-weight: 700;
        }

        .severity-icon.high {
          background: #fef2f2;

          color: #dc2626;
        }

        .severity-icon.medium {
          background: #fff7ed;

          color: #ea580c;
        }

        .severity-icon.low {
          background: #f0fdf4;

          color: #16a34a;
        }

        .change-title {
          min-width: 0;
        }

        .title-row {
          display: flex;

          align-items: center;

          flex-wrap: wrap;

          gap: 6px;
        }

        .title-row h4 {
          margin: 0;

          color: #374151;

          font-size: 11px;
        }

        .severity-badge,
        .category-badge {
          padding: 3px 6px;

          border-radius: 4px;

          font-size: 7px;

          font-weight: 700;
        }

        .severity-badge.high {
          background: #fef2f2;

          color: #dc2626;
        }

        .severity-badge.medium {
          background: #fff7ed;

          color: #ea580c;
        }

        .severity-badge.low {
          background: #f0fdf4;

          color: #16a34a;
        }

        .category-badge {
          background: #f1f5f9;

          color: #64748b;
        }

        .location-row {
          margin-top: 5px;

          display: flex;

          align-items: center;

          gap: 5px;

          color: #9ca3af;

          font-family: monospace;

          font-size: 8px;
        }

        .expand-icon {
          width: 25px;
          height: 25px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 5px;

          background: #f1f5f9;

          color: #64748b;

          font-size: 11px;

          transition:
            transform 0.2s;
        }

        .expand-icon.rotated {
          transform: rotate(180deg);

          background: #eff6ff;

          color: #2563eb;
        }


        /* =========================================
           DETAILS
        ========================================= */

        .change-details {
          padding: 0 15px 18px;

          border-top: 1px solid #f1f5f9;
        }

        .detail-description {
          padding: 15px 0;
        }

        .detail-label {
          display: block;

          margin-bottom: 5px;

          color: #9ca3af;

          font-size: 7px;

          font-weight: 700;

          letter-spacing: 0.6px;
        }

        .detail-description p {
          margin: 0;

          color: #6b7280;

          font-size: 9px;

          line-height: 1.6;
        }


        /* =========================================
           CODE COMPARISON
        ========================================= */

        .code-comparison {
          display: grid;

          grid-template-columns: 1fr 30px 1fr;

          align-items: center;

          gap: 8px;

          margin-bottom: 12px;
        }

        .code-column {
          overflow: hidden;

          border: 1px solid #e5e7eb;

          border-radius: 7px;
        }

        .code-column-header {
          padding: 7px 9px;

          border-bottom: 1px solid #e5e7eb;

          font-size: 7px;

          font-weight: 700;
        }

        .code-column-header.old {
          background: #fef2f2;

          color: #dc2626;
        }

        .code-column-header.new {
          background: #f0fdf4;

          color: #16a34a;
        }

        .code-column pre {
          min-height: 55px;

          margin: 0;

          padding: 10px;

          overflow-x: auto;

          background: #f8fafc;

          color: #475569;

          font-family: monospace;

          font-size: 8px;

          line-height: 1.6;
        }

        .arrow-column {
          display: flex;

          align-items: center;

          justify-content: center;

          color: #2563eb;

          font-size: 15px;

          font-weight: 700;
        }


        /* =========================================
           IMPACT / RECOMMENDATION
        ========================================= */

        .impact-box,
        .recommendation-box {
          display: flex;

          align-items: flex-start;

          gap: 9px;

          padding: 12px;

          margin-top: 8px;

          border-radius: 7px;
        }

        .impact-box {
          background: #fffaf5;

          border: 1px solid #fed7aa;
        }

        .recommendation-box {
          background: #f8fafc;

          border: 1px solid #e2e8f0;
        }

        .impact-icon,
        .recommendation-icon {
          width: 24px;
          height: 24px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 5px;

          font-size: 9px;

          font-weight: 700;
        }

        .impact-icon {
          background: #ffedd5;

          color: #ea580c;
        }

        .recommendation-icon {
          background: #dcfce7;

          color: #16a34a;
        }

        .impact-box p,
        .recommendation-box p {
          margin: 0;

          color: #6b7280;

          font-size: 9px;

          line-height: 1.6;
        }


        /* =========================================
           NO RESULTS
        ========================================= */

        .no-results {
          max-width: 1100px;

          margin: 0 auto;

          padding: 50px;

          text-align: center;

          border: 1px solid #e5e7eb;

          border-radius: 9px;
        }

        .no-results > div {
          width: 38px;
          height: 38px;

          margin: 0 auto 10px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #f0fdf4;

          color: #16a34a;

          font-weight: 700;
        }

        .no-results h3 {
          margin: 0;

          font-size: 13px;
        }

        .no-results p {
          color: #9ca3af;

          font-size: 9px;
        }


        /* =========================================
           AI ANALYSIS
        ========================================= */

        .ai-analysis {
          max-width: 1100px;

          margin: 20px auto 0;

          padding: 17px;

          display: flex;

          align-items: flex-start;

          gap: 11px;

          background: #eff6ff;

          border: 1px solid #bfdbfe;

          border-radius: 9px;
        }

        .ai-analysis-icon {
          width: 31px;
          height: 31px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          background: #dbeafe;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;
        }

        .ai-analysis strong {
          display: block;

          margin-bottom: 4px;

          color: #1e40af;

          font-size: 10px;
        }

        .ai-analysis p {
          margin: 0;

          color: #1e40af;

          opacity: 0.75;

          font-size: 9px;

          line-height: 1.6;
        }


        /* =========================================
           CHECKLIST
        ========================================= */

        .deployment-checklist {
          max-width: 1100px;

          margin: 20px auto 0;

          padding: 20px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 10px;
        }

        .checklist-badge {
          display: inline-block;

          color: #16a34a;

          font-size: 7px;

          font-weight: 700;

          letter-spacing: 0.6px;

          margin-bottom: 4px;
        }

        .checklist-header h3 {
          margin: 0;

          color: #374151;

          font-size: 14px;
        }

        .checklist-items {
          margin-top: 15px;

          display: grid;

          grid-template-columns:
            repeat(2, 1fr);

          gap: 8px;
        }

        .check-item {
          padding: 9px;

          display: flex;

          align-items: center;

          gap: 8px;

          border: 1px solid #f1f5f9;

          border-radius: 6px;

          color: #6b7280;

          font-size: 9px;
        }

        .check {
          width: 19px;
          height: 19px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #f0fdf4;

          color: #16a34a;

          font-size: 8px;

          font-weight: 700;
        }


        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 850px) {

          .change-stats {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .safety-summary {
            flex-direction: column;

            align-items: flex-start;
          }

          .risk-meter {
            width: 100%;
          }

        }


        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 600px) {

          .breaking-section {
            padding: 60px 15px;
          }

          .breaking-header h2 {
            font-size: 30px;
          }

          .breaking-header p {
            font-size: 14px;
          }

          .changes-toolbar {
            flex-direction: column;

            align-items: flex-start;
          }

          .filter-buttons {
            width: 100%;
          }

          .filter-button {
            flex: 1;
          }

          .code-comparison {
            grid-template-columns: 1fr;
          }

          .arrow-column {
            transform: rotate(90deg);
          }

          .checklist-items {
            grid-template-columns: 1fr;
          }

          .change-card-header {
            padding: 12px;
          }

          .title-row h4 {
            font-size: 10px;
          }

        }


        @media (max-width: 420px) {

          .change-stats {
            grid-template-columns: 1fr;
          }

          .summary-main {
            align-items: flex-start;
          }

        }

      `}</style>

    </section>
  );
}

export default BreakingChanges;