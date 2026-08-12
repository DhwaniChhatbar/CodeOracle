import React, { useMemo, useState } from "react";

function DependencyGraph() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [zoom, setZoom] = useState(1);

  /*
   * DEMO DATA
   *
   * Later this data will come from your backend.
   */

  const nodes = [
    {
      id: "customer",
      name: "customer.py",
      type: "python",
      x: 130,
      y: 170,
      description:
        "Handles customer registration, validation and customer lookup.",
      dependencies: ["database", "utils"],
      dependents: ["account", "transaction"],
    },

    {
      id: "account",
      name: "account.py",
      type: "python",
      x: 380,
      y: 90,
      description:
        "Manages bank accounts, deposits and withdrawals.",
      dependencies: [
        "customer",
        "database",
        "transaction",
      ],
      dependents: [],
    },

    {
      id: "transaction",
      name: "transaction.py",
      type: "python",
      x: 380,
      y: 270,
      description:
        "Creates and retrieves financial transaction records.",
      dependencies: ["account", "database"],
      dependents: ["account"],
    },

    {
      id: "database",
      name: "database.py",
      type: "database",
      x: 650,
      y: 180,
      description:
        "Provides database connection and query execution functionality.",
      dependencies: [],
      dependents: [
        "customer",
        "account",
        "transaction",
      ],
    },

    {
      id: "utils",
      name: "utils.py",
      type: "utility",
      x: 130,
      y: 360,
      description:
        "Contains common validation and formatting helper functions.",
      dependencies: [],
      dependents: ["customer"],
    },

    {
      id: "config",
      name: "config.py",
      type: "config",
      x: 650,
      y: 360,
      description:
        "Stores application configuration and environment settings.",
      dependencies: [],
      dependents: ["database"],
    },
  ];

  /*
   * Dependency connections
   */

  const connections = [
    ["customer", "database"],
    ["customer", "utils"],
    ["account", "customer"],
    ["account", "database"],
    ["account", "transaction"],
    ["transaction", "database"],
    ["transaction", "account"],
    ["database", "config"],
  ];

  /*
   * Search
   */

  const filteredNodes = useMemo(() => {
    if (!searchTerm.trim()) {
      return nodes;
    }

    const search = searchTerm.toLowerCase();

    return nodes.filter((node) =>
      node.name.toLowerCase().includes(search)
    );
  }, [searchTerm]);

  /*
   * Select node
   */

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };

  /*
   * Zoom
   */

  const zoomIn = () => {
    setZoom((previous) =>
      Math.min(previous + 0.1, 1.6)
    );
  };

  const zoomOut = () => {
    setZoom((previous) =>
      Math.max(previous - 0.1, 0.6)
    );
  };

  const resetZoom = () => {
    setZoom(1);
  };

  /*
   * Find node
   */

  const getNode = (id) => {
    return nodes.find((node) => node.id === id);
  };

  return (
    <section
      className="dependency-section"
      id="dependency-graph"
    >

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="dependency-header">

        <div className="dependency-badge">
          CODE DEPENDENCY ANALYSIS
        </div>

        <h2>
          Dependency
          <span> Graph</span>
        </h2>

        <p>
          Visualize how modules, files and components
          depend on each other inside your legacy codebase.
        </p>

      </div>


      {/* =====================================================
          TOP STATS
      ====================================================== */}

      <div className="graph-stats">

        <div className="graph-stat">

          <div className="stat-icon">
            ◇
          </div>

          <div>
            <span>Nodes</span>
            <strong>{nodes.length}</strong>
          </div>

        </div>


        <div className="graph-stat">

          <div className="stat-icon">
            ↗
          </div>

          <div>
            <span>Dependencies</span>
            <strong>{connections.length}</strong>
          </div>

        </div>


        <div className="graph-stat">

          <div className="stat-icon">
            PY
          </div>

          <div>
            <span>Language</span>
            <strong>Python</strong>
          </div>

        </div>


        <div className="graph-stat">

          <div className="stat-icon">
            AI
          </div>

          <div>
            <span>Analysis</span>
            <strong>Complete</strong>
          </div>

        </div>

      </div>


      {/* =====================================================
          GRAPH CARD
      ====================================================== */}

      <div className="graph-card">

        {/* Toolbar */}

        <div className="graph-toolbar">

          <div className="toolbar-left">

            <h3>
              Project Architecture
            </h3>

            <span className="live-badge">
              LIVE
            </span>

          </div>


          <div className="toolbar-right">

            {/* Search */}

            <div className="graph-search">

              <span>
                ⌕
              </span>

              <input
                type="text"
                placeholder="Search file..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />

            </div>


            {/* Zoom */}

            <div className="zoom-controls">

              <button
                onClick={zoomOut}
                title="Zoom out"
              >
                −
              </button>

              <span>
                {Math.round(zoom * 100)}%
              </span>

              <button
                onClick={zoomIn}
                title="Zoom in"
              >
                +
              </button>

              <button
                onClick={resetZoom}
                title="Reset zoom"
              >
                ⟳
              </button>

            </div>

          </div>

        </div>


        {/* =================================================
            GRAPH AREA
        ================================================== */}

        <div className="graph-wrapper">

          <div
            className="graph-canvas"
            style={{
              transform: `scale(${zoom})`,
            }}
          >

            {/* SVG Connections */}

            <svg
              className="connection-layer"
              width="850"
              height="500"
              viewBox="0 0 850 500"
            >

              <defs>

                <marker
                  id="arrow"
                  markerWidth="10"
                  markerHeight="10"
                  refX="8"
                  refY="3"
                  orient="auto"
                  markerUnits="strokeWidth"
                >
                  <path
                    d="M0,0 L0,6 L9,3 z"
                    fill="#94a3b8"
                  />
                </marker>

              </defs>


              {connections.map(
                ([fromId, toId], index) => {

                  const from = getNode(fromId);
                  const to = getNode(toId);

                  if (!from || !to) {
                    return null;
                  }

                  const isHighlighted =
                    selectedNode &&
                    (
                      selectedNode.id === fromId ||
                      selectedNode.id === toId
                    );

                  return (
                    <line
                      key={index}
                      x1={from.x + 75}
                      y1={from.y + 35}
                      x2={to.x + 75}
                      y2={to.y + 35}
                      stroke={
                        isHighlighted
                          ? "#2563eb"
                          : "#cbd5e1"
                      }
                      strokeWidth={
                        isHighlighted ? 2.5 : 1.5
                      }
                      markerEnd="url(#arrow)"
                    />
                  );
                }
              )}

            </svg>


            {/* =================================================
                NODES
            ================================================== */}

            {nodes.map((node) => {

              const isVisible =
                filteredNodes.some(
                  (item) => item.id === node.id
                );

              const isSelected =
                selectedNode?.id === node.id;

              const isConnected =
                selectedNode &&
                (
                  selectedNode.dependencies.includes(
                    node.id
                  ) ||
                  selectedNode.dependents.includes(
                    node.id
                  )
                );

              if (!isVisible) {
                return null;
              }

              return (
                <button
                  key={node.id}
                  className={`
                    graph-node
                    ${isSelected ? "selected" : ""}
                    ${
                      isConnected
                        ? "connected"
                        : ""
                    }
                  `}
                  style={{
                    left: node.x,
                    top: node.y,
                  }}
                  onClick={() =>
                    handleNodeClick(node)
                  }
                >

                  <div
                    className={`
                      node-icon
                      ${node.type}
                    `}
                  >
                    {node.type === "database"
                      ? "DB"
                      : node.type === "utility"
                      ? "UT"
                      : node.type === "config"
                      ? "CF"
                      : "PY"}
                  </div>

                  <div className="node-info">

                    <strong>
                      {node.name}
                    </strong>

                    <span>
                      {node.dependencies.length} dependencies
                    </span>

                  </div>

                </button>
              );
            })}

          </div>


          {/* Empty Search Result */}

          {filteredNodes.length === 0 && (

            <div className="graph-empty">

              <div>
                ⌕
              </div>

              <h3>
                No module found
              </h3>

              <p>
                Try searching for another file.
              </p>

            </div>

          )}

        </div>


        {/* =================================================
            LEGEND
        ================================================== */}

        <div className="graph-legend">

          <div className="legend-title">
            LEGEND
          </div>

          <div className="legend-item">

            <span className="legend-dot python"></span>

            Python Module

          </div>

          <div className="legend-item">

            <span className="legend-dot database"></span>

            Database

          </div>

          <div className="legend-item">

            <span className="legend-dot utility"></span>

            Utility

          </div>

          <div className="legend-item">

            <span className="legend-dot config"></span>

            Configuration

          </div>

          <div className="legend-item">

            <span className="legend-line"></span>

            Dependency

          </div>

        </div>

      </div>


      {/* =====================================================
          SELECTED NODE DETAILS
      ====================================================== */}

      {selectedNode && (

        <div className="node-details">

          <div className="details-header">

            <div className="details-title">

              <div
                className={`
                  details-icon
                  ${selectedNode.type}
                `}
              >
                {selectedNode.type === "database"
                  ? "DB"
                  : selectedNode.type === "utility"
                  ? "UT"
                  : selectedNode.type === "config"
                  ? "CF"
                  : "PY"}
              </div>

              <div>

                <h3>
                  {selectedNode.name}
                </h3>

                <p>
                  Module Details
                </p>

              </div>

            </div>


            <button
              className="close-details"
              onClick={() =>
                setSelectedNode(null)
              }
            >
              ×
            </button>

          </div>


          <div className="details-description">

            <span>
              PURPOSE
            </span>

            <p>
              {selectedNode.description}
            </p>

          </div>


          <div className="details-grid">

            <div className="detail-box">

              <span>
                DEPENDENCIES
              </span>

              <strong>
                {selectedNode.dependencies.length}
              </strong>

            </div>


            <div className="detail-box">

              <span>
                DEPENDENTS
              </span>

              <strong>
                {selectedNode.dependents.length}
              </strong>

            </div>


            <div className="detail-box">

              <span>
                TYPE
              </span>

              <strong>
                {selectedNode.type}
              </strong>

            </div>

          </div>


          <div className="dependency-lists">

            <div>

              <span>
                DEPENDS ON
              </span>

              <div className="tag-list">

                {selectedNode.dependencies.length === 0 ? (
                  <small>
                    No dependencies
                  </small>
                ) : (

                  selectedNode.dependencies.map(
                    (dependency) => {

                      const dependencyNode =
                        getNode(dependency);

                      return (
                        <button
                          key={dependency}
                          onClick={() =>
                            setSelectedNode(
                              dependencyNode
                            )
                          }
                        >
                          {dependencyNode?.name}
                        </button>
                      );
                    }
                  )

                )}

              </div>

            </div>


            <div>

              <span>
                USED BY
              </span>

              <div className="tag-list">

                {selectedNode.dependents.length === 0 ? (
                  <small>
                    No dependent modules
                  </small>
                ) : (

                  selectedNode.dependents.map(
                    (dependent) => {

                      const dependentNode =
                        getNode(dependent);

                      return (
                        <button
                          key={dependent}
                          onClick={() =>
                            setSelectedNode(
                              dependentNode
                            )
                          }
                        >
                          {dependentNode?.name}
                        </button>
                      );
                    }
                  )

                )}

              </div>

            </div>

          </div>

        </div>

      )}


      {/* =====================================================
          AI INSIGHT
      ====================================================== */}

      <div className="graph-insight">

        <div className="insight-icon">
          AI
        </div>

        <div>

          <strong>
            AI Architecture Insight
          </strong>

          <p>
            CodeOracle detected that{" "}
            <b>database.py</b> is a central dependency
            used by multiple modules. Changes to this file
            may affect customer, account and transaction
            functionality.
          </p>

        </div>

      </div>


      {/* =====================================================
          CSS
      ====================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }


        /* =========================
           SECTION
        ========================= */

        .dependency-section {
          width: 100%;

          padding: 90px 20px;

          background: #f8fafc;

          color: #111827;
        }


        /* =========================
           HEADER
        ========================= */

        .dependency-header {
          max-width: 760px;

          margin: 0 auto 45px;

          text-align: center;
        }

        .dependency-badge {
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

        .dependency-header h2 {
          margin: 0;

          font-size: 40px;

          line-height: 1.2;

          letter-spacing: -1px;
        }

        .dependency-header h2 span {
          color: #2563eb;
        }

        .dependency-header p {
          margin-top: 16px;

          color: #6b7280;

          font-size: 15px;

          line-height: 1.7;
        }


        /* =========================
           STATS
        ========================= */

        .graph-stats {
          max-width: 1100px;

          margin: 0 auto 20px;

          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 14px;
        }

        .graph-stat {
          padding: 16px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 10px;

          display: flex;

          align-items: center;

          gap: 12px;
        }

        .stat-icon {
          width: 38px;
          height: 38px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 8px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 10px;

          font-weight: 700;
        }

        .graph-stat span {
          display: block;

          color: #9ca3af;

          font-size: 9px;

          text-transform: uppercase;

          margin-bottom: 3px;
        }

        .graph-stat strong {
          color: #374151;

          font-size: 14px;
        }


        /* =========================
           GRAPH CARD
        ========================= */

        .graph-card {
          max-width: 1100px;

          margin: 0 auto;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 14px;

          overflow: hidden;
        }


        /* =========================
           TOOLBAR
        ========================= */

        .graph-toolbar {
          min-height: 70px;

          padding: 14px 20px;

          border-bottom: 1px solid #e5e7eb;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 20px;
        }

        .toolbar-left {
          display: flex;

          align-items: center;

          gap: 8px;
        }

        .toolbar-left h3 {
          margin: 0;

          font-size: 15px;
        }

        .live-badge {
          padding: 4px 7px;

          background: #f0fdf4;

          color: #16a34a;

          border-radius: 4px;

          font-size: 8px;

          font-weight: 700;
        }

        .toolbar-right {
          display: flex;

          align-items: center;

          gap: 10px;
        }


        /* =========================
           SEARCH
        ========================= */

        .graph-search {
          width: 200px;

          height: 35px;

          display: flex;

          align-items: center;

          gap: 6px;

          padding: 0 9px;

          border: 1px solid #d1d5db;

          border-radius: 7px;

          background: #ffffff;
        }

        .graph-search span {
          color: #9ca3af;

          font-size: 15px;
        }

        .graph-search input {
          width: 100%;

          border: none;

          outline: none;

          background: transparent;

          font-size: 11px;
        }


        /* =========================
           ZOOM
        ========================= */

        .zoom-controls {
          height: 35px;

          display: flex;

          align-items: center;

          border: 1px solid #d1d5db;

          border-radius: 7px;

          overflow: hidden;
        }

        .zoom-controls button {
          width: 30px;

          height: 33px;

          border: none;

          border-right: 1px solid #e5e7eb;

          background: #ffffff;

          color: #4b5563;

          cursor: pointer;

          font-size: 15px;
        }

        .zoom-controls button:hover {
          background: #f3f4f6;
        }

        .zoom-controls span {
          min-width: 48px;

          text-align: center;

          font-size: 10px;

          color: #6b7280;
        }


        /* =========================
           GRAPH WRAPPER
        ========================= */

        .graph-wrapper {
          position: relative;

          height: 520px;

          overflow: auto;

          background-color: #ffffff;

          background-image:
            linear-gradient(
              #f1f5f9 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              #f1f5f9 1px,
              transparent 1px
            );

          background-size:
            25px 25px;
        }


        /* =========================
           GRAPH CANVAS
        ========================= */

        .graph-canvas {
          position: relative;

          width: 850px;

          height: 500px;

          transform-origin: top left;

          transition: transform 0.2s ease;

          margin: 10px;
        }


        /* =========================
           CONNECTIONS
        ========================= */

        .connection-layer {
          position: absolute;

          top: 0;

          left: 0;

          pointer-events: none;

          z-index: 1;
        }


        /* =========================
           NODE
        ========================= */

        .graph-node {
          position: absolute;

          width: 150px;

          min-height: 70px;

          padding: 10px;

          display: flex;

          align-items: center;

          gap: 9px;

          border: 1px solid #dbe3ec;

          border-radius: 9px;

          background: #ffffff;

          box-shadow:
            0 4px 12px rgba(0, 0, 0, 0.05);

          cursor: pointer;

          text-align: left;

          z-index: 2;

          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease,
            transform 0.2s ease;
        }

        .graph-node:hover {
          border-color: #93c5fd;

          box-shadow:
            0 7px 18px rgba(37, 99, 235, 0.12);

          transform: translateY(-2px);
        }

        .graph-node.selected {
          border-color: #2563eb;

          box-shadow:
            0 0 0 3px #dbeafe;
        }

        .graph-node.connected {
          border-color: #60a5fa;
        }


        /* =========================
           NODE ICON
        ========================= */

        .node-icon {
          width: 35px;
          height: 35px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          font-size: 9px;

          font-weight: 700;
        }

        .node-icon.python {
          background: #eff6ff;

          color: #2563eb;
        }

        .node-icon.database {
          background: #fef2f2;

          color: #dc2626;
        }

        .node-icon.utility {
          background: #f0fdf4;

          color: #16a34a;
        }

        .node-icon.config {
          background: #fff7ed;

          color: #ea580c;
        }


        /* =========================
           NODE INFO
        ========================= */

        .node-info {
          min-width: 0;
        }

        .node-info strong {
          display: block;

          color: #374151;

          font-size: 10px;

          font-family: monospace;

          white-space: nowrap;

          overflow: hidden;

          text-overflow: ellipsis;
        }

        .node-info span {
          display: block;

          margin-top: 4px;

          color: #9ca3af;

          font-size: 8px;
        }


        /* =========================
           EMPTY GRAPH
        ========================= */

        .graph-empty {
          position: absolute;

          top: 50%;

          left: 50%;

          transform: translate(-50%, -50%);

          text-align: center;
        }

        .graph-empty > div {
          color: #9ca3af;

          font-size: 30px;
        }

        .graph-empty h3 {
          margin: 8px 0 4px;

          font-size: 15px;
        }

        .graph-empty p {
          margin: 0;

          color: #9ca3af;

          font-size: 11px;
        }


        /* =========================
           LEGEND
        ========================= */

        .graph-legend {
          padding: 15px 20px;

          border-top: 1px solid #e5e7eb;

          display: flex;

          align-items: center;

          flex-wrap: wrap;

          gap: 18px;
        }

        .legend-title {
          color: #9ca3af;

          font-size: 9px;

          font-weight: 700;

          letter-spacing: 0.5px;
        }

        .legend-item {
          display: flex;

          align-items: center;

          gap: 6px;

          color: #6b7280;

          font-size: 9px;
        }

        .legend-dot {
          width: 9px;
          height: 9px;

          border-radius: 50%;
        }

        .legend-dot.python {
          background: #60a5fa;
        }

        .legend-dot.database {
          background: #f87171;
        }

        .legend-dot.utility {
          background: #4ade80;
        }

        .legend-dot.config {
          background: #fb923c;
        }

        .legend-line {
          width: 18px;

          height: 1px;

          background: #94a3b8;
        }


        /* =========================
           NODE DETAILS
        ========================= */

        .node-details {
          max-width: 1100px;

          margin: 20px auto 0;

          padding: 22px;

          background: #ffffff;

          border: 1px solid #bfdbfe;

          border-radius: 12px;
        }

        .details-header {
          display: flex;

          align-items: center;

          justify-content: space-between;

          margin-bottom: 18px;
        }

        .details-title {
          display: flex;

          align-items: center;

          gap: 10px;
        }

        .details-icon {
          width: 40px;
          height: 40px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 8px;

          font-size: 9px;

          font-weight: 700;
        }

        .details-icon.python {
          background: #eff6ff;

          color: #2563eb;
        }

        .details-icon.database {
          background: #fef2f2;

          color: #dc2626;
        }

        .details-icon.utility {
          background: #f0fdf4;

          color: #16a34a;
        }

        .details-icon.config {
          background: #fff7ed;

          color: #ea580c;
        }

        .details-title h3 {
          margin: 0;

          font-size: 15px;

          font-family: monospace;
        }

        .details-title p {
          margin: 3px 0 0;

          color: #9ca3af;

          font-size: 10px;
        }

        .close-details {
          width: 28px;
          height: 28px;

          border: none;

          border-radius: 6px;

          background: #f3f4f6;

          color: #6b7280;

          cursor: pointer;

          font-size: 18px;
        }


        /* =========================
           DESCRIPTION
        ========================= */

        .details-description {
          padding: 13px;

          background: #f8fafc;

          border-radius: 8px;

          margin-bottom: 15px;
        }

        .details-description span,
        .dependency-lists > div > span {
          display: block;

          color: #9ca3af;

          font-size: 9px;

          font-weight: 700;

          margin-bottom: 6px;
        }

        .details-description p {
          margin: 0;

          color: #4b5563;

          font-size: 12px;

          line-height: 1.6;
        }


        /* =========================
           DETAILS GRID
        ========================= */

        .details-grid {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 10px;

          margin-bottom: 18px;
        }

        .detail-box {
          padding: 12px;

          border: 1px solid #e5e7eb;

          border-radius: 7px;
        }

        .detail-box span {
          display: block;

          color: #9ca3af;

          font-size: 8px;

          margin-bottom: 4px;
        }

        .detail-box strong {
          color: #374151;

          font-size: 13px;
        }


        /* =========================
           DEPENDENCY LISTS
        ========================= */

        .dependency-lists {
          display: grid;

          grid-template-columns: 1fr 1fr;

          gap: 20px;
        }

        .tag-list {
          display: flex;

          flex-wrap: wrap;

          gap: 6px;
        }

        .tag-list button {
          padding: 6px 9px;

          border: 1px solid #dbeafe;

          border-radius: 5px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 9px;

          cursor: pointer;
        }

        .tag-list button:hover {
          background: #dbeafe;
        }

        .tag-list small {
          color: #9ca3af;

          font-size: 10px;
        }


        /* =========================
           AI INSIGHT
        ========================= */

        .graph-insight {
          max-width: 1100px;

          margin: 20px auto 0;

          padding: 18px;

          display: flex;

          align-items: flex-start;

          gap: 12px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 10px;
        }

        .insight-icon {
          width: 34px;
          height: 34px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          background: #eff6ff;

          color: #2563eb;

          border-radius: 7px;

          font-size: 9px;

          font-weight: 700;
        }

        .graph-insight strong {
          display: block;

          color: #374151;

          font-size: 12px;

          margin-bottom: 4px;
        }

        .graph-insight p {
          margin: 0;

          color: #6b7280;

          font-size: 11px;

          line-height: 1.6;
        }


        /* =========================
           TABLET
        ========================= */

        @media (max-width: 850px) {

          .graph-stats {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .graph-toolbar {
            align-items: flex-start;

            flex-direction: column;
          }

          .toolbar-right {
            width: 100%;
          }

          .graph-search {
            flex: 1;

            width: auto;
          }

        }


        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {

          .dependency-section {
            padding: 60px 15px;
          }

          .dependency-header h2 {
            font-size: 29px;
          }

          .dependency-header p {
            font-size: 14px;
          }

          .graph-stats {
            grid-template-columns: 1fr 1fr;
          }

          .toolbar-right {
            flex-direction: column;

            align-items: stretch;
          }

          .zoom-controls {
            width: fit-content;
          }

          .graph-wrapper {
            height: 450px;
          }

          .graph-legend {
            gap: 10px;
          }

          .details-grid {
            grid-template-columns: 1fr;
          }

          .dependency-lists {
            grid-template-columns: 1fr;
          }

        }

      `}</style>

    </section>
  );
}

export default DependencyGraph;