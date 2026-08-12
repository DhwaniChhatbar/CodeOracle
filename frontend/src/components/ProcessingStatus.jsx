import React, { useEffect, useState } from "react";

function ProcessingStatus({
  isProcessing = false,
  onComplete,
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    {
      id: 1,
      title: "Uploading Codebase",
      description: "Preparing your project for analysis",
      icon: "↑",
    },
    {
      id: 2,
      title: "Scanning Code",
      description: "Finding files, classes, functions and imports",
      icon: "⌕",
    },
    {
      id: 3,
      title: "Understanding Code",
      description: "Generating module and function explanations",
      icon: "AI",
    },
    {
      id: 4,
      title: "Building Dependency Graph",
      description: "Mapping relationships between code modules",
      icon: "◇",
    },
    {
      id: 5,
      title: "Generating Tests",
      description: "Creating unit tests for important functions",
      icon: "✓",
    },
    {
      id: 6,
      title: "Modernizing Code",
      description: "Preparing safer refactored code",
      icon: "↻",
    },
  ];

  /*
   * Demo processing flow.
   *
   * Later this can be controlled by your backend/WebSocket
   * instead of this simulated timer.
   */
  useEffect(() => {
    if (!isProcessing) {
      setCurrentStep(0);
      setProgress(0);
      return;
    }

    setCurrentStep(0);
    setProgress(0);

    const totalSteps = steps.length;

    const interval = setInterval(() => {
      setProgress((previousProgress) => {
        const nextProgress = previousProgress + 2;

        const calculatedStep = Math.min(
          Math.floor(nextProgress / (100 / totalSteps)),
          totalSteps - 1
        );

        setCurrentStep(calculatedStep);

        if (nextProgress >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            if (onComplete) {
              onComplete();
            }
          }, 500);

          return 100;
        }

        return nextProgress;
      });
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, [isProcessing]);

  if (!isProcessing) {
    return null;
  }

  return (
    <section className="processing-section" id="processing">

      <div className="processing-container">

        {/* Header */}
        <div className="processing-header">

          <div className="processing-badge">
            CODEORACLE AI ENGINE
          </div>

          <h2>
            Analyzing Your
            <span> Codebase</span>
          </h2>

          <p>
            CodeOracle is analyzing your legacy project.
            This may take a few moments.
          </p>

        </div>


        {/* Main Processing Card */}
        <div className="processing-card">

          {/* Top Progress */}
          <div className="progress-header">

            <div>
              <span className="progress-label">
                Overall Progress
              </span>

              <h3>
                {progress}%
              </h3>
            </div>

            <div className="processing-animation">
              <div className="pulse-circle"></div>
            </div>

          </div>


          {/* Progress Bar */}
          <div className="main-progress-bar">

            <div
              className="main-progress-fill"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>


          {/* Current Activity */}
          <div className="current-activity">

            <div className="activity-icon">
              {steps[currentStep]?.icon}
            </div>

            <div className="activity-content">

              <span>
                CURRENT ACTIVITY
              </span>

              <h4>
                {steps[currentStep]?.title}
              </h4>

              <p>
                {steps[currentStep]?.description}
              </p>

            </div>

          </div>


          {/* Steps */}
          <div className="steps-container">

            {steps.map((step, index) => {

              const isCompleted =
                index < currentStep ||
                progress === 100;

              const isCurrent =
                index === currentStep &&
                progress < 100;

              return (
                <div
                  className={`processing-step ${
                    isCompleted
                      ? "completed"
                      : ""
                  } ${
                    isCurrent
                      ? "current"
                      : ""
                  }`}
                  key={step.id}
                >

                  {/* Step Icon */}
                  <div className="step-icon">

                    {isCompleted ? (
                      "✓"
                    ) : (
                      step.icon
                    )}

                  </div>


                  {/* Step Content */}
                  <div className="step-content">

                    <h4>
                      {step.title}
                    </h4>

                    <p>
                      {step.description}
                    </p>

                  </div>


                  {/* Step Status */}
                  <div className="step-status">

                    {isCompleted && (
                      <span className="completed-text">
                        Complete
                      </span>
                    )}

                    {isCurrent && (
                      <span className="running-text">
                        Processing
                      </span>
                    )}

                    {!isCompleted && !isCurrent && (
                      <span className="waiting-text">
                        Waiting
                      </span>
                    )}

                  </div>

                </div>
              );
            })}

          </div>


          {/* Bottom Information */}
          <div className="processing-info">

            <div className="info-item">

              <span className="info-icon">
                ⚡
              </span>

              <div>
                <strong>
                  AI Analysis
                </strong>

                <p>
                  Understanding your code structure
                </p>
              </div>

            </div>


            <div className="info-item">

              <span className="info-icon">
                ◈
              </span>

              <div>
                <strong>
                  Multiple Languages
                </strong>

                <p>
                  Python + Java supported
                </p>
              </div>

            </div>


            <div className="info-item">

              <span className="info-icon">
                🔒
              </span>

              <div>
                <strong>
                  Secure Processing
                </strong>

                <p>
                  Your source code stays protected
                </p>
              </div>

            </div>

          </div>

        </div>


        {/* Warning */}
        <div className="processing-warning">

          <span>
            ℹ
          </span>

          <p>
            Please don't close or refresh this page while
            your codebase is being analyzed.
          </p>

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

        .processing-section {
          width: 100%;

          min-height: 100vh;

          padding: 80px 20px;

          background: #f8fafc;

          color: #111827;
        }


        /* =========================
           CONTAINER
        ========================= */

        .processing-container {
          max-width: 900px;

          margin: 0 auto;
        }


        /* =========================
           HEADER
        ========================= */

        .processing-header {
          text-align: center;

          margin-bottom: 40px;
        }

        .processing-badge {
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

        .processing-header h2 {
          margin: 0;

          font-size: 40px;

          line-height: 1.2;

          letter-spacing: -1px;
        }

        .processing-header h2 span {
          color: #2563eb;
        }

        .processing-header p {
          max-width: 650px;

          margin: 16px auto 0;

          color: #6b7280;

          font-size: 15px;

          line-height: 1.7;
        }


        /* =========================
           MAIN CARD
        ========================= */

        .processing-card {
          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 18px;

          padding: 32px;

          box-shadow:
            0 10px 35px rgba(0, 0, 0, 0.05);
        }


        /* =========================
           PROGRESS HEADER
        ========================= */

        .progress-header {
          display: flex;

          align-items: center;

          justify-content: space-between;

          margin-bottom: 18px;
        }

        .progress-label {
          color: #6b7280;

          font-size: 12px;

          font-weight: 600;

          text-transform: uppercase;

          letter-spacing: 0.5px;
        }

        .progress-header h3 {
          margin: 5px 0 0;

          font-size: 30px;

          line-height: 1;

          color: #2563eb;
        }


        /* =========================
           ANIMATION
        ========================= */

        .processing-animation {
          width: 55px;

          height: 55px;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 50%;

          background: #eff6ff;
        }

        .pulse-circle {
          width: 16px;

          height: 16px;

          border-radius: 50%;

          background: #2563eb;

          animation: pulse 1.4s infinite;
        }

        @keyframes pulse {

          0% {
            transform: scale(0.8);
            opacity: 0.5;
          }

          50% {
            transform: scale(1.2);
            opacity: 1;
          }

          100% {
            transform: scale(0.8);
            opacity: 0.5;
          }

        }


        /* =========================
           MAIN PROGRESS BAR
        ========================= */

        .main-progress-bar {
          width: 100%;

          height: 9px;

          background: #e5e7eb;

          border-radius: 20px;

          overflow: hidden;

          margin-bottom: 28px;
        }

        .main-progress-fill {
          height: 100%;

          background: #2563eb;

          border-radius: 20px;

          transition: width 0.2s ease;
        }


        /* =========================
           CURRENT ACTIVITY
        ========================= */

        .current-activity {
          display: flex;

          align-items: center;

          gap: 15px;

          padding: 18px;

          border-radius: 12px;

          background: #f8fafc;

          border: 1px solid #e5e7eb;

          margin-bottom: 28px;
        }

        .activity-icon {
          width: 45px;

          height: 45px;

          flex-shrink: 0;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 10px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 14px;

          font-weight: 700;
        }

        .activity-content span {
          color: #2563eb;

          font-size: 10px;

          font-weight: 700;

          letter-spacing: 0.8px;
        }

        .activity-content h4 {
          margin: 3px 0;

          font-size: 15px;

          color: #111827;
        }

        .activity-content p {
          margin: 0;

          color: #6b7280;

          font-size: 12px;
        }


        /* =========================
           STEPS
        ========================= */

        .steps-container {
          display: flex;

          flex-direction: column;
        }

        .processing-step {
          display: flex;

          align-items: center;

          gap: 15px;

          min-height: 70px;

          padding: 10px 0;

          border-bottom: 1px solid #f3f4f6;
        }

        .processing-step:last-child {
          border-bottom: none;
        }


        /* =========================
           STEP ICON
        ========================= */

        .step-icon {
          width: 38px;

          height: 38px;

          flex-shrink: 0;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 50%;

          background: #f3f4f6;

          color: #9ca3af;

          font-size: 13px;

          font-weight: 700;
        }

        .processing-step.current .step-icon {
          background: #eff6ff;

          color: #2563eb;

          border: 2px solid #93c5fd;
        }

        .processing-step.completed .step-icon {
          background: #dcfce7;

          color: #16a34a;
        }


        /* =========================
           STEP CONTENT
        ========================= */

        .step-content {
          flex: 1;
        }

        .step-content h4 {
          margin: 0;

          font-size: 14px;

          font-weight: 600;

          color: #374151;
        }

        .processing-step.current .step-content h4 {
          color: #2563eb;
        }

        .step-content p {
          margin: 3px 0 0;

          color: #9ca3af;

          font-size: 11px;

          line-height: 1.5;
        }


        /* =========================
           STATUS
        ========================= */

        .step-status {
          flex-shrink: 0;
        }

        .completed-text {
          color: #16a34a;

          font-size: 11px;

          font-weight: 600;
        }

        .running-text {
          color: #2563eb;

          font-size: 11px;

          font-weight: 600;
        }

        .waiting-text {
          color: #9ca3af;

          font-size: 11px;
        }


        /* =========================
           INFORMATION
        ========================= */

        .processing-info {
          display: grid;

          grid-template-columns: repeat(3, 1fr);

          gap: 15px;

          margin-top: 30px;

          padding-top: 25px;

          border-top: 1px solid #e5e7eb;
        }

        .info-item {
          display: flex;

          align-items: flex-start;

          gap: 9px;
        }

        .info-icon {
          color: #2563eb;

          font-size: 15px;
        }

        .info-item strong {
          display: block;

          font-size: 11px;

          color: #374151;
        }

        .info-item p {
          margin: 3px 0 0;

          color: #9ca3af;

          font-size: 10px;

          line-height: 1.4;
        }


        /* =========================
           WARNING
        ========================= */

        .processing-warning {
          display: flex;

          align-items: center;

          justify-content: center;

          gap: 8px;

          margin-top: 22px;

          color: #9ca3af;

          font-size: 12px;

          text-align: center;
        }

        .processing-warning span {
          width: 18px;

          height: 18px;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 50%;

          background: #e5e7eb;

          color: #6b7280;

          font-size: 11px;

          font-weight: 700;
        }

        .processing-warning p {
          margin: 0;
        }


        /* =========================
           TABLET
        ========================= */

        @media (max-width: 700px) {

          .processing-header h2 {
            font-size: 34px;
          }

          .processing-card {
            padding: 22px;
          }

          .processing-info {
            grid-template-columns: 1fr;
          }

        }


        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 500px) {

          .processing-section {
            padding: 60px 15px;
          }

          .processing-header h2 {
            font-size: 29px;
          }

          .processing-header p {
            font-size: 14px;
          }

          .step-status {
            display: none;
          }

          .current-activity {
            padding: 14px;
          }

          .processing-warning {
            align-items: flex-start;

            text-align: left;
          }

        }

      `}</style>

    </section>
  );
}

export default ProcessingStatus;