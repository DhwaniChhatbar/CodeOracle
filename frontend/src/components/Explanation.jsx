import React, { useState } from "react";

function Explanation() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedFunction, setExpandedFunction] = useState(null);

  /*
   * DEMO DATA
   *
   * Later, this data will come from your backend/API.
   */

  const projectInfo = {
    name: "Legacy Banking System",
    language: "Python",
    version: "Python 2.x",
    files: 42,
    lines: 8426,
    functions: 186,
  };

  const modules = [
    {
      id: 1,
      name: "customer.py",
      path: "src/customer.py",
      icon: "PY",
      purpose:
        "Manages customer information, registration, account lookup, and customer validation.",
      explanation:
        "This module contains the core customer management logic. It stores customer details and provides functions for creating, retrieving, updating, and validating customer records.",
      dependencies: [
        "database.py",
        "utils.py",
      ],
      functions: [
        {
          name: "create_customer()",
          description:
            "Creates a new customer record after validating the supplied customer information.",
          parameters: "name, email, phone",
          returns: "Customer object",
          complexity: "O(1)",
          risk: "Low",
        },
        {
          name: "get_customer()",
          description:
            "Searches the database for a customer using the provided customer ID.",
          parameters: "customer_id",
          returns: "Customer object or None",
          complexity: "O(n)",
          risk: "Medium",
        },
        {
          name: "validate_customer()",
          description:
            "Checks whether required customer fields are present and whether the email and phone number are valid.",
          parameters: "customer",
          returns: "Boolean",
          complexity: "O(1)",
          risk: "Low",
        },
      ],
    },

    {
      id: 2,
      name: "account.py",
      path: "src/account.py",
      icon: "PY",
      purpose:
        "Handles bank account creation, balance management, deposits, and withdrawals.",
      explanation:
        "This module implements the main account operations. It communicates with the customer and database modules and maintains account balances.",
      dependencies: [
        "customer.py",
        "database.py",
        "transaction.py",
      ],
      functions: [
        {
          name: "create_account()",
          description:
            "Creates a new account and associates it with an existing customer.",
          parameters: "customer_id, account_type",
          returns: "Account object",
          complexity: "O(1)",
          risk: "Medium",
        },
        {
          name: "deposit()",
          description:
            "Adds the specified amount to an account balance and records the transaction.",
          parameters: "account_id, amount",
          returns: "Updated balance",
          complexity: "O(1)",
          risk: "Medium",
        },
        {
          name: "withdraw()",
          description:
            "Removes money from an account after checking the available balance.",
          parameters: "account_id, amount",
          returns: "Updated balance",
          complexity: "O(1)",
          risk: "High",
        },
      ],
    },

    {
      id: 3,
      name: "transaction.py",
      path: "src/transaction.py",
      icon: "PY",
      purpose:
        "Records and retrieves financial transactions performed on customer accounts.",
      explanation:
        "This module acts as the transaction layer of the application. It creates transaction records and provides functionality for retrieving transaction history.",
      dependencies: [
        "database.py",
        "account.py",
      ],
      functions: [
        {
          name: "create_transaction()",
          description:
            "Creates a transaction record containing account, amount, type, and timestamp information.",
          parameters: "account_id, amount, transaction_type",
          returns: "Transaction ID",
          complexity: "O(1)",
          risk: "Medium",
        },
        {
          name: "get_transaction_history()",
          description:
            "Retrieves historical transactions associated with a specific account.",
          parameters: "account_id",
          returns: "List of transactions",
          complexity: "O(n)",
          risk: "Low",
        },
      ],
    },

    {
      id: 4,
      name: "database.py",
      path: "src/database.py",
      icon: "DB",
      purpose:
        "Provides database access functions used by other application modules.",
      explanation:
        "This module abstracts database operations. Other modules use these functions instead of directly interacting with the database.",
      dependencies: [
        "sqlite3",
      ],
      functions: [
        {
          name: "connect_database()",
          description:
            "Opens a connection to the application database.",
          parameters: "database_path",
          returns: "Database connection",
          complexity: "O(1)",
          risk: "Medium",
        },
        {
          name: "execute_query()",
          description:
            "Executes a SQL query against the configured database.",
          parameters: "query, parameters",
          returns: "Query result",
          complexity: "O(n)",
          risk: "High",
        },
      ],
    },
  ];

  /*
   * Search modules
   */

  const filteredModules = modules.filter((module) => {
    const search = searchTerm.toLowerCase();

    return (
      module.name.toLowerCase().includes(search) ||
      module.path.toLowerCase().includes(search) ||
      module.purpose.toLowerCase().includes(search) ||
      module.functions.some((func) =>
        func.name.toLowerCase().includes(search)
      )
    );
  });

  /*
   * Expand / collapse function
   */

  const toggleFunction = (moduleId, functionName) => {
    const id = `${moduleId}-${functionName}`;

    if (expandedFunction === id) {
      setExpandedFunction(null);
    } else {
      setExpandedFunction(id);
    }
  };

  return (
    <section className="explanation-section" id="explanation">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="explanation-header">

        <div className="explanation-badge">
          AI CODE EXPLANATION
        </div>

        <h2>
          Understand Your
          <span> Legacy Code</span>
        </h2>

        <p>
          CodeOracle converts complex legacy code into clear,
          human-readable explanations at module and function level.
        </p>

      </div>


      {/* =====================================================
          PROJECT SUMMARY
      ====================================================== */}

      <div className="project-summary">

        <div className="project-title">

          <div className="project-icon">
            PY
          </div>

          <div>
            <h3>
              {projectInfo.name}
            </h3>

            <p>
              Legacy project analyzed by CodeOracle
            </p>
          </div>

        </div>


        <div className="summary-stats">

          <div className="summary-stat">
            <span>Language</span>
            <strong>{projectInfo.language}</strong>
          </div>

          <div className="summary-stat">
            <span>Version</span>
            <strong>{projectInfo.version}</strong>
          </div>

          <div className="summary-stat">
            <span>Files</span>
            <strong>{projectInfo.files}</strong>
          </div>

          <div className="summary-stat">
            <span>Lines</span>
            <strong>
              {projectInfo.lines.toLocaleString()}
            </strong>
          </div>

          <div className="summary-stat">
            <span>Functions</span>
            <strong>{projectInfo.functions}</strong>
          </div>

        </div>

      </div>


      {/* =====================================================
          AI SUMMARY
      ====================================================== */}

      <div className="ai-summary">

        <div className="ai-summary-icon">
          AI
        </div>

        <div className="ai-summary-content">

          <div className="ai-summary-title">
            <h3>
              AI-Generated Project Summary
            </h3>

            <span className="confidence">
              94% Confidence
            </span>
          </div>

          <p>
            This project is a legacy banking management system
            responsible for handling customer registration,
            bank accounts, transactions, and database operations.
            The application follows a modular architecture where
            customer and account modules communicate with a shared
            database layer. Transaction processing is tightly
            connected to account operations.
          </p>

          <div className="summary-warning">
            <span>!</span>

            <p>
              <strong>Modernization Note:</strong>{" "}
              Several modules contain tightly coupled database
              operations that could make future refactoring risky.
            </p>
          </div>

        </div>

      </div>


      {/* =====================================================
          SEARCH
      ====================================================== */}

      <div className="explanation-toolbar">

        <div className="toolbar-title">

          <h3>
            Module & Function Analysis
          </h3>

          <span>
            {filteredModules.length} modules
          </span>

        </div>


        <div className="search-box">

          <span>
            ⌕
          </span>

          <input
            type="text"
            placeholder="Search modules or functions..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />

          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
            >
              ×
            </button>
          )}

        </div>

      </div>


      {/* =====================================================
          MODULES
      ====================================================== */}

      <div className="modules-container">

        {filteredModules.length === 0 ? (

          <div className="no-results">

            <div>
              ⌕
            </div>

            <h3>
              No results found
            </h3>

            <p>
              Try searching for another module or function.
            </p>

          </div>

        ) : (

          filteredModules.map((module) => (

            <div
              className="module-card"
              key={module.id}
            >

              {/* Module Header */}

              <div className="module-header">

                <div className="module-title">

                  <div className="module-icon">
                    {module.icon}
                  </div>

                  <div>

                    <h3>
                      {module.name}
                    </h3>

                    <p>
                      {module.path}
                    </p>

                  </div>

                </div>


                <div className="module-dependencies">

                  <span>
                    {module.dependencies.length} dependencies
                  </span>

                </div>

              </div>


              {/* Module Purpose */}

              <div className="module-purpose">

                <div className="section-label">
                  WHAT THIS MODULE DOES
                </div>

                <p>
                  {module.purpose}
                </p>

              </div>


              {/* AI Explanation */}

              <div className="module-explanation">

                <div className="explanation-label">

                  <span className="small-ai">
                    AI
                  </span>

                  AI Explanation

                </div>

                <p>
                  {module.explanation}
                </p>

              </div>


              {/* Dependencies */}

              <div className="dependencies-section">

                <div className="section-label">
                  DEPENDENCIES
                </div>

                <div className="dependency-list">

                  {module.dependencies.map(
                    (dependency, index) => (

                      <span
                        className="dependency-tag"
                        key={index}
                      >
                        {dependency}
                      </span>

                    )
                  )}

                </div>

              </div>


              {/* Functions */}

              <div className="functions-section">

                <div className="functions-header">

                  <div className="section-label">
                    FUNCTIONS
                  </div>

                  <span>
                    {module.functions.length}
                  </span>

                </div>


                {module.functions.map(
                  (func, index) => {

                    const functionId =
                      `${module.id}-${func.name}`;

                    const isExpanded =
                      expandedFunction === functionId;

                    return (
                      <div
                        className={`function-item ${
                          isExpanded
                            ? "expanded"
                            : ""
                        }`}
                        key={index}
                      >

                        {/* Function Row */}

                        <button
                          className="function-row"
                          onClick={() =>
                            toggleFunction(
                              module.id,
                              func.name
                            )
                          }
                        >

                          <div className="function-main">

                            <span className="function-symbol">
                              ƒ
                            </span>

                            <span className="function-name">
                              {func.name}
                            </span>

                          </div>

                          <div className="function-right">

                            <span
                              className={`risk-badge ${func.risk.toLowerCase()}`}
                            >
                              {func.risk} Risk
                            </span>

                            <span className="expand-icon">
                              {isExpanded ? "−" : "+"}
                            </span>

                          </div>

                        </button>


                        {/* Function Details */}

                        {isExpanded && (

                          <div className="function-details">

                            <div className="function-description">

                              <div className="section-label">
                                EXPLANATION
                              </div>

                              <p>
                                {func.description}
                              </p>

                            </div>


                            <div className="function-metadata">

                              <div className="metadata-item">

                                <span>
                                  Parameters
                                </span>

                                <strong>
                                  {func.parameters}
                                </strong>

                              </div>

                              <div className="metadata-item">

                                <span>
                                  Returns
                                </span>

                                <strong>
                                  {func.returns}
                                </strong>

                              </div>

                              <div className="metadata-item">

                                <span>
                                  Complexity
                                </span>

                                <strong>
                                  {func.complexity}
                                </strong>

                              </div>

                              <div className="metadata-item">

                                <span>
                                  Risk Level
                                </span>

                                <strong>
                                  {func.risk}
                                </strong>

                              </div>

                            </div>

                          </div>

                        )}

                      </div>
                    );
                  }
                )}

              </div>

            </div>

          ))

        )}

      </div>


      {/* =====================================================
          FOOTER NOTE
      ====================================================== */}

      <div className="explanation-footer">

        <div className="footer-ai-icon">
          AI
        </div>

        <div>

          <strong>
            How CodeOracle generates explanations
          </strong>

          <p>
            The AI analyzes source code structure, function
            signatures, imports, control flow, and dependencies
            before generating the explanation.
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

        .explanation-section {
          width: 100%;

          padding: 90px 20px;

          background: #f8fafc;

          color: #111827;
        }


        /* =========================
           HEADER
        ========================= */

        .explanation-header {
          max-width: 760px;

          margin: 0 auto 45px;

          text-align: center;
        }

        .explanation-badge {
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

        .explanation-header h2 {
          margin: 0;

          font-size: 40px;

          line-height: 1.2;

          letter-spacing: -1px;
        }

        .explanation-header h2 span {
          color: #2563eb;
        }

        .explanation-header p {
          margin-top: 16px;

          color: #6b7280;

          font-size: 15px;

          line-height: 1.7;
        }


        /* =========================
           PROJECT SUMMARY
        ========================= */

        .project-summary {
          max-width: 1100px;

          margin: 0 auto 20px;

          padding: 22px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 14px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 25px;
        }

        .project-title {
          display: flex;

          align-items: center;

          gap: 13px;

          min-width: 230px;
        }

        .project-icon {
          width: 45px;
          height: 45px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 9px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 11px;

          font-weight: 700;
        }

        .project-title h3 {
          margin: 0;

          font-size: 16px;
        }

        .project-title p {
          margin: 4px 0 0;

          color: #9ca3af;

          font-size: 11px;
        }


        /* =========================
           SUMMARY STATS
        ========================= */

        .summary-stats {
          display: flex;

          align-items: center;

          gap: 28px;
        }

        .summary-stat {
          display: flex;

          flex-direction: column;

          gap: 4px;
        }

        .summary-stat span {
          color: #9ca3af;

          font-size: 10px;

          text-transform: uppercase;

          letter-spacing: 0.5px;
        }

        .summary-stat strong {
          color: #374151;

          font-size: 13px;
        }


        /* =========================
           AI SUMMARY
        ========================= */

        .ai-summary {
          max-width: 1100px;

          margin: 0 auto 35px;

          padding: 24px;

          background: #ffffff;

          border: 1px solid #bfdbfe;

          border-left: 4px solid #2563eb;

          border-radius: 12px;

          display: flex;

          gap: 15px;
        }

        .ai-summary-icon {
          width: 42px;
          height: 42px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          background: #2563eb;

          color: #ffffff;

          border-radius: 9px;

          font-size: 11px;

          font-weight: 700;
        }

        .ai-summary-content {
          flex: 1;
        }

        .ai-summary-title {
          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          margin-bottom: 10px;
        }

        .ai-summary-title h3 {
          margin: 0;

          font-size: 15px;
        }

        .confidence {
          padding: 5px 9px;

          border-radius: 6px;

          background: #f0fdf4;

          color: #16a34a;

          font-size: 10px;

          font-weight: 600;
        }

        .ai-summary-content > p {
          margin: 0;

          color: #4b5563;

          font-size: 13px;

          line-height: 1.7;
        }


        /* =========================
           WARNING
        ========================= */

        .summary-warning {
          display: flex;

          gap: 8px;

          margin-top: 15px;

          padding: 10px 12px;

          border-radius: 7px;

          background: #fffbeb;

          color: #92400e;

          font-size: 11px;
        }

        .summary-warning span {
          font-weight: 700;
        }

        .summary-warning p {
          margin: 0;
        }


        /* =========================
           TOOLBAR
        ========================= */

        .explanation-toolbar {
          max-width: 1100px;

          margin: 0 auto 20px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 20px;
        }

        .toolbar-title {
          display: flex;

          align-items: center;

          gap: 10px;
        }

        .toolbar-title h3 {
          margin: 0;

          font-size: 18px;
        }

        .toolbar-title span {
          padding: 4px 8px;

          background: #e5e7eb;

          color: #6b7280;

          border-radius: 5px;

          font-size: 10px;
        }


        /* =========================
           SEARCH
        ========================= */

        .search-box {
          width: 280px;

          height: 40px;

          display: flex;

          align-items: center;

          gap: 8px;

          background: #ffffff;

          border: 1px solid #d1d5db;

          border-radius: 8px;

          padding: 0 10px;
        }

        .search-box > span {
          color: #9ca3af;

          font-size: 17px;
        }

        .search-box input {
          flex: 1;

          height: 100%;

          border: none;

          outline: none;

          background: transparent;

          font-size: 12px;

          color: #111827;
        }

        .search-box input::placeholder {
          color: #9ca3af;
        }

        .search-box button {
          border: none;

          background: none;

          color: #9ca3af;

          font-size: 18px;

          cursor: pointer;
        }


        /* =========================
           MODULES
        ========================= */

        .modules-container {
          max-width: 1100px;

          margin: 0 auto;

          display: flex;

          flex-direction: column;

          gap: 18px;
        }


        /* =========================
           MODULE CARD
        ========================= */

        .module-card {
          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 14px;

          overflow: hidden;
        }


        /* =========================
           MODULE HEADER
        ========================= */

        .module-header {
          padding: 20px 22px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 20px;

          border-bottom: 1px solid #f3f4f6;
        }

        .module-title {
          display: flex;

          align-items: center;

          gap: 12px;
        }

        .module-icon {
          width: 40px;
          height: 40px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 8px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 10px;

          font-weight: 700;
        }

        .module-title h3 {
          margin: 0;

          font-size: 15px;
        }

        .module-title p {
          margin: 4px 0 0;

          color: #9ca3af;

          font-size: 11px;
        }

        .module-dependencies span {
          padding: 5px 9px;

          background: #f3f4f6;

          color: #6b7280;

          border-radius: 5px;

          font-size: 10px;
        }


        /* =========================
           MODULE CONTENT
        ========================= */

        .module-purpose,
        .module-explanation,
        .dependencies-section,
        .functions-section {
          padding: 18px 22px;
        }

        .section-label {
          margin-bottom: 8px;

          color: #9ca3af;

          font-size: 9px;

          font-weight: 700;

          letter-spacing: 0.8px;
        }

        .module-purpose p,
        .module-explanation p {
          margin: 0;

          color: #4b5563;

          font-size: 13px;

          line-height: 1.7;
        }


        /* =========================
           AI EXPLANATION
        ========================= */

        .module-explanation {
          background: #f8fafc;

          border-top: 1px solid #f3f4f6;

          border-bottom: 1px solid #f3f4f6;
        }

        .explanation-label {
          display: flex;

          align-items: center;

          gap: 7px;

          margin-bottom: 8px;

          color: #2563eb;

          font-size: 11px;

          font-weight: 600;
        }

        .small-ai {
          width: 20px;
          height: 20px;

          display: flex;

          align-items: center;
          justify-content: center;

          background: #2563eb;

          color: #ffffff;

          border-radius: 5px;

          font-size: 7px;

          font-weight: 700;
        }


        /* =========================
           DEPENDENCIES
        ========================= */

        .dependency-list {
          display: flex;

          flex-wrap: wrap;

          gap: 7px;
        }

        .dependency-tag {
          padding: 5px 9px;

          background: #f3f4f6;

          border: 1px solid #e5e7eb;

          border-radius: 5px;

          color: #4b5563;

          font-size: 10px;

          font-family: monospace;
        }


        /* =========================
           FUNCTIONS
        ========================= */

        .functions-section {
          border-top: 1px solid #f3f4f6;

        }

        .functions-header {
          display: flex;

          align-items: center;

          justify-content: space-between;
        }

        .functions-header .section-label {
          margin-bottom: 12px;
        }

        .functions-header > span {
          width: 20px;
          height: 20px;

          display: flex;

          align-items: center;
          justify-content: center;

          background: #eff6ff;

          color: #2563eb;

          border-radius: 5px;

          font-size: 10px;

          font-weight: 600;
        }


        /* =========================
           FUNCTION ITEM
        ========================= */

        .function-item {
          border: 1px solid #e5e7eb;

          border-radius: 8px;

          margin-bottom: 8px;

          overflow: hidden;
        }

        .function-item:last-child {
          margin-bottom: 0;
        }

        .function-item.expanded {
          border-color: #bfdbfe;
        }


        /* =========================
           FUNCTION ROW
        ========================= */

        .function-row {
          width: 100%;

          min-height: 48px;

          padding: 8px 12px;

          border: none;

          background: #ffffff;

          display: flex;

          align-items: center;

          justify-content: space-between;

          cursor: pointer;

          text-align: left;
        }

        .function-row:hover {
          background: #f8fafc;
        }

        .function-main {
          display: flex;

          align-items: center;

          gap: 9px;
        }

        .function-symbol {
          color: #2563eb;

          font-size: 15px;

          font-weight: 700;
        }

        .function-name {
          color: #374151;

          font-size: 12px;

          font-family: monospace;
        }

        .function-right {
          display: flex;

          align-items: center;

          gap: 10px;
        }


        /* =========================
           RISK BADGES
        ========================= */

        .risk-badge {
          padding: 4px 7px;

          border-radius: 5px;

          font-size: 9px;

          font-weight: 600;
        }

        .risk-badge.low {
          background: #f0fdf4;

          color: #16a34a;
        }

        .risk-badge.medium {
          background: #fffbeb;

          color: #d97706;
        }

        .risk-badge.high {
          background: #fef2f2;

          color: #dc2626;
        }

        .expand-icon {
          width: 22px;
          height: 22px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 5px;

          background: #f3f4f6;

          color: #6b7280;

          font-size: 15px;
        }


        /* =========================
           FUNCTION DETAILS
        ========================= */

        .function-details {
          padding: 15px;

          background: #f8fafc;

          border-top: 1px solid #e5e7eb;
        }

        .function-description p {
          margin: 0;

          color: #4b5563;

          font-size: 12px;

          line-height: 1.7;
        }


        /* =========================
           FUNCTION METADATA
        ========================= */

        .function-metadata {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 10px;

          margin-top: 15px;
        }

        .metadata-item {
          padding: 10px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 6px;
        }

        .metadata-item span {
          display: block;

          color: #9ca3af;

          font-size: 9px;

          margin-bottom: 4px;
        }

        .metadata-item strong {
          display: block;

          color: #374151;

          font-size: 10px;

          word-break: break-word;
        }


        /* =========================
           NO RESULTS
        ========================= */

        .no-results {
          padding: 60px 20px;

          text-align: center;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 12px;
        }

        .no-results > div {
          font-size: 30px;

          color: #9ca3af;
        }

        .no-results h3 {
          margin: 10px 0 5px;

          font-size: 16px;
        }

        .no-results p {
          margin: 0;

          color: #9ca3af;

          font-size: 12px;
        }


        /* =========================
           FOOTER NOTE
        ========================= */

        .explanation-footer {
          max-width: 1100px;

          margin: 25px auto 0;

          padding: 18px;

          display: flex;

          align-items: flex-start;

          gap: 12px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 10px;
        }

        .footer-ai-icon {
          width: 32px;
          height: 32px;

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

        .explanation-footer strong {
          display: block;

          color: #374151;

          font-size: 12px;

          margin-bottom: 4px;
        }

        .explanation-footer p {
          margin: 0;

          color: #9ca3af;

          font-size: 11px;

          line-height: 1.5;
        }


        /* =========================
           TABLET
        ========================= */

        @media (max-width: 900px) {

          .project-summary {
            flex-direction: column;

            align-items: flex-start;
          }

          .summary-stats {
            width: 100%;

            justify-content: space-between;

            flex-wrap: wrap;

            gap: 15px;
          }

          .function-metadata {
            grid-template-columns: repeat(2, 1fr);
          }

        }


        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {

          .explanation-section {
            padding: 60px 15px;
          }

          .explanation-header h2 {
            font-size: 29px;
          }

          .explanation-header p {
            font-size: 14px;
          }

          .summary-stats {
            display: grid;

            grid-template-columns: repeat(2, 1fr);

            gap: 15px;
          }

          .ai-summary {
            padding: 18px;
          }

          .ai-summary-title {
            align-items: flex-start;

            flex-direction: column;

            gap: 8px;
          }

          .explanation-toolbar {
            align-items: stretch;

            flex-direction: column;
          }

          .search-box {
            width: 100%;
          }

          .module-header {
            align-items: flex-start;

            flex-direction: column;
          }

          .module-dependencies {
            margin-left: 52px;
          }

          .function-right .risk-badge {
            display: none;
          }

          .function-metadata {
            grid-template-columns: 1fr;
          }

          .explanation-footer {
            align-items: flex-start;
          }

        }

      `}</style>

    </section>
  );
}

export default Explanation;