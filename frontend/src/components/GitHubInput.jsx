import React, { useState } from "react";

function GitHubInput() {
  const [githubUrl, setGithubUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Validate GitHub URL
  const isValidGitHubUrl = (url) => {
    try {
      const parsedUrl = new URL(url);

      return (
        parsedUrl.hostname === "github.com" ||
        parsedUrl.hostname === "www.github.com"
      );
    } catch {
      return false;
    }
  };

  // Handle GitHub URL input
  const handleChange = (event) => {
    setGithubUrl(event.target.value);
    setError("");
    setSuccess("");
  };

  // Analyze repository
  const handleAnalyze = async () => {
    setError("");
    setSuccess("");

    if (!githubUrl.trim()) {
      setError("Please enter a GitHub repository URL.");
      return;
    }

    if (!isValidGitHubUrl(githubUrl.trim())) {
      setError("Please enter a valid GitHub repository URL.");
      return;
    }

    setIsAnalyzing(true);
    setProgress(0);

    /*
      FRONTEND DEMO

      Later, replace this section with your FastAPI request:

      const response = await fetch(
        "http://localhost:8000/api/github/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            repository_url: githubUrl
          })
        }
      );

      const data = await response.json();
    */

    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += 10;

      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);

        setIsAnalyzing(false);

        setSuccess(
          "Repository connected successfully. Analysis is ready to start."
        );
      }
    }, 200);
  };

  // Clear input
  const handleClear = () => {
    setGithubUrl("");
    setError("");
    setSuccess("");
    setProgress(0);
  };

  // Press Enter to analyze
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleAnalyze();
    }
  };

  return (
    <section className="github-section" id="github">

      {/* Header */}
      <div className="github-header">

        <div className="github-badge">
          GITHUB INTEGRATION
        </div>

        <h2>
          Analyze Your
          <span> GitHub Repository</span>
        </h2>

        <p>
          Connect your repository and let CodeOracle analyze your
          legacy codebase automatically.
        </p>

      </div>


      {/* Main Card */}
      <div className="github-container">

        <div className="github-card">

          {/* GitHub Icon */}
          <div className="github-main-icon">
            GH
          </div>


          <h3>
            Connect a GitHub Repository
          </h3>

          <p className="github-card-description">
            Enter the URL of a public GitHub repository
            containing your legacy code.
          </p>


          {/* Input */}
          <div className="github-input-wrapper">

            <div className="input-icon">
              ↗
            </div>

            <input
              type="text"
              value={githubUrl}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="https://github.com/username/repository"
              disabled={isAnalyzing}
            />

            {githubUrl && !isAnalyzing && (
              <button
                className="clear-button"
                onClick={handleClear}
                type="button"
              >
                ×
              </button>
            )}

          </div>


          {/* Analyze Button */}
          <button
            className="analyze-github-button"
            onClick={handleAnalyze}
            disabled={isAnalyzing}
          >

            {isAnalyzing ? (
              <>
                Analyzing Repository...
              </>
            ) : (
              <>
                Analyze Repository →
              </>
            )}

          </button>


          {/* Progress */}
          {isAnalyzing && (
            <div className="progress-area">

              <div className="progress-top">

                <span>
                  Connecting to GitHub...
                </span>

                <span>
                  {progress}%
                </span>

              </div>

              <div className="progress-bar">

                <div
                  className="progress-fill"
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

            </div>
          )}


          {/* Success */}
          {success && (
            <div className="success-message">

              <span className="success-icon">
                ✓
              </span>

              <div>
                <strong>Repository Connected</strong>

                <p>{success}</p>
              </div>

            </div>
          )}


          {/* Error */}
          {error && (
            <div className="error-message">

              <span>
                ⚠
              </span>

              <p>
                {error}
              </p>

            </div>
          )}


          {/* Supported Repository */}
          <div className="repository-info">

            <div>
              <span className="check">
                ✓
              </span>

              Public repositories supported
            </div>

            <div>
              <span className="check">
                ✓
              </span>

              Python and Java supported
            </div>

            <div>
              <span className="check">
                ✓
              </span>

              Up to 10,000 lines
            </div>

          </div>

        </div>


        {/* Process Explanation */}
        <div className="process-card">

          <h3>
            What happens after you connect?
          </h3>

          <div className="process-list">

            <div className="process-item">

              <div className="process-number">
                01
              </div>

              <div>
                <h4>
                  Repository Analysis
                </h4>

                <p>
                  CodeOracle scans files, classes,
                  functions, and imports.
                </p>
              </div>

            </div>


            <div className="process-item">

              <div className="process-number">
                02
              </div>

              <div>
                <h4>
                  AI Explanation
                </h4>

                <p>
                  AI generates clear module and
                  function-level explanations.
                </p>
              </div>

            </div>


            <div className="process-item">

              <div className="process-number">
                03
              </div>

              <div>
                <h4>
                  Dependency Graph
                </h4>

                <p>
                  Dependencies between files and
                  modules are visualized.
                </p>
              </div>

            </div>


            <div className="process-item">

              <div className="process-number">
                04
              </div>

              <div>
                <h4>
                  Test & Modernize
                </h4>

                <p>
                  Unit tests and modernized code
                  are generated with safety warnings.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* Security Note */}
      <div className="security-note">

        <span>
          🔒
        </span>

        <p>
          Your repository is analyzed securely.
          Never upload code containing passwords,
          API keys, or other sensitive credentials.
        </p>

      </div>


      {/* CSS */}
      <style>{`

        * {
          box-sizing: border-box;
        }


        /* =========================
           SECTION
        ========================= */

        .github-section {
          width: 100%;
          padding: 90px 20px;

          background: #ffffff;

          color: #111827;
        }


        /* =========================
           HEADER
        ========================= */

        .github-header {
          max-width: 720px;

          margin: 0 auto 50px;

          text-align: center;
        }

        .github-badge {
          display: inline-block;

          padding: 7px 14px;

          border-radius: 20px;

          background: #f3f4f6;

          color: #111827;

          font-size: 11px;

          font-weight: 700;

          letter-spacing: 1px;

          margin-bottom: 15px;
        }

        .github-header h2 {
          margin: 0;

          font-size: 40px;

          line-height: 1.2;

          letter-spacing: -1px;
        }

        .github-header h2 span {
          color: #2563eb;
        }

        .github-header p {
          margin-top: 18px;

          color: #6b7280;

          font-size: 16px;

          line-height: 1.7;
        }


        /* =========================
           MAIN CONTAINER
        ========================= */

        .github-container {
          max-width: 1000px;

          margin: 0 auto;

          display: grid;

          grid-template-columns: 1.2fr 0.8fr;

          gap: 25px;

          align-items: stretch;
        }


        /* =========================
           CARDS
        ========================= */

        .github-card,
        .process-card {
          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 16px;

          padding: 32px;

          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.05);
        }


        /* =========================
           MAIN ICON
        ========================= */

        .github-main-icon {
          width: 55px;
          height: 55px;

          display: flex;

          align-items: center;
          justify-content: center;

          background: #111827;

          color: #ffffff;

          border-radius: 12px;

          font-size: 14px;

          font-weight: 700;

          margin-bottom: 20px;
        }


        /* =========================
           CARD TITLE
        ========================= */

        .github-card h3 {
          margin: 0;

          font-size: 21px;

          font-weight: 700;
        }

        .github-card-description {
          margin: 10px 0 25px;

          color: #6b7280;

          font-size: 14px;

          line-height: 1.6;
        }


        /* =========================
           INPUT
        ========================= */

        .github-input-wrapper {
          width: 100%;

          height: 50px;

          display: flex;

          align-items: center;

          border: 1px solid #d1d5db;

          border-radius: 9px;

          background: #ffffff;

          transition: border 0.2s ease;
        }

        .github-input-wrapper:focus-within {
          border-color: #2563eb;

          box-shadow: 0 0 0 3px #dbeafe;
        }

        .input-icon {
          padding-left: 14px;

          color: #6b7280;

          font-size: 18px;
        }

        .github-input-wrapper input {
          flex: 1;

          height: 100%;

          border: none;

          outline: none;

          padding: 0 12px;

          font-size: 13px;

          color: #111827;

          background: transparent;
        }

        .github-input-wrapper input::placeholder {
          color: #9ca3af;
        }


        /* =========================
           CLEAR BUTTON
        ========================= */

        .clear-button {
          width: 30px;
          height: 30px;

          margin-right: 8px;

          border: none;

          border-radius: 6px;

          background: #f3f4f6;

          color: #6b7280;

          font-size: 20px;

          cursor: pointer;
        }

        .clear-button:hover {
          background: #e5e7eb;

          color: #111827;
        }


        /* =========================
           ANALYZE BUTTON
        ========================= */

        .analyze-github-button {
          width: 100%;

          height: 48px;

          margin-top: 16px;

          border: none;

          border-radius: 8px;

          background: #2563eb;

          color: #ffffff;

          font-size: 14px;

          font-weight: 600;

          cursor: pointer;

          transition: all 0.2s ease;
        }

        .analyze-github-button:hover:not(:disabled) {
          background: #1d4ed8;

          transform: translateY(-1px);
        }

        .analyze-github-button:disabled {
          background: #9ca3af;

          cursor: not-allowed;
        }


        /* =========================
           PROGRESS
        ========================= */

        .progress-area {
          margin-top: 18px;
        }

        .progress-top {
          display: flex;

          justify-content: space-between;

          color: #6b7280;

          font-size: 12px;

          margin-bottom: 8px;
        }

        .progress-bar {
          width: 100%;

          height: 7px;

          background: #e5e7eb;

          border-radius: 10px;

          overflow: hidden;
        }

        .progress-fill {
          height: 100%;

          background: #2563eb;

          border-radius: 10px;

          transition: width 0.2s ease;
        }


        /* =========================
           SUCCESS
        ========================= */

        .success-message {
          display: flex;

          align-items: flex-start;

          gap: 10px;

          margin-top: 18px;

          padding: 13px;

          border-radius: 8px;

          background: #f0fdf4;

          border: 1px solid #bbf7d0;

          color: #166534;
        }

        .success-icon {
          width: 20px;
          height: 20px;

          display: flex;

          align-items: center;
          justify-content: center;

          background: #16a34a;

          color: white;

          border-radius: 50%;

          font-size: 12px;

          font-weight: bold;
        }

        .success-message strong {
          font-size: 13px;
        }

        .success-message p {
          margin: 3px 0 0;

          font-size: 12px;

          color: #15803d;
        }


        /* =========================
           ERROR
        ========================= */

        .error-message {
          display: flex;

          align-items: center;

          gap: 8px;

          margin-top: 18px;

          padding: 12px;

          border-radius: 8px;

          background: #fef2f2;

          border: 1px solid #fecaca;

          color: #b91c1c;

          font-size: 13px;
        }

        .error-message p {
          margin: 0;
        }


        /* =========================
           REPOSITORY INFO
        ========================= */

        .repository-info {
          margin-top: 25px;

          padding-top: 20px;

          border-top: 1px solid #e5e7eb;

          display: flex;

          flex-direction: column;

          gap: 9px;
        }

        .repository-info div {
          display: flex;

          align-items: center;

          gap: 8px;

          color: #6b7280;

          font-size: 12px;
        }

        .check {
          color: #16a34a;

          font-weight: bold;
        }


        /* =========================
           PROCESS CARD
        ========================= */

        .process-card h3 {
          margin: 0 0 25px;

          font-size: 18px;

          font-weight: 700;
        }

        .process-list {
          display: flex;

          flex-direction: column;

          gap: 22px;
        }

        .process-item {
          display: flex;

          align-items: flex-start;

          gap: 14px;
        }

        .process-number {
          flex-shrink: 0;

          width: 38px;
          height: 38px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 8px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 11px;

          font-weight: 700;
        }

        .process-item h4 {
          margin: 0;

          font-size: 14px;

          font-weight: 650;

          color: #111827;
        }

        .process-item p {
          margin: 5px 0 0;

          color: #6b7280;

          font-size: 12px;

          line-height: 1.6;
        }


        /* =========================
           SECURITY NOTE
        ========================= */

        .security-note {
          max-width: 1000px;

          margin: 30px auto 0;

          display: flex;

          align-items: center;

          justify-content: center;

          gap: 8px;

          color: #9ca3af;

          font-size: 12px;

          text-align: center;
        }

        .security-note p {
          margin: 0;
        }


        /* =========================
           TABLET
        ========================= */

        @media (max-width: 850px) {

          .github-container {
            grid-template-columns: 1fr;
          }

          .github-header h2 {
            font-size: 34px;
          }

        }


        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 550px) {

          .github-section {
            padding: 60px 15px;
          }

          .github-header h2 {
            font-size: 29px;
          }

          .github-header p {
            font-size: 14px;
          }

          .github-card,
          .process-card {
            padding: 22px;
          }

          .security-note {
            align-items: flex-start;

            text-align: left;
          }

        }

      `}</style>
    </section>
  );
}

export default GitHubInput;