import React from "react";

function ProjectStats() {
  // Demo project statistics
  // Later these values will come from your backend/API.
  const stats = [
    {
      id: 1,
      label: "Files Analyzed",
      value: "42",
      description: "Source files scanned",
      icon: "▣",
      type: "blue",
    },
    {
      id: 2,
      label: "Lines of Code",
      value: "8,426",
      description: "Lines analyzed",
      icon: "≡",
      type: "purple",
    },
    {
      id: 3,
      label: "Functions",
      value: "186",
      description: "Functions detected",
      icon: "ƒ",
      type: "green",
    },
    {
      id: 4,
      label: "Dependencies",
      value: "64",
      description: "Dependencies mapped",
      icon: "⌘",
      type: "orange",
    },
    {
      id: 5,
      label: "Test Coverage",
      value: "74%",
      description: "Generated test coverage",
      icon: "✓",
      type: "cyan",
    },
    {
      id: 6,
      label: "Issues Found",
      value: "13",
      description: "Potential issues detected",
      icon: "!",
      type: "red",
    },
  ];

  return (
    <section className="stats-section" id="stats">

      {/* Header */}
      <div className="stats-header">

        <div className="stats-badge">
          PROJECT ANALYSIS
        </div>

        <h2>
          Codebase
          <span> Overview</span>
        </h2>

        <p>
          Get a quick overview of your legacy project
          after CodeOracle completes its analysis.
        </p>

      </div>


      {/* Stats Grid */}
      <div className="stats-container">

        {stats.map((stat) => (
          <div
            className="stat-card"
            key={stat.id}
          >

            {/* Icon */}
            <div className={`stat-icon ${stat.type}`}>
              {stat.icon}
            </div>


            {/* Content */}
            <div className="stat-content">

              <p className="stat-label">
                {stat.label}
              </p>

              <h3>
                {stat.value}
              </h3>

              <span className="stat-description">
                {stat.description}
              </span>

            </div>

          </div>
        ))}

      </div>


      {/* Analysis Status */}
      <div className="analysis-status">

        <div className="status-left">

          <div className="status-indicator"></div>

          <div>
            <strong>
              Analysis Complete
            </strong>

            <p>
              CodeOracle successfully analyzed your project.
            </p>
          </div>

        </div>


        <div className="status-right">

          <span>
            Python
          </span>

          <span>
            Java
          </span>

        </div>

      </div>


      {/* CSS */}
      <style>{`

        * {
          box-sizing: border-box;
        }


        /* =========================
           SECTION
        ========================= */

        .stats-section {
          width: 100%;

          padding: 90px 20px;

          background: #f8fafc;

          color: #111827;
        }


        /* =========================
           HEADER
        ========================= */

        .stats-header {
          max-width: 720px;

          margin: 0 auto 45px;

          text-align: center;
        }

        .stats-badge {
          display: inline-block;

          padding: 7px 14px;

          border-radius: 20px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 11px;

          font-weight: 700;

          letter-spacing: 1px;

          margin-bottom: 15px;
        }

        .stats-header h2 {
          margin: 0;

          font-size: 40px;

          line-height: 1.2;

          letter-spacing: -1px;
        }

        .stats-header h2 span {
          color: #2563eb;
        }

        .stats-header p {
          margin-top: 16px;

          color: #6b7280;

          font-size: 15px;

          line-height: 1.7;
        }


        /* =========================
           STATS GRID
        ========================= */

        .stats-container {
          max-width: 1100px;

          margin: 0 auto;

          display: grid;

          grid-template-columns: repeat(3, 1fr);

          gap: 18px;
        }


        /* =========================
           STAT CARD
        ========================= */

        .stat-card {
          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 14px;

          padding: 24px;

          display: flex;

          align-items: flex-start;

          gap: 16px;

          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            border-color 0.2s ease;
        }

        .stat-card:hover {
          transform: translateY(-3px);

          border-color: #d1d5db;

          box-shadow:
            0 10px 25px rgba(0, 0, 0, 0.06);
        }


        /* =========================
           ICON
        ========================= */

        .stat-icon {
          width: 45px;

          height: 45px;

          flex-shrink: 0;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 10px;

          font-size: 18px;

          font-weight: 700;
        }


        /* Icon Types */

        .stat-icon.blue {
          background: #eff6ff;

          color: #2563eb;
        }

        .stat-icon.purple {
          background: #f5f3ff;

          color: #7c3aed;
        }

        .stat-icon.green {
          background: #f0fdf4;

          color: #16a34a;
        }

        .stat-icon.orange {
          background: #fff7ed;

          color: #ea580c;
        }

        .stat-icon.cyan {
          background: #ecfeff;

          color: #0891b2;
        }

        .stat-icon.red {
          background: #fef2f2;

          color: #dc2626;
        }


        /* =========================
           CONTENT
        ========================= */

        .stat-content {
          min-width: 0;
        }

        .stat-label {
          margin: 0;

          color: #6b7280;

          font-size: 13px;

          font-weight: 500;
        }

        .stat-content h3 {
          margin: 5px 0 3px;

          color: #111827;

          font-size: 27px;

          line-height: 1.2;

          font-weight: 700;
        }

        .stat-description {
          color: #9ca3af;

          font-size: 11px;
        }


        /* =========================
           ANALYSIS STATUS
        ========================= */

        .analysis-status {
          max-width: 1100px;

          margin: 25px auto 0;

          padding: 18px 22px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 12px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 20px;
        }


        /* =========================
           STATUS LEFT
        ========================= */

        .status-left {
          display: flex;

          align-items: center;

          gap: 12px;
        }

        .status-indicator {
          width: 10px;

          height: 10px;

          border-radius: 50%;

          background: #22c55e;

          box-shadow:
            0 0 0 4px #dcfce7;
        }

        .status-left strong {
          display: block;

          font-size: 13px;

          color: #111827;
        }

        .status-left p {
          margin: 3px 0 0;

          font-size: 11px;

          color: #6b7280;
        }


        /* =========================
           STATUS RIGHT
        ========================= */

        .status-right {
          display: flex;

          gap: 8px;
        }

        .status-right span {
          padding: 6px 10px;

          border-radius: 6px;

          background: #f3f4f6;

          color: #4b5563;

          font-size: 11px;

          font-weight: 600;
        }


        /* =========================
           TABLET
        ========================= */

        @media (max-width: 850px) {

          .stats-container {
            grid-template-columns: repeat(2, 1fr);
          }

          .stats-header h2 {
            font-size: 34px;
          }

        }


        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 550px) {

          .stats-section {
            padding: 60px 15px;
          }

          .stats-header h2 {
            font-size: 29px;
          }

          .stats-header p {
            font-size: 14px;
          }

          .stats-container {
            grid-template-columns: 1fr;
          }

          .analysis-status {
            flex-direction: column;

            align-items: flex-start;
          }

          .status-right {
            width: 100%;
          }

        }

      `}</style>

    </section>
  );
}

export default ProjectStats;