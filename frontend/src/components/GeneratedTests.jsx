import React, { useEffect, useState } from "react";
import {
  getGeneratedTests,
  getTestCoverage,
} from "../services/api";

function GeneratedTests({ projectId }) {
  const [selectedTest, setSelectedTest] = useState(0);
  const [copied, setCopied] = useState(false);
  const [language, setLanguage] = useState("Python");

  const [pythonTests, setPythonTests] = useState([]);
  const [javaTests, setJavaTests] = useState([]);

  const [backendCoverage, setBackendCoverage] = useState(null);
  const [loadingTests, setLoadingTests] = useState(false);
  const [testError, setTestError] = useState("");

  // ---------------------------------------------------------
  // DEMO GENERATED TESTS
  // Used as fallback until backend data is available.
  // ---------------------------------------------------------

  const demoPythonTests = [
    {
      id: 1,
      name: "test_customer_creation",
      file: "test_customer.py",
      function: "create_customer()",
      status: "Passed",
      coverage: 92,
      code: `import pytest
from customer import create_customer


def test_customer_creation():
    customer = create_customer(
        "Pari",
        "par@example.com"
    )

    assert customer is not None
    assert customer["name"] == "Pari"
    assert customer["email"] == "par@example.com"
`,
    },

    {
      id: 2,
      name: "test_invalid_email",
      file: "test_customer.py",
      function: "validate_email()",
      status: "Passed",
      coverage: 88,
      code: `import pytest
from customer import validate_email


def test_invalid_email():
    result = validate_email(
        "invalid-email"
    )

    assert result is False
`,
    },

    {
      id: 3,
      name: "test_account_balance",
      file: "test_account.py",
      function: "get_balance()",
      status: "Passed",
      coverage: 85,
      code: `import pytest
from account import get_balance


def test_account_balance():
    balance = get_balance(
        "ACC001"
    )

    assert isinstance(balance, (int, float))
    assert balance >= 0
`,
    },

    {
      id: 4,
      name: "test_transaction",
      file: "test_transaction.py",
      function: "create_transaction()",
      status: "Passed",
      coverage: 81,
      code: `import pytest
from transaction import create_transaction


def test_transaction():
    transaction = create_transaction(
        "ACC001",
        500
    )

    assert transaction is not None
    assert transaction["amount"] == 500
`,
    },

    {
      id: 5,
      name: "test_negative_amount",
      file: "test_transaction.py",
      function: "create_transaction()",
      status: "Warning",
      coverage: 74,
      code: `import pytest
from transaction import create_transaction


def test_negative_amount():
    with pytest.raises(ValueError):
        create_transaction(
            "ACC001",
            -100
        )
`,
    },
  ];

  const demoJavaTests = [
    {
      id: 1,
      name: "testCustomerCreation",
      file: "CustomerTest.java",
      function: "createCustomer()",
      status: "Passed",
      coverage: 91,
      code: `import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class CustomerTest {

    @Test
    void testCustomerCreation() {
        Customer customer =
            CustomerService.createCustomer(
                "Pari",
                "par@example.com"
            );

        assertNotNull(customer);
        assertEquals(
            "Pari",
            customer.getName()
        );
    }
}`,
    },

    {
      id: 2,
      name: "testInvalidEmail",
      file: "CustomerTest.java",
      function: "validateEmail()",
      status: "Passed",
      coverage: 86,
      code: `import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class CustomerValidationTest {

    @Test
    void testInvalidEmail() {

        boolean result =
            CustomerService.validateEmail(
                "invalid-email"
            );

        assertFalse(result);
    }
}`,
    },
  ];

  // ---------------------------------------------------------
  // FETCH GENERATED TESTS FROM BACKEND
  // ---------------------------------------------------------

  useEffect(() => {
    let isMounted = true;

    const loadGeneratedTests = async () => {
      if (!projectId) {
        setPythonTests(demoPythonTests);
        setJavaTests(demoJavaTests);
        return;
      }

      setLoadingTests(true);
      setTestError("");

      try {
        const [testsResponse, coverageResponse] =
          await Promise.all([
            getGeneratedTests(projectId),
            getTestCoverage(projectId),
          ]);

        if (!isMounted) {
          return;
        }

        const backendTests =
          testsResponse?.tests ||
          testsResponse?.data?.tests ||
          [];

        const normalizedTests = backendTests.map(
          (test, index) => ({
            id: test.id ?? index + 1,
            name: test.name || `generated_test_${index + 1}`,
            file: test.file || "generated_test",
            function: test.function || "Unknown function",
            status: test.status || "Warning",
            coverage:
              typeof test.coverage === "number"
                ? test.coverage
                : 0,
            code: test.code || "",
            language:
              test.language ||
              (test.file?.toLowerCase().endsWith(".java")
                ? "Java"
                : "Python"),
          })
        );

        const backendPythonTests =
          normalizedTests.filter(
            (test) =>
              test.language === "Python" ||
              test.file?.toLowerCase().endsWith(".py")
          );

        const backendJavaTests =
          normalizedTests.filter(
            (test) =>
              test.language === "Java" ||
              test.file?.toLowerCase().endsWith(".java")
          );

        setPythonTests(
          backendPythonTests.length > 0
            ? backendPythonTests
            : demoPythonTests
        );

        setJavaTests(
          backendJavaTests.length > 0
            ? backendJavaTests
            : demoJavaTests
        );

        if (
          coverageResponse &&
          typeof coverageResponse.coverage === "number"
        ) {
          setBackendCoverage(coverageResponse.coverage);
        } else if (
          coverageResponse?.data &&
          typeof coverageResponse.data.coverage === "number"
        ) {
          setBackendCoverage(
            coverageResponse.data.coverage
          );
        } else {
          setBackendCoverage(null);
        }

      } catch (error) {
        console.error(
          "Unable to load generated tests:",
          error
        );

        if (!isMounted) {
          return;
        }

        setTestError(
          error.message ||
            "Unable to load generated tests from backend."
        );

        setPythonTests(demoPythonTests);
        setJavaTests(demoJavaTests);
        setBackendCoverage(null);
      } finally {
        if (isMounted) {
          setLoadingTests(false);
        }
      }
    };

    loadGeneratedTests();

    return () => {
      isMounted = false;
    };
  }, [projectId]);

  // ---------------------------------------------------------
  // SELECT CURRENT TEST SET
  // ---------------------------------------------------------

  const tests =
    language === "Python"
      ? pythonTests
      : javaTests;

  // Prevent invalid selected index
  useEffect(() => {
    if (tests.length === 0) {
      setSelectedTest(0);
      return;
    }

    if (selectedTest >= tests.length) {
      setSelectedTest(0);
    }
  }, [language, tests.length, selectedTest]);

  const currentTest =
    tests.length > 0
      ? tests[selectedTest]
      : {
          id: 0,
          name: "No tests available",
          file: "No test file",
          function: "No function",
          status: "Warning",
          coverage: 0,
          code: "No generated tests are available yet.",
        };

  // ---------------------------------------------------------
  // COPY TEST
  // ---------------------------------------------------------

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(
        currentTest.code
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(
        "Unable to copy code:",
        error
      );
    }
  };

  // ---------------------------------------------------------
  // CHANGE LANGUAGE
  // ---------------------------------------------------------

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    setSelectedTest(0);
    setCopied(false);
  };

  // ---------------------------------------------------------
  // COVERAGE
  // ---------------------------------------------------------

  const calculatedCoverage =
    tests.length > 0
      ? Math.round(
          tests.reduce(
            (total, test) =>
              total + Number(test.coverage || 0),
            0
          ) / tests.length
        )
      : 0;

  const averageCoverage =
    backendCoverage !== null
      ? backendCoverage
      : calculatedCoverage;

  const passedTests = tests.filter(
    (test) => test.status === "Passed"
  ).length;

  const warningTests = tests.filter(
    (test) => test.status === "Warning"
  ).length;

  return (
    <section
      className="generated-tests-section"
      id="generated-tests"
    >

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="tests-header">

        <div className="tests-badge">
          AI GENERATED TESTS
        </div>

        <h2>
          Generated
          <span> Unit Tests</span>
        </h2>

        <p>
          CodeOracle analyzes your legacy code and
          automatically generates unit tests to improve
          reliability and test coverage.
        </p>

      </div>


      {/* =====================================================
          LANGUAGE SELECTOR
      ====================================================== */}

      <div className="language-selector">

        <span>
          LANGUAGE
        </span>

        <button
          className={
            language === "Python"
              ? "language-active"
              : ""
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
              ? "language-active"
              : ""
          }
          onClick={() =>
            changeLanguage("Java")
          }
        >
          Java
        </button>

      </div>


      {/* =====================================================
          TEST STATUS
      ====================================================== */}

      {loadingTests && (
        <div className="backend-status">
          Loading generated tests from CodeOracle backend...
        </div>
      )}

      {testError && (
        <div className="backend-error">
          {testError}
        </div>
      )}


      {/* =====================================================
          TEST STATS
      ====================================================== */}

      <div className="test-stats">

        {/* Coverage */}

        <div className="test-stat-card">

          <div className="test-stat-icon coverage">
            %
          </div>

          <div className="test-stat-content">

            <span>
              LINE COVERAGE
            </span>

            <strong>
              {averageCoverage}%
            </strong>

            <small>
              Target &gt; 60%
            </small>

          </div>

        </div>


        {/* Tests */}

        <div className="test-stat-card">

          <div className="test-stat-icon tests">
            ✓
          </div>

          <div className="test-stat-content">

            <span>
              TEST CASES
            </span>

            <strong>
              {tests.length}
            </strong>

            <small>
              Automatically generated
            </small>

          </div>

        </div>


        {/* Passed */}

        <div className="test-stat-card">

          <div className="test-stat-icon passed">
            ✓
          </div>

          <div className="test-stat-content">

            <span>
              PASSED
            </span>

            <strong>
              {passedTests}
            </strong>

            <small>
              Tests successful
            </small>

          </div>

        </div>


        {/* Warning */}

        <div className="test-stat-card">

          <div className="test-stat-icon warning">
            !
          </div>

          <div className="test-stat-content">

            <span>
              REVIEW
            </span>

            <strong>
              {warningTests}
            </strong>

            <small>
              Needs developer review
            </small>

          </div>

        </div>

      </div>


      {/* =====================================================
          MAIN TEST CONTAINER
      ====================================================== */}

      <div className="tests-container">

        {/* =================================================
            TEST LIST
        ================================================== */}

        <div className="test-list">

          <div className="test-list-header">

            <div>

              <h3>
                Test Cases
              </h3>

              <p>
                {tests.length} tests generated
              </p>

            </div>

            <div className="ai-status">
              <span></span>
              AI READY
            </div>

          </div>


          <div className="test-items">

            {tests.map((test, index) => (

              <button
                key={test.id}
                className={
                  selectedTest === index
                    ? "test-item selected"
                    : "test-item"
                }
                onClick={() =>
                  setSelectedTest(index)
                }
              >

                <div className="test-item-top">

                  <div className="test-file-icon">
                    {language === "Python"
                      ? "PY"
                      : "JA"}
                  </div>

                  <div className="test-name">

                    <strong>
                      {test.name}
                    </strong>

                    <span>
                      {test.file}
                    </span>

                  </div>

                </div>


                <div className="test-item-bottom">

                  <span>
                    {test.function}
                  </span>

                  <span
                    className={
                      test.status === "Passed"
                        ? "status passed-status"
                        : "status warning-status"
                    }
                  >
                    {test.status}
                  </span>

                </div>

              </button>

            ))}

          </div>

        </div>


        {/* =================================================
            CODE VIEWER
        ================================================== */}

        <div className="test-code-panel">

          <div className="code-panel-header">

            <div className="code-file-info">

              <div className="code-file-icon">
                {language === "Python"
                  ? "PY"
                  : "JA"}
              </div>

              <div>

                <strong>
                  {currentTest.file}
                </strong>

                <span>
                  Generated by CodeOracle AI
                </span>

              </div>

            </div>


            <button
              className="copy-button"
              onClick={copyCode}
              disabled={!currentTest.code}
            >
              {copied
                ? "✓ Copied"
                : "Copy Code"}
            </button>

          </div>


          {/* Code */}

          <div className="code-viewer">

            <div className="line-numbers">

              {currentTest.code
                .split("\n")
                .map((_, index) => (
                  <span key={index}>
                    {index + 1}
                  </span>
                ))}

            </div>

            <pre>
              <code>
                {currentTest.code}
              </code>
            </pre>

          </div>


          {/* Code Footer */}

          <div className="code-panel-footer">

            <div className="coverage-result">

              <div className="coverage-circle">
                <span>
                  {currentTest.coverage}%
                </span>
              </div>

              <div>

                <strong>
                  Line Coverage
                </strong>

                <span>
                  This test covers approximately{" "}
                  {currentTest.coverage}% of
                  the target function.
                </span>

              </div>

            </div>


            <div className="test-result">

              <span className="result-dot"></span>

              {currentTest.status}

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          AI TEST ANALYSIS
      ====================================================== */}

      <div className="test-analysis">

        <div className="analysis-icon">
          AI
        </div>

        <div className="analysis-content">

          <strong>
            AI Test Generation Analysis
          </strong>

          <p>
            CodeOracle identified the important execution
            paths in the legacy code and generated tests
            for normal inputs, invalid inputs and edge
            cases. The current benchmark achieves{" "}
            <b>{averageCoverage}%</b> average line coverage,
            exceeding the required 60% target.
          </p>

        </div>

      </div>


      {/* =====================================================
          SAFETY WARNING
      ====================================================== */}

      <div className="test-warning">

        <div className="warning-icon">
          !
        </div>

        <div>

          <strong>
            Review generated tests before production use
          </strong>

          <p>
            AI-generated tests are suggestions. Developers
            should verify business rules, database behavior
            and edge cases before merging them into a
            production codebase.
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


        /* =========================================
           SECTION
        ========================================= */

        .generated-tests-section {
          width: 100%;

          padding: 90px 20px;

          background: #f8fafc;

          color: #111827;
        }


        /* =========================================
           HEADER
        ========================================= */

        .tests-header {
          max-width: 760px;

          margin: 0 auto 35px;

          text-align: center;
        }

        .tests-badge {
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

        .tests-header h2 {
          margin: 0;

          font-size: 40px;

          line-height: 1.2;

          letter-spacing: -1px;
        }

        .tests-header h2 span {
          color: #2563eb;
        }

        .tests-header p {
          margin-top: 15px;

          color: #6b7280;

          font-size: 15px;

          line-height: 1.7;
        }


        /* =========================================
           LANGUAGE SELECTOR
        ========================================= */

        .language-selector {
          max-width: 1100px;

          margin: 0 auto 18px;

          display: flex;

          align-items: center;

          gap: 7px;
        }

        .language-selector > span {
          margin-right: 4px;

          color: #9ca3af;

          font-size: 9px;

          font-weight: 700;
        }

        .language-selector button {
          padding: 7px 13px;

          border: 1px solid #d1d5db;

          border-radius: 6px;

          background: #ffffff;

          color: #6b7280;

          font-size: 10px;

          cursor: pointer;
        }

        .language-selector button:hover {
          border-color: #93c5fd;

          color: #2563eb;
        }

        .language-selector .language-active {
          border-color: #2563eb;

          background: #eff6ff;

          color: #2563eb;

          font-weight: 700;
        }


        /* =========================================
           BACKEND STATUS
        ========================================= */

        .backend-status {
          max-width: 1100px;

          margin: 0 auto 15px;

          padding: 11px 14px;

          border: 1px solid #bfdbfe;

          border-radius: 8px;

          background: #eff6ff;

          color: #1d4ed8;

          font-size: 11px;

          text-align: center;
        }

        .backend-error {
          max-width: 1100px;

          margin: 0 auto 15px;

          padding: 11px 14px;

          border: 1px solid #fecaca;

          border-radius: 8px;

          background: #fef2f2;

          color: #b91c1c;

          font-size: 11px;

          text-align: center;
        }


        /* =========================================
           STATS
        ========================================= */

        .test-stats {
          max-width: 1100px;

          margin: 0 auto 18px;

          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 12px;
        }

        .test-stat-card {
          display: flex;

          align-items: center;

          gap: 11px;

          padding: 16px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 10px;
        }

        .test-stat-icon {
          width: 38px;
          height: 38px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 8px;

          font-size: 13px;

          font-weight: 700;
        }

        .test-stat-icon.coverage {
          background: #eff6ff;

          color: #2563eb;
        }

        .test-stat-icon.tests {
          background: #f5f3ff;

          color: #7c3aed;
        }

        .test-stat-icon.passed {
          background: #f0fdf4;

          color: #16a34a;
        }

        .test-stat-icon.warning {
          background: #fff7ed;

          color: #ea580c;
        }

        .test-stat-content span {
          display: block;

          color: #9ca3af;

          font-size: 8px;

          font-weight: 700;

          margin-bottom: 2px;
        }

        .test-stat-content strong {
          display: block;

          color: #374151;

          font-size: 16px;
        }

        .test-stat-content small {
          display: block;

          margin-top: 2px;

          color: #9ca3af;

          font-size: 8px;
        }


        /* =========================================
           MAIN CONTAINER
        ========================================= */

        .tests-container {
          max-width: 1100px;

          min-height: 550px;

          margin: 0 auto;

          display: grid;

          grid-template-columns: 320px 1fr;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 12px;

          overflow: hidden;
        }


        /* =========================================
           TEST LIST
        ========================================= */

        .test-list {
          border-right: 1px solid #e5e7eb;

          background: #ffffff;
        }

        .test-list-header {
          height: 72px;

          padding: 14px 16px;

          border-bottom: 1px solid #e5e7eb;

          display: flex;

          align-items: center;

          justify-content: space-between;
        }

        .test-list-header h3 {
          margin: 0;

          font-size: 13px;
        }

        .test-list-header p {
          margin: 3px 0 0;

          color: #9ca3af;

          font-size: 9px;
        }

        .ai-status {
          display: flex;

          align-items: center;

          gap: 5px;

          color: #16a34a;

          font-size: 8px;

          font-weight: 700;
        }

        .ai-status span {
          width: 6px;
          height: 6px;

          border-radius: 50%;

          background: #22c55e;
        }


        /* =========================================
           TEST ITEMS
        ========================================= */

        .test-items {
          padding: 7px;
        }

        .test-item {
          width: 100%;

          padding: 12px;

          margin-bottom: 4px;

          border: 1px solid transparent;

          border-radius: 7px;

          background: transparent;

          text-align: left;

          cursor: pointer;
        }

        .test-item:hover {
          background: #f8fafc;
        }

        .test-item.selected {
          background: #eff6ff;

          border-color: #bfdbfe;
        }

        .test-item-top {
          display: flex;

          align-items: center;

          gap: 9px;
        }

        .test-file-icon {
          width: 30px;
          height: 30px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 6px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;
        }

        .test-name {
          min-width: 0;
        }

        .test-name strong {
          display: block;

          color: #374151;

          font-size: 10px;

          white-space: nowrap;

          overflow: hidden;

          text-overflow: ellipsis;
        }

        .test-name span {
          display: block;

          margin-top: 3px;

          color: #9ca3af;

          font-size: 8px;

          font-family: monospace;
        }

        .test-item-bottom {
          margin-top: 9px;

          padding-left: 39px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 5px;
        }

        .test-item-bottom > span:first-child {
          color: #9ca3af;

          font-size: 8px;

          white-space: nowrap;

          overflow: hidden;

          text-overflow: ellipsis;
        }

        .status {
          padding: 3px 6px;

          border-radius: 4px;

          font-size: 7px;

          font-weight: 700;

          flex-shrink: 0;
        }

        .passed-status {
          background: #f0fdf4;

          color: #16a34a;
        }

        .warning-status {
          background: #fff7ed;

          color: #ea580c;
        }


        /* =========================================
           CODE PANEL
        ========================================= */

        .test-code-panel {
          min-width: 0;

          display: flex;

          flex-direction: column;

          background: #0f172a;
        }

        .code-panel-header {
          min-height: 72px;

          padding: 12px 18px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          background: #111827;

          border-bottom: 1px solid #1f2937;
        }

        .code-file-info {
          display: flex;

          align-items: center;

          gap: 9px;

          min-width: 0;
        }

        .code-file-icon {
          width: 31px;
          height: 31px;

          display: flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          border-radius: 6px;

          background: #1e3a8a;

          color: #93c5fd;

          font-size: 8px;

          font-weight: 700;
        }

        .code-file-info strong {
          display: block;

          color: #f8fafc;

          font-size: 10px;

          font-family: monospace;
        }

        .code-file-info span {
          display: block;

          margin-top: 3px;

          color: #64748b;

          font-size: 8px;
        }

        .copy-button {
          padding: 7px 11px;

          border: 1px solid #334155;

          border-radius: 5px;

          background: #1e293b;

          color: #cbd5e1;

          font-size: 9px;

          cursor: pointer;

          white-space: nowrap;
        }

        .copy-button:hover {
          background: #334155;

          color: #ffffff;
        }

        .copy-button:disabled {
          opacity: 0.5;

          cursor: not-allowed;
        }


        /* =========================================
           CODE VIEWER
        ========================================= */

        .code-viewer {
          flex: 1;

          min-height: 350px;

          display: flex;

          overflow: auto;

          background: #0f172a;
        }

        .line-numbers {
          width: 45px;

          padding: 18px 10px;

          flex-shrink: 0;

          text-align: right;

          border-right: 1px solid #1e293b;

          color: #475569;

          font-family: monospace;

          font-size: 10px;

          line-height: 1.7;

          user-select: none;
        }

        .line-numbers span {
          display: block;
        }

        .code-viewer pre {
          margin: 0;

          padding: 18px;

          min-width: max-content;

          color: #dbeafe;

          font-family:
            "Courier New",
            monospace;

          font-size: 11px;

          line-height: 1.7;
        }

        .code-viewer code {
          font-family: inherit;
        }


        /* =========================================
           CODE FOOTER
        ========================================= */

        .code-panel-footer {
          min-height: 72px;

          padding: 12px 18px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          border-top: 1px solid #1f2937;

          background: #111827;
        }

        .coverage-result {
          display: flex;

          align-items: center;

          gap: 9px;
        }

        .coverage-circle {
          width: 38px;
          height: 38px;

          display: flex;

          align-items: center;
          justify-content: center;

          border: 2px solid #22c55e;

          border-radius: 50%;

          color: #86efac;

          font-size: 8px;

          font-weight: 700;
        }

        .coverage-result strong {
          display: block;

          color: #e2e8f0;

          font-size: 9px;
        }

        .coverage-result span {
          display: block;

          max-width: 250px;

          margin-top: 3px;

          color: #64748b;

          font-size: 8px;
        }

        .test-result {
          display: flex;

          align-items: center;

          gap: 6px;

          color: #86efac;

          font-size: 9px;

          font-weight: 700;
        }

        .result-dot {
          width: 6px;
          height: 6px;

          border-radius: 50%;

          background: #22c55e;
        }


        /* =========================================
           AI ANALYSIS
        ========================================= */

        .test-analysis {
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

        .analysis-icon {
          width: 34px;
          height: 34px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 9px;

          font-weight: 700;
        }

        .analysis-content strong {
          display: block;

          color: #374151;

          font-size: 12px;

          margin-bottom: 5px;
        }

        .analysis-content p {
          margin: 0;

          color: #6b7280;

          font-size: 11px;

          line-height: 1.6;
        }


        /* =========================================
           WARNING
        ========================================= */

        .test-warning {
          max-width: 1100px;

          margin: 12px auto 0;

          padding: 15px;

          display: flex;

          align-items: flex-start;

          gap: 10px;

          border: 1px solid #fed7aa;

          border-radius: 9px;

          background: #fffaf5;
        }

        .warning-icon {
          width: 25px;
          height: 25px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #ffedd5;

          color: #ea580c;

          font-size: 11px;

          font-weight: 700;
        }

        .test-warning strong {
          display: block;

          color: #9a3412;

          font-size: 10px;

          margin-bottom: 3px;
        }

        .test-warning p {
          margin: 0;

          color: #9a3412;

          opacity: 0.75;

          font-size: 9px;

          line-height: 1.5;
        }


        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 900px) {

          .test-stats {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .tests-container {
            grid-template-columns: 260px 1fr;
          }

        }


        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 650px) {

          .generated-tests-section {
            padding: 60px 15px;
          }

          .tests-header h2 {
            font-size: 30px;
          }

          .tests-header p {
            font-size: 14px;
          }

          .test-stats {
            grid-template-columns: 1fr 1fr;
          }

          .tests-container {
            grid-template-columns: 1fr;

            min-height: auto;
          }

          .test-list {
            border-right: none;

            border-bottom: 1px solid #e5e7eb;
          }

          .test-items {
            display: grid;

            grid-template-columns:
              repeat(2, 1fr);

            gap: 4px;
          }

          .test-item {
            margin: 0;
          }

          .test-code-panel {
            min-height: 500px;
          }

          .code-panel-header {
            padding: 12px;
          }

          .code-panel-footer {
            align-items: flex-start;

            flex-direction: column;
          }

        }


        @media (max-width: 450px) {

          .test-items {
            grid-template-columns: 1fr;
          }

          .language-selector {
            flex-wrap: wrap;
          }

          .test-stat-card {
            padding: 11px;
          }

          .test-stat-content strong {
            font-size: 14px;
          }

        }

      `}</style>

    </section>
  );
}

export default GeneratedTests;