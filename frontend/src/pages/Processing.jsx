import React, { useEffect, useState } from "react";

function Processing() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const steps = [
    {
      number: "01",
      title: "Uploading Codebase",
      description: "Preparing your project for analysis...",
      icon: "↑",
    },
    {
      number: "02",
      title: "Scanning Files",
      description: "Finding source files, modules and functions...",
      icon: "⌕",
    },
    {
      number: "03",
      title: "Understanding Code",
      description: "AI is analyzing your legacy code...",
      icon: "AI",
    },
    {
      number: "04",
      title: "Building Dependencies",
      description: "Creating the code dependency graph...",
      icon: "↗",
    },
    {
      number: "05",
      title: "Generating Tests",
      description: "Creating automated unit tests...",
      icon: "✓",
    },
    {
      number: "06",
      title: "Modernizing Code",
      description: "Preparing safer refactored code...",
      icon: "</>",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((previousProgress) => {
        const nextProgress = previousProgress + 1.5;

        if (nextProgress >= 100) {
          clearInterval(interval);

          setCompleted(true);
          setCurrentStep(steps.length);

          return 100;
        }

        const calculatedStep = Math.min(
          Math.floor(nextProgress / (100 / steps.length)),
          steps.length - 1
        );

        setCurrentStep(calculatedStep);

        return nextProgress;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  const handleViewResults = () => {
    const element = document.getElementById("results");

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      window.location.hash = "results";
    }
  };

  return (
    <section
      className="processing-page"
      id="processing"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="processing-header">

        <div className="processing-badge">
          CODEORACLE ENGINE
        </div>

        <h1>
          {completed ? (
            <>
              Analysis
              <span> complete.</span>
            </>
          ) : (
            <>
              Understanding your
              <span> codebase.</span>
            </>
          )}
        </h1>

        <p>
          {completed
            ? "Your legacy project has been successfully analyzed."
            : "CodeOracle is running its AI-powered code analysis pipeline."}
        </p>

      </div>


      {/* =====================================================
          MAIN PROCESSING CARD
      ====================================================== */}

      <div className="processing-container">

        {/* Top status */}

        <div className="processing-top">

          <div className="status-left">

            <div
              className={
                completed
                  ? "status-icon completed"
                  : "status-icon"
              }
            >
              {completed ? "✓" : "AI"}
            </div>

            <div>

              <strong>
                {completed
                  ? "Analysis Complete"
                  : "AI Analysis in Progress"}
              </strong>

              <span>
                {completed
                  ? "All analysis stages completed successfully"
                  : `Step ${Math.min(
                      currentStep + 1,
                      steps.length
                    )} of ${steps.length}`}
              </span>

            </div>

          </div>


          <div className="percentage">
            {Math.round(progress)}%
          </div>

        </div>


        {/* Progress bar */}

        <div className="main-progress">

          <div
            className="main-progress-fill"
            style={{
              width: `${progress}%`,
            }}
          ></div>

        </div>


        {/* ===================================================
            STEPS
        ==================================================== */}

        <div className="steps-list">

          {steps.map((step, index) => {

            const isCompleted =
              completed || index < currentStep;

            const isActive =
              !completed && index === currentStep;

            return (
              <div
                className={
                  isCompleted
                    ? "processing-step completed"
                    : isActive
                    ? "processing-step active"
                    : "processing-step"
                }
                key={step.number}
              >

                {/* Step icon */}

                <div className="step-status">

                  {isCompleted ? (
                    <span className="check">
                      ✓
                    </span>
                  ) : isActive ? (
                    <span className="loader">
                      <span></span>
                    </span>
                  ) : (
                    <span className="step-icon">
                      {step.icon}
                    </span>
                  )}

                </div>


                {/* Step information */}

                <div className="step-information">

                  <div className="step-title-row">

                    <span className="step-number">
                      {step.number}
                    </span>

                    <h3>
                      {step.title}
                    </h3>

                  </div>

                  <p>
                    {step.description}
                  </p>

                </div>


                {/* Status */}

                <div className="step-result">

                  {isCompleted && (
                    <span className="done-text">
                      DONE
                    </span>
                  )}

                  {isActive && (
                    <span className="running-text">
                      RUNNING
                    </span>
                  )}

                  {!isCompleted && !isActive && (
                    <span className="waiting-text">
                      WAITING
                    </span>
                  )}

                </div>

              </div>
            );
          })}

        </div>


        {/* ===================================================
            LIVE ANALYSIS
        ==================================================== */}

        {!completed && (

          <div className="live-analysis">

            <div className="live-dot"></div>

            <span>
              CodeOracle AI engine is processing your project
            </span>

            <div className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

          </div>

        )}


        {/* ===================================================
            COMPLETED
        ==================================================== */}

        {completed && (

          <div className="completed-section">

            <div className="completed-icon">
              ✓
            </div>

            <div className="completed-text">

              <strong>
                Your codebase is ready.
              </strong>

              <span>
                Explanation, dependency graph, tests and
                refactored code have been generated.
              </span>

            </div>

            <button
              className="results-button"
              onClick={handleViewResults}
            >
              View Results
              <span>→</span>
            </button>

          </div>

        )}

      </div>


      {/* =====================================================
          ANALYSIS FEATURES
      ====================================================== */}

      <div className="analysis-features">

        <div className="analysis-feature">

          <div className="feature-icon">
            AI
          </div>

          <div>

            <strong>
              AI Explanation
            </strong>

            <span>
              Function & module understanding
            </span>

          </div>

        </div>


        <div className="analysis-feature">

          <div className="feature-icon">
            ↗
          </div>

          <div>

            <strong>
              Dependencies
            </strong>

            <span>
              Architecture visualization
            </span>

          </div>

        </div>


        <div className="analysis-feature">

          <div className="feature-icon">
            ✓
          </div>

          <div>

            <strong>
              Unit Tests
            </strong>

            <span>
              Automated test generation
            </span>

          </div>

        </div>


        <div className="analysis-feature">

          <div className="feature-icon">
            &lt;/&gt;
          </div>

          <div>

            <strong>
              Refactoring
            </strong>

            <span>
              Safer modern code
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


        /* =================================================
           PAGE
        ================================================= */

        .processing-page {
          min-height: 100vh;

          padding:
            100px
            20px;

          background: #f8fafc;

          color: #111827;
        }


        /* =================================================
           HEADER
        ================================================= */

        .processing-header {
          max-width: 700px;

          margin: 0 auto 45px;

          text-align: center;
        }

        .processing-badge {
          margin-bottom: 15px;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;

          letter-spacing: 1px;
        }

        .processing-header h1 {
          margin: 0;

          font-size:
            clamp(35px, 5vw, 55px);

          line-height: 1.1;

          letter-spacing: -2px;
        }

        .processing-header h1 span {
          color: #2563eb;
        }

        .processing-header p {
          margin: 15px auto 0;

          color: #64748b;

          font-size: 12px;

          line-height: 1.7;
        }


        /* =================================================
           CONTAINER
        ================================================= */

        .processing-container {
          max-width: 850px;

          margin: 0 auto;

          padding: 22px;

          border:
            1px solid
            #e5e7eb;

          border-radius: 12px;

          background: #ffffff;

          box-shadow:
            0 15px 40px
            rgba(15, 23, 42, 0.06);
        }


        /* =================================================
           TOP STATUS
        ================================================= */

        .processing-top {
          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 20px;

          margin-bottom: 15px;
        }

        .status-left {
          display: flex;

          align-items: center;

          gap: 10px;
        }

        .status-icon {
          width: 42px;
          height: 42px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 8px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 9px;

          font-weight: 700;
        }

        .status-icon.completed {
          background: #f0fdf4;

          color: #16a34a;
        }

        .status-left strong {
          display: block;

          color: #374151;

          font-size: 10px;
        }

        .status-left span {
          display: block;

          margin-top: 4px;

          color: #94a3b8;

          font-size: 7px;
        }

        .percentage {
          color: #2563eb;

          font-family: monospace;

          font-size: 16px;

          font-weight: 700;
        }


        /* =================================================
           MAIN PROGRESS
        ================================================= */

        .main-progress {
          width: 100%;

          height: 6px;

          margin-bottom: 25px;

          overflow: hidden;

          border-radius: 10px;

          background: #e2e8f0;
        }

        .main-progress-fill {
          height: 100%;

          border-radius: 10px;

          background: #2563eb;

          transition:
            width 0.15s linear;
        }


        /* =================================================
           STEPS
        ================================================= */

        .steps-list {
          border:
            1px solid
            #e5e7eb;

          border-radius: 8px;

          overflow: hidden;
        }

        .processing-step {
          min-height: 70px;

          padding: 12px 15px;

          display: flex;

          align-items: center;

          gap: 12px;

          border-bottom:
            1px solid
            #f1f5f9;

          background: #ffffff;

          transition:
            background 0.2s;
        }

        .processing-step:last-child {
          border-bottom: none;
        }

        .processing-step.active {
          background: #f8fbff;
        }

        .processing-step.completed {
          background: #fcfffd;
        }


        /* =================================================
           STEP STATUS
        ================================================= */

        .step-status {
          width: 32px;
          height: 32px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          background: #f1f5f9;
        }

        .processing-step.active .step-status {
          background: #eff6ff;
        }

        .processing-step.completed .step-status {
          background: #f0fdf4;
        }

        .step-icon {
          color: #94a3b8;

          font-family: monospace;

          font-size: 7px;

          font-weight: 700;
        }

        .check {
          color: #16a34a;

          font-size: 12px;

          font-weight: 700;
        }


        /* =================================================
           LOADER
        ================================================= */

        .loader {
          width: 14px;
          height: 14px;

          border:
            2px solid
            #bfdbfe;

          border-top-color: #2563eb;

          border-radius: 50%;

          animation:
            spin 0.8s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }


        /* =================================================
           STEP INFORMATION
        ================================================= */

        .step-information {
          flex: 1;

          min-width: 0;
        }

        .step-title-row {
          display: flex;

          align-items: center;

          gap: 7px;
        }

        .step-number {
          color: #94a3b8;

          font-family: monospace;

          font-size: 7px;
        }

        .step-information h3 {
          margin: 0;

          color: #374151;

          font-size: 10px;
        }

        .step-information p {
          margin: 4px 0 0;

          color: #94a3b8;

          font-size: 7px;

          line-height: 1.5;
        }


        /* =================================================
           STEP RESULT
        ================================================= */

        .step-result {
          flex-shrink: 0;
        }

        .done-text {
          color: #16a34a;

          font-family: monospace;

          font-size: 6px;

          font-weight: 700;
        }

        .running-text {
          color: #2563eb;

          font-family: monospace;

          font-size: 6px;

          font-weight: 700;
        }

        .waiting-text {
          color: #cbd5e1;

          font-family: monospace;

          font-size: 6px;

          font-weight: 700;
        }


        /* =================================================
           LIVE ANALYSIS
        ================================================= */

        .live-analysis {
          margin-top: 15px;

          padding: 10px 12px;

          display: flex;

          align-items: center;

          gap: 7px;

          border:
            1px solid
            #dbeafe;

          border-radius: 6px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 7px;
        }

        .live-dot {
          width: 5px;
          height: 5px;

          border-radius: 50%;

          background: #2563eb;

          animation:
            pulse 1s infinite;
        }

        @keyframes pulse {

          0% {
            opacity: 1;
          }

          50% {
            opacity: 0.3;
          }

          100% {
            opacity: 1;
          }

        }

        .typing-dots {
          display: flex;

          gap: 3px;

          margin-left: auto;
        }

        .typing-dots span {
          width: 3px;
          height: 3px;

          border-radius: 50%;

          background: #2563eb;

          animation:
            typing 1s infinite;
        }

        .typing-dots span:nth-child(2) {
          animation-delay: 0.15s;
        }

        .typing-dots span:nth-child(3) {
          animation-delay: 0.3s;
        }

        @keyframes typing {

          0% {
            opacity: 0.3;
          }

          50% {
            opacity: 1;
          }

          100% {
            opacity: 0.3;
          }

        }


        /* =================================================
           COMPLETED
        ================================================= */

        .completed-section {
          margin-top: 15px;

          padding: 14px;

          display: flex;

          align-items: center;

          gap: 10px;

          border:
            1px solid
            #bbf7d0;

          border-radius: 7px;

          background: #f0fdf4;
        }

        .completed-icon {
          width: 32px;
          height: 32px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 7px;

          background: #dcfce7;

          color: #16a34a;

          font-weight: 700;
        }

        .completed-text {
          flex: 1;
        }

        .completed-text strong {
          display: block;

          color: #15803d;

          font-size: 8px;
        }

        .completed-text span {
          display: block;

          margin-top: 3px;

          color: #65a30d;

          font-size: 7px;
        }

        .results-button {
          padding: 9px 12px;

          display: flex;

          align-items: center;

          gap: 7px;

          border: none;

          border-radius: 5px;

          background: #16a34a;

          color: #ffffff;

          font-size: 7px;

          font-weight: 700;

          cursor: pointer;
        }

        .results-button:hover {
          background: #15803d;
        }

        .results-button span {
          font-size: 10px;
        }


        /* =================================================
           ANALYSIS FEATURES
        ================================================= */

        .analysis-features {
          max-width: 850px;

          margin: 18px auto 0;

          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 8px;
        }

        .analysis-feature {
          padding: 14px;

          display: flex;

          align-items: center;

          gap: 8px;

          border:
            1px solid
            #e5e7eb;

          border-radius: 7px;

          background: #ffffff;
        }

        .feature-icon {
          width: 30px;
          height: 30px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 6px;

          background: #eff6ff;

          color: #2563eb;

          font-family: monospace;

          font-size: 7px;

          font-weight: 700;
        }

        .analysis-feature strong {
          display: block;

          color: #374151;

          font-size: 7px;
        }

        .analysis-feature span {
          display: block;

          margin-top: 3px;

          color: #94a3b8;

          font-size: 6px;

          line-height: 1.4;
        }


        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 700px) {

          .processing-page {
            padding:
              70px
              15px;
          }

          .processing-container {
            padding: 12px;
          }

          .processing-step {
            padding: 12px 10px;
          }

          .step-result {
            display: none;
          }

          .analysis-features {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .completed-section {
            flex-wrap: wrap;
          }

          .results-button {
            width: 100%;

            justify-content: center;
          }

        }

      `}</style>
    </section>
  );
}

export default Processing;