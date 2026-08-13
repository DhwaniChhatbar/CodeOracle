import React, { useState } from "react";
import { generateTests } from "../services/api";

import GeneratedTests from "../components/GeneratedTests";
import Explanation from "../components/Explanation";
import DependencyGraph from "../components/DependencyGraph";
import RefactoredCode from "../components/RefactoredCode";
import BreakingChanges from "../components/BreakingChanges";
import CodeViewer from "../components/CodeViewer";

function Dashboard({ projectId }) {
  const [activeTab, setActiveTab] = useState("overview");

  const [project, setProject] = useState({
    name: "legacy-project",
    language: "Python",
    secondaryLanguage: "JavaScript",
    files: 42,
    lines: 8476,
    functions: 318,
    dependencies: 57,
  });

  const [isGeneratingTests, setIsGeneratingTests] = useState(false);
  const [testGenerationError, setTestGenerationError] = useState("");

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      icon: "⌂",
    },
    {
      id: "explanation",
      label: "Explanation",
      icon: "AI",
    },
    {
      id: "dependencies",
      label: "Dependency Graph",
      icon: "↗",
    },
    {
      id: "tests",
      label: "Generated Tests",
      icon: "✓",
    },
    {
      id: "refactor",
      label: "Refactored Code",
      icon: "</>",
    },
    {
      id: "breaking",
      label: "Breaking Changes",
      icon: "!",
    },
  ];

  const stats = [
    {
      label: "Files Analyzed",
      value: project.files,
      suffix: "",
      icon: "▣",
    },
    {
      label: "Lines of Code",
      value: project.lines.toLocaleString(),
      suffix: "",
      icon: "#",
    },
    {
      label: "Functions",
      value: project.functions,
      suffix: "",
      icon: "()",
    },
    {
      label: "Dependencies",
      value: project.dependencies,
      suffix: "",
      icon: "↗",
    },
  ];

  const handleNewAnalysis = () => {
    window.location.hash = "upload";
  };

  // =========================================================
  // HANDLE TAB CHANGE
  // =========================================================

  const handleTabChange = async (tabId) => {
    if (tabId !== "tests") {
      setActiveTab(tabId);
      return;
    }

    if (!projectId) {
      setTestGenerationError(
        "Project ID is missing. Please upload and analyze a project first."
      );

      return;
    }

    setTestGenerationError("");
    setIsGeneratingTests(true);

    try {
      // First generate and save the tests in the backend.
      // Only after that succeeds do we open the Tests tab.
      await generateTests(projectId);

      setActiveTab("tests");

    } catch (error) {
      console.error(
        "Failed to generate tests:",
        error
      );

      setTestGenerationError(
        error.message ||
          "Failed to generate unit tests."
      );

    } finally {
      setIsGeneratingTests(false);
    }
  };

  // =========================================================
  // OVERVIEW
  // =========================================================

  const renderOverview = () => {
    return (
      <div className="overview-content">

        {/* =================================================
            PROJECT SUMMARY
        ================================================= */}

        <div className="section-title">
          <div>
            <span className="section-label">
              PROJECT ANALYSIS
            </span>

            <h2>
              Codebase overview
            </h2>

            <p>
              AI-generated insights from your legacy project.
            </p>
          </div>

          <div className="analysis-status">
            <span className="status-dot"></span>
            Analysis Complete
          </div>
        </div>


        {/* =================================================
            STAT CARDS
        ================================================= */}

        <div className="stats-grid">

          {stats.map((stat) => (
            <div
              className="stat-card"
              key={stat.label}
            >

              <div className="stat-top">

                <div className="stat-icon">
                  {stat.icon}
                </div>

                <span className="stat-arrow">
                  ↗
                </span>

              </div>

              <div className="stat-value">
                {stat.value}
              </div>

              <div className="stat-label">
                {stat.label}
              </div>

            </div>
          ))}

        </div>


        {/* =================================================
            LANGUAGE INFORMATION
        ================================================= */}

        <div className="two-column">

          <div className="dashboard-card">

            <div className="card-header">

              <div>
                <span className="card-label">
                  LANGUAGES
                </span>

                <h3>
                  Detected languages
                </h3>
              </div>

              <span className="card-icon">
                {"</>"}
              </span>

            </div>


            <div className="language-list">

              <div className="language-item">

                <div className="language-name">
                  <span className="language-dot python"></span>

                  <strong>
                    Python
                  </strong>
                </div>

                <span>
                  Primary
                </span>

              </div>


              <div className="language-item">

                <div className="language-name">
                  <span className="language-dot javascript"></span>

                  <strong>
                    JavaScript
                  </strong>
                </div>

                <span>
                  Secondary
                </span>

              </div>

            </div>

          </div>


          {/* =================================================
              HEALTH SCORE
          ================================================= */}

          <div className="dashboard-card">

            <div className="card-header">

              <div>
                <span className="card-label">
                  CODE QUALITY
                </span>

                <h3>
                  Legacy health score
                </h3>
              </div>

              <span className="health-score">
                72
              </span>

            </div>


            <div className="health-bar">

              <div
                className="health-fill"
                style={{
                  width: "72%",
                }}
              ></div>

            </div>

            <div className="health-footer">

              <span>
                Moderate
              </span>

              <span>
                72 / 100
              </span>

            </div>

          </div>

        </div>


        {/* =================================================
            AI SUMMARY
        ================================================= */}

        <div className="dashboard-card ai-summary">

          <div className="ai-summary-header">

            <div className="ai-icon">
              AI
            </div>

            <div>

              <span className="card-label">
                CODEORACLE AI
              </span>

              <h3>
                What we found
              </h3>

            </div>

          </div>


          <p>
            This project contains a moderately complex legacy
            architecture with several tightly coupled modules.
            The analysis identified reusable business logic,
            duplicated functions and dependencies that could
            be modernized safely.
          </p>


          <div className="summary-points">

            <div>
              <span className="point-check">
                ✓
              </span>

              <span>
                Core business logic identified
              </span>
            </div>

            <div>
              <span className="point-check">
                ✓
              </span>

              <span>
                Dependency relationships mapped
              </span>
            </div>

            <div>
              <span className="point-warning">
                !
              </span>

              <span>
                Potential breaking changes detected
              </span>
            </div>

          </div>

        </div>


        {/* =================================================
            TEST COVERAGE
        ================================================= */}

        <div className="dashboard-card">

          <div className="card-header">

            <div>
              <span className="card-label">
                GENERATED TESTS
              </span>

              <h3>
                Test coverage
              </h3>
            </div>

            <span className="coverage-value">
              {isGeneratingTests
                ? "..."
                : testGenerationError
                ? "--"
                : "Not run"}
            </span>

          </div>


          <div className="coverage-container">

            <div className="coverage-circle">

              <div className="coverage-inner">
                <strong>
                  {isGeneratingTests
                    ? "..."
                    : "--"}
                </strong>

                <span>
                  coverage
                </span>
              </div>

            </div>


            <div className="coverage-details">

              <div className="coverage-row">

                <span>
                  Lines covered
                </span>

                <strong>
                  Not executed
                </strong>

              </div>

              <div className="coverage-row">

                <span>
                  Tests generated
                </span>

                <strong>
                  {isGeneratingTests
                    ? "Generating..."
                    : "Open Generated Tests"}
                </strong>

              </div>

              <div className="coverage-row">

                <span>
                  Tests passed
                </span>

                <strong className="passed">
                  Not executed
                </strong>

              </div>

              <div className="coverage-row">

                <span>
                  Tests failed
                </span>

                <strong className="failed">
                  Not executed
                </strong>

              </div>

            </div>

          </div>

          {testGenerationError && (
            <div className="test-generation-error">
              {testGenerationError}
            </div>
          )}

        </div>


        {/* =================================================
            QUICK ACTIONS
        ================================================= */}

        <div className="quick-actions">

          <button
            onClick={() =>
              handleTabChange("explanation")
            }
          >
            <span>
              AI Explanation
            </span>

            <span>
              →
            </span>
          </button>


          <button
            onClick={() =>
              handleTabChange("dependencies")
            }
          >
            <span>
              View Dependencies
            </span>

            <span>
              →
            </span>
          </button>


          <button
            onClick={() =>
              handleTabChange("tests")
            }
          >
            <span>
              View Tests
            </span>

            <span>
              →
            </span>
          </button>

        </div>

      </div>
    );
  };


  // =========================================================
  // PLACEHOLDER
  // =========================================================

  const renderPlaceholder = (
    title,
    description,
    icon
  ) => {
    return (
      <div className="placeholder-page">

        <div className="placeholder-icon">
          {icon}
        </div>

        <span className="section-label">
          CODEORACLE MODULE
        </span>

        <h2>
          {title}
        </h2>

        <p>
          {description}
        </p>

        <div className="coming-soon">
          Analysis results will appear here.
        </div>

      </div>
    );
  };


  // =========================================================
  // CONTENT
  // =========================================================

  const renderContent = () => {

    switch (activeTab) {

      case "explanation":
        return renderPlaceholder(
          "AI Code Explanation",
          "Understand your legacy code at module, class and function level.",
          "AI"
        );

      case "dependencies":
        return renderPlaceholder(
          "Dependency Graph",
          "Explore relationships between modules, functions and external libraries.",
          "↗"
        );

      case "tests":
        return (
          <>
            {isGeneratingTests && (
              <div className="test-generation-banner">
                Generating unit tests with CodeOracle AI...
              </div>
            )}

            {testGenerationError && (
              <div className="test-generation-error">
                {testGenerationError}
              </div>
            )}

            <GeneratedTests
              projectId={projectId}
            />
          </>
        );

      case "refactor":
        return (
          <RefactoredCode
            projectId={projectId}
          />
        );

      case "breaking":
        return (
          <BreakingChanges
            projectId={projectId}
          />
        );

      default:
        return renderOverview();
    }
  };


  return (
    <div
      className="dashboard"
      id="dashboard"
    >

      {/* =====================================================
          TOP NAVIGATION
      ====================================================== */}

      <header className="dashboard-header">

        <div className="brand">

          <div className="brand-mark">
            CO
          </div>

          <div>

            <strong>
              CodeOracle
            </strong>

            <span>
              Legacy Code Intelligence
            </span>

          </div>

        </div>


        <div className="header-actions">

          <div className="project-name">
            <span className="project-dot"></span>

            {project.name}
          </div>

          <button
            className="new-analysis"
            onClick={handleNewAnalysis}
          >
            + New Analysis
          </button>

        </div>

      </header>


      {/* =====================================================
          PROJECT BAR
      ====================================================== */}

      <div className="project-bar">

        <div className="project-information">

          <div className="project-icon">
            {"</>"}
          </div>

          <div>

            <h1>
              {project.name}
            </h1>

            <p>
              {project.language} + {project.secondaryLanguage}
              <span>•</span>
              Analyzed just now
            </p>

          </div>

        </div>


        <div className="project-actions">

          <button>
            Export Report
          </button>

          <button>
            Download
          </button>

        </div>

      </div>


      {/* =====================================================
          TABS
      ====================================================== */}

      <nav className="dashboard-tabs">

        {tabs.map((tab) => (

          <button
            key={tab.id}
            className={
              activeTab === tab.id
                ? "tab active"
                : "tab"
            }
            onClick={() =>
              handleTabChange(tab.id)
            }
          >

            <span className="tab-icon">
              {tab.icon}
            </span>

            <span>
              {tab.label}
            </span>

          </button>

        ))}

      </nav>


      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <main className="dashboard-main">

        {renderContent()}

      </main>


      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="dashboard-footer">

        <span>
          CodeOracle
        </span>

        <span>
          AI-powered legacy code modernization
        </span>

        <span>
          HACKORBIT
        </span>

      </footer>


      {/* =====================================================
          CSS
      ====================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }


        /* =================================================
           MAIN DASHBOARD
        ================================================= */

        .dashboard {
          min-height: 100vh;

          background: #f8fafc;

          color: #111827;

          font-family:
            Inter,
            Arial,
            sans-serif;
        }


        /* =================================================
           HEADER
        ================================================= */

        .dashboard-header {
          height: 65px;

          padding:
            0 35px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          border-bottom:
            1px solid
            #e5e7eb;

          background: #ffffff;
        }


        .brand {
          display: flex;

          align-items: center;

          gap: 9px;
        }


        .brand-mark {
          width: 32px;
          height: 32px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 6px;

          background: #2563eb;

          color: #ffffff;

          font-family: monospace;

          font-size: 9px;

          font-weight: 800;
        }


        .brand strong {
          display: block;

          color: #111827;

          font-size: 11px;
        }


        .brand span {
          display: block;

          margin-top: 2px;

          color: #94a3b8;

          font-size: 6px;
        }


        .header-actions {
          display: flex;

          align-items: center;

          gap: 12px;
        }


        .project-name {
          display: flex;

          align-items: center;

          gap: 6px;

          color: #64748b;

          font-family: monospace;

          font-size: 7px;
        }


        .project-dot {
          width: 5px;
          height: 5px;

          border-radius: 50%;

          background: #16a34a;
        }


        .new-analysis {
          padding: 8px 11px;

          border: none;

          border-radius: 5px;

          background: #2563eb;

          color: #ffffff;

          font-size: 7px;

          font-weight: 700;

          cursor: pointer;
        }


        .new-analysis:hover {
          background: #1d4ed8;
        }


        /* =================================================
           PROJECT BAR
        ================================================= */

        .project-bar {
          max-width: 1200px;

          margin: 0 auto;

          padding:
            28px
            25px
            20px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 20px;
        }


        .project-information {
          display: flex;

          align-items: center;

          gap: 12px;
        }


        .project-icon {
          width: 42px;
          height: 42px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 8px;

          background: #eff6ff;

          color: #2563eb;

          font-family: monospace;

          font-size: 9px;

          font-weight: 700;
        }


        .project-information h1 {
          margin: 0;

          color: #111827;

          font-size: 18px;

          letter-spacing: -0.5px;
        }


        .project-information p {
          margin: 5px 0 0;

          display: flex;

          align-items: center;

          gap: 7px;

          color: #94a3b8;

          font-size: 7px;
        }


        .project-actions {
          display: flex;

          gap: 7px;
        }


        .project-actions button {
          padding: 8px 11px;

          border:
            1px solid
            #e2e8f0;

          border-radius: 5px;

          background: #ffffff;

          color: #64748b;

          font-size: 7px;

          cursor: pointer;
        }


        .project-actions button:hover {
          border-color: #bfdbfe;

          color: #2563eb;
        }


        /* =================================================
           TABS
        ================================================= */

        .dashboard-tabs {
          max-width: 1200px;

          margin: 0 auto;

          padding:
            0 25px;

          display: flex;

          gap: 2px;

          overflow-x: auto;

          border-bottom:
            1px solid
            #e5e7eb;
        }


        .tab {
          padding:
            11px
            12px;

          display: flex;

          align-items: center;

          gap: 6px;

          flex-shrink: 0;

          border: none;

          border-bottom:
            2px solid
            transparent;

          background: transparent;

          color: #94a3b8;

          font-size: 7px;

          font-weight: 600;

          cursor: pointer;
        }


        .tab:hover {
          color: #2563eb;
        }


        .tab.active {
          border-bottom-color: #2563eb;

          color: #2563eb;
        }


        .tab-icon {
          font-family: monospace;

          font-size: 7px;
        }


        /* =================================================
           MAIN
        ================================================= */

        .dashboard-main {
          max-width: 1200px;

          min-height: 700px;

          margin: 0 auto;

          padding:
            30px
            25px;
        }


        /* =================================================
           SECTION TITLE
        ================================================= */

        .section-title {
          margin-bottom: 20px;

          display: flex;

          align-items: flex-end;

          justify-content: space-between;

          gap: 20px;
        }


        .section-label {
          display: block;

          margin-bottom: 5px;

          color: #2563eb;

          font-size: 6px;

          font-weight: 800;

          letter-spacing: 1px;
        }


        .section-title h2 {
          margin: 0;

          color: #111827;

          font-size: 22px;

          letter-spacing: -0.7px;
        }


        .section-title p {
          margin: 5px 0 0;

          color: #94a3b8;

          font-size: 8px;
        }


        .analysis-status {
          padding:
            7px
            9px;

          display: flex;

          align-items: center;

          gap: 6px;

          border:
            1px solid
            #bbf7d0;

          border-radius: 5px;

          background: #f0fdf4;

          color: #15803d;

          font-size: 7px;

          font-weight: 700;
        }


        .status-dot {
          width: 5px;
          height: 5px;

          border-radius: 50%;

          background: #16a34a;
        }


        /* =================================================
           STATS
        ================================================= */

        .stats-grid {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 10px;

          margin-bottom: 12px;
        }


        .stat-card {
          padding: 16px;

          border:
            1px solid
            #e5e7eb;

          border-radius: 8px;

          background: #ffffff;
        }


        .stat-top {
          display: flex;

          align-items: center;

          justify-content: space-between;
        }


        .stat-icon {
          width: 28px;
          height: 28px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 5px;

          background: #eff6ff;

          color: #2563eb;

          font-family: monospace;

          font-size: 7px;

          font-weight: 700;
        }


        .stat-arrow {
          color: #cbd5e1;

          font-size: 9px;
        }


        .stat-value {
          margin-top: 18px;

          color: #111827;

          font-family: monospace;

          font-size: 21px;

          font-weight: 700;
        }


        .stat-label {
          margin-top: 4px;

          color: #94a3b8;

          font-size: 7px;
        }


        /* =================================================
           TWO COLUMN
        ================================================= */

        .two-column {
          display: grid;

          grid-template-columns:
            1fr 1fr;

          gap: 10px;

          margin-bottom: 10px;
        }


        /* =================================================
           CARDS
        ================================================= */

        .dashboard-card {
          padding: 18px;

          margin-bottom: 10px;

          border:
            1px solid
            #e5e7eb;

          border-radius: 8px;

          background: #ffffff;
        }


        .two-column .dashboard-card {
          margin-bottom: 0;
        }


        .card-header {
          display: flex;

          align-items: flex-start;

          justify-content: space-between;
        }


        .card-label {
          display: block;

          margin-bottom: 4px;

          color: #2563eb;

          font-size: 6px;

          font-weight: 800;

          letter-spacing: 0.7px;
        }


        .card-header h3 {
          margin: 0;

          color: #374151;

          font-size: 11px;
        }


        .card-icon {
          width: 27px;
          height: 27px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 5px;

          background: #f8fafc;

          color: #64748b;

          font-family: monospace;

          font-size: 7px;
        }


        /* =================================================
           LANGUAGES
        ================================================= */

        .language-list {
          margin-top: 18px;
        }


        .language-item {
          padding: 9px 0;

          display: flex;

          align-items: center;

          justify-content: space-between;

          border-bottom:
            1px solid
            #f1f5f9;

          color: #94a3b8;

          font-size: 7px;
        }


        .language-item:last-child {
          border-bottom: none;
        }


        .language-name {
          display: flex;

          align-items: center;

          gap: 7px;
        }


        .language-name strong {
          color: #374151;

          font-size: 8px;
        }


        .language-dot {
          width: 7px;
          height: 7px;

          border-radius: 50%;
        }


        .language-dot.python {
          background: #2563eb;
        }


        .language-dot.javascript {
          background: #111827;
        }


        /* =================================================
           HEALTH
        ================================================= */

        .health-score {
          color: #2563eb;

          font-family: monospace;

          font-size: 20px;

          font-weight: 700;
        }


        .health-bar {
          width: 100%;

          height: 7px;

          margin-top: 22px;

          overflow: hidden;

          border-radius: 10px;

          background: #e2e8f0;
        }


        .health-fill {
          height: 100%;

          border-radius: 10px;

          background: #2563eb;
        }


        .health-footer {
          margin-top: 7px;

          display: flex;

          justify-content: space-between;

          color: #94a3b8;

          font-size: 7px;
        }


        /* =================================================
           AI SUMMARY
        ================================================= */

        .ai-summary {
          padding: 20px;
        }


        .ai-summary-header {
          display: flex;

          align-items: center;

          gap: 9px;
        }


        .ai-icon {
          width: 35px;
          height: 35px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          background: #eff6ff;

          color: #2563eb;

          font-family: monospace;

          font-size: 8px;

          font-weight: 700;
        }


        .ai-summary p {
          max-width: 900px;

          margin: 15px 0;

          color: #64748b;

          font-size: 8px;

          line-height: 1.8;
        }


        .summary-points {
          display: flex;

          flex-wrap: wrap;

          gap: 10px 25px;
        }


        .summary-points > div {
          display: flex;

          align-items: center;

          gap: 6px;

          color: #64748b;

          font-size: 7px;
        }


        .point-check,
        .point-warning {
          width: 16px;
          height: 16px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 4px;

          font-size: 7px;

          font-weight: 700;
        }


        .point-check {
          background: #f0fdf4;

          color: #16a34a;
        }


        .point-warning {
          background: #fff7ed;

          color: #ea580c;
        }


        /* =================================================
           COVERAGE
        ================================================= */

        .coverage-value {
          color: #64748b;

          font-family: monospace;

          font-size: 18px;

          font-weight: 700;
        }


        .coverage-container {
          margin-top: 18px;

          display: flex;

          align-items: center;

          gap: 35px;
        }


        .coverage-circle {
          width: 100px;
          height: 100px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background:
            conic-gradient(
              #94a3b8 0%,
              #e2e8f0 0%
            );
        }


        .coverage-inner {
          width: 76px;
          height: 76px;

          display: flex;

          align-items: center;
          justify-content: center;

          flex-direction: column;

          border-radius: 50%;

          background: #ffffff;
        }


        .coverage-inner strong {
          color: #111827;

          font-family: monospace;

          font-size: 16px;
        }


        .coverage-inner span {
          margin-top: 2px;

          color: #94a3b8;

          font-size: 6px;
        }


        .coverage-details {
          flex: 1;
        }


        .coverage-row {
          padding: 7px 0;

          display: flex;

          align-items: center;

          justify-content: space-between;

          border-bottom:
            1px solid
            #f1f5f9;

          color: #94a3b8;

          font-size: 7px;
        }


        .coverage-row:last-child {
          border-bottom: none;
        }


        .coverage-row strong {
          color: #374151;

          font-family: monospace;

          font-size: 8px;
        }


        .coverage-row .passed {
          color: #16a34a;
        }


        .coverage-row .failed {
          color: #dc2626;
        }


        .test-generation-banner {
          margin-bottom: 15px;

          padding: 12px;

          border:
            1px solid
            #bfdbfe;

          border-radius: 7px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 8px;

          text-align: center;
        }


        .test-generation-error {
          margin-top: 15px;

          padding: 10px 12px;

          border:
            1px solid
            #fecaca;

          border-radius: 6px;

          background: #fef2f2;

          color: #b91c1c;

          font-size: 7px;
        }


        /* =================================================
           QUICK ACTIONS
        ================================================= */

        .quick-actions {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 8px;

          margin-top: 10px;
        }


        .quick-actions button {
          padding: 11px 13px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          border:
            1px solid
            #e5e7eb;

          border-radius: 6px;

          background: #ffffff;

          color: #64748b;

          font-size: 7px;

          cursor: pointer;
        }


        .quick-actions button:hover {
          border-color: #bfdbfe;

          color: #2563eb;

          background: #f8fbff;
        }


        /* =================================================
           PLACEHOLDER
        ================================================= */

        .placeholder-page {
          min-height: 550px;

          display: flex;

          align-items: center;

          justify-content: center;

          flex-direction: column;

          text-align: center;

          border:
            1px dashed
            #cbd5e1;

          border-radius: 10px;

          background: #ffffff;
        }


        .placeholder-icon {
          width: 55px;
          height: 55px;

          display: flex;

          align-items: center;
          justify-content: center;

          margin-bottom: 15px;

          border-radius: 10px;

          background: #eff6ff;

          color: #2563eb;

          font-family: monospace;

          font-size: 11px;

          font-weight: 700;
        }


        .placeholder-page h2 {
          margin: 0;

          color: #374151;

          font-size: 20px;
        }


        .placeholder-page p {
          max-width: 450px;

          margin: 8px auto;

          color: #94a3b8;

          font-size: 8px;

          line-height: 1.7;
        }


        .coming-soon {
          margin-top: 15px;

          padding: 8px 11px;

          border:
            1px solid
            #e2e8f0;

          border-radius: 5px;

          color: #94a3b8;

          font-family: monospace;

          font-size: 6px;
        }


        /* =================================================
           FOOTER
        ================================================= */

        .dashboard-footer {
          max-width: 1200px;

          margin: 0 auto;

          padding:
            20px 25px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          border-top:
            1px solid
            #e5e7eb;

          color: #94a3b8;

          font-size: 6px;
        }


        .dashboard-footer span:first-child {
          color: #2563eb;

          font-weight: 700;
        }


        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 800px) {

          .dashboard-header {
            padding: 0 15px;
          }

          .project-name {
            display: none;
          }

          .project-bar {
            padding:
              20px
              15px;
          }

          .project-actions {
            display: none;
          }

          .dashboard-tabs {
            padding: 0 15px;
          }

          .dashboard-main {
            padding:
              25px
              15px;
          }

          .stats-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .two-column {
            grid-template-columns: 1fr;
          }

          .quick-actions {
            grid-template-columns: 1fr;
          }

          .section-title {
            align-items: flex-start;

            flex-direction: column;
          }

          .coverage-container {
            gap: 20px;
          }

        }


        @media (max-width: 500px) {

          .brand span {
            display: none;
          }

          .new-analysis {
            padding: 7px 8px;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .coverage-container {
            flex-direction: column;

            align-items: flex-start;
          }

          .dashboard-footer {
            flex-direction: column;

            gap: 6px;
          }

        }

      `}</style>

    </div>
  );
}

export default Dashboard;