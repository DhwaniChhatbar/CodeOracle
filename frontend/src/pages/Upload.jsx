import React, { useState } from "react";

function Upload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [message, setMessage] = useState("");

  // ---------------------------------------------------------
  // File validation
  // ---------------------------------------------------------

  const validateFile = (file) => {
    if (!file) return false;

    const allowedExtensions = [
      ".zip",
      ".py",
      ".java",
      ".js",
      ".jsx",
      ".cpp",
      ".cc",
      ".c",
    ];

    const fileName = file.name.toLowerCase();

    const isAllowed = allowedExtensions.some((extension) =>
      fileName.endsWith(extension)
    );

    if (!isAllowed) {
      setMessage(
        "Please upload a ZIP file or a supported source-code file."
      );

      return false;
    }

    // 100 MB maximum
    const maxSize = 100 * 1024 * 1024;

    if (file.size > maxSize) {
      setMessage("File size must be less than 100 MB.");

      return false;
    }

    return true;
  };

  // ---------------------------------------------------------
  // File selection
  // ---------------------------------------------------------

  const handleFileSelect = (file) => {
    if (!validateFile(file)) {
      return;
    }

    setSelectedFile(file);
    setMessage("");
    setUploadProgress(0);
  };

  // ---------------------------------------------------------
  // Input change
  // ---------------------------------------------------------

  const handleInputChange = (event) => {
    const file = event.target.files[0];

    handleFileSelect(file);
  };

  // ---------------------------------------------------------
  // Drag events
  // ---------------------------------------------------------

  const handleDragOver = (event) => {
    event.preventDefault();

    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();

    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();

    setIsDragging(false);

    const file = event.dataTransfer.files[0];

    handleFileSelect(file);
  };

  // ---------------------------------------------------------
  // Upload
  // ---------------------------------------------------------

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("Please select a file first.");
      return;
    }

    setUploading(true);
    setMessage("");
    setUploadProgress(0);

    /*
      DEMO UPLOAD

      Later replace this with your real backend API:

      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch(
        "http://localhost:5000/api/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();
    */

    let progress = 0;

    const interval = setInterval(() => {
      progress += 10;

      setUploadProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);

        setUploading(false);

        setMessage(
          "Upload complete! Your codebase is ready for analysis."
        );
      }
    }, 150);
  };

  // ---------------------------------------------------------
  // Remove selected file
  // ---------------------------------------------------------

  const removeFile = () => {
    setSelectedFile(null);
    setMessage("");
    setUploadProgress(0);
  };

  // ---------------------------------------------------------
  // Format file size
  // ---------------------------------------------------------

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 KB";

    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <section
      className="upload-page"
      id="upload"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="upload-header">

        <div className="upload-badge">
          CODEORACLE INPUT
        </div>

        <h1>
          Upload your
          <span> codebase.</span>
        </h1>

        <p>
          Upload a ZIP project or a supported source-code file.
          CodeOracle will analyze the structure, dependencies,
          functions and modules.
        </p>

      </div>


      {/* =====================================================
          MAIN UPLOAD CARD
      ====================================================== */}

      <div className="upload-container">

        <div
          className={
            isDragging
              ? "drop-zone dragging"
              : "drop-zone"
          }
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >

          {!selectedFile ? (

            <>
              <div className="upload-icon">
                ↑
              </div>

              <h2>
                Drop your project here
              </h2>

              <p>
                or choose a file from your computer
              </p>

              <label className="browse-button">
                Browse Files

                <input
                  type="file"
                  accept=".zip,.py,.java,.js,.jsx,.cpp,.cc,.c"
                  onChange={handleInputChange}
                  hidden
                />

              </label>

              <div className="upload-formats">

                <span>
                  ZIP
                </span>

                <span>
                  Python
                </span>

                <span>
                  Java
                </span>

                <span>
                  JavaScript
                </span>

                <span>
                  C++
                </span>

              </div>

              <small>
                Maximum file size: 100 MB
              </small>
            </>

          ) : (

            <div className="selected-file">

              {/* File icon */}

              <div className="selected-file-icon">
                {selectedFile.name
                  .toLowerCase()
                  .endsWith(".zip")
                  ? "ZIP"
                  : "CODE"}
              </div>


              {/* File details */}

              <div className="selected-file-details">

                <strong>
                  {selectedFile.name}
                </strong>

                <span>
                  {formatFileSize(
                    selectedFile.size
                  )}
                </span>

              </div>


              {/* Remove */}

              <button
                className="remove-button"
                onClick={removeFile}
                disabled={uploading}
              >
                ×
              </button>

            </div>

          )}

        </div>


        {/* ===================================================
            UPLOAD PROGRESS
        ==================================================== */}

        {uploading && (

          <div className="progress-section">

            <div className="progress-header">

              <span>
                Uploading codebase...
              </span>

              <strong>
                {uploadProgress}%
              </strong>

            </div>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width: `${uploadProgress}%`,
                }}
              ></div>

            </div>

          </div>

        )}


        {/* ===================================================
            MESSAGE
        ==================================================== */}

        {message && (

          <div
            className={
              message.includes("complete")
                ? "message success"
                : "message error"
            }
          >
            <span>
              {message.includes("complete")
                ? "✓"
                : "!"}
            </span>

            {message}

          </div>

        )}


        {/* ===================================================
            UPLOAD BUTTON
        ==================================================== */}

        {selectedFile && !uploading && (

          <button
            className="analyze-button"
            onClick={handleUpload}
          >
            <span>
              Analyze Codebase
            </span>

            <span className="arrow">
              →
            </span>

          </button>

        )}

      </div>


      {/* =====================================================
          HOW UPLOAD WORKS
      ====================================================== */}

      <div className="upload-info">

        <div className="info-card">

          <div className="info-number">
            01
          </div>

          <div className="info-icon">
            ↑
          </div>

          <h3>
            Upload
          </h3>

          <p>
            Upload your legacy project as a ZIP file
            or select an individual source-code file.
          </p>

        </div>


        <div className="info-card">

          <div className="info-number">
            02
          </div>

          <div className="info-icon">
            AI
          </div>

          <h3>
            Analyze
          </h3>

          <p>
            CodeOracle parses your code and identifies
            modules, functions and dependencies.
          </p>

        </div>


        <div className="info-card">

          <div className="info-number">
            03
          </div>

          <div className="info-icon">
            ✓
          </div>

          <h3>
            Modernize
          </h3>

          <p>
            Get explanations, generated tests,
            refactored code and safety warnings.
          </p>

        </div>

      </div>


      {/* =====================================================
          SECURITY NOTE
      ====================================================== */}

      <div className="security-note">

        <div className="security-icon">
          ✓
        </div>

        <div>

          <strong>
            Your code stays protected
          </strong>

          <p>
            Uploaded files are processed only for
            code analysis in the CodeOracle pipeline.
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


        /* =================================================
           PAGE
        ================================================= */

        .upload-page {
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

        .upload-header {
          max-width: 700px;

          margin: 0 auto 45px;

          text-align: center;
        }

        .upload-badge {
          display: inline-block;

          margin-bottom: 15px;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;

          letter-spacing: 1px;
        }

        .upload-header h1 {
          margin: 0;

          font-size:
            clamp(35px, 5vw, 55px);

          line-height: 1.1;

          letter-spacing: -2px;
        }

        .upload-header h1 span {
          color: #2563eb;
        }

        .upload-header p {
          max-width: 600px;

          margin: 17px auto 0;

          color: #64748b;

          font-size: 13px;

          line-height: 1.8;
        }


        /* =================================================
           UPLOAD CONTAINER
        ================================================= */

        .upload-container {
          max-width: 850px;

          margin: 0 auto;

          padding: 20px;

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
           DROP ZONE
        ================================================= */

        .drop-zone {
          min-height: 350px;

          padding: 45px 20px;

          display: flex;

          align-items: center;

          justify-content: center;

          flex-direction: column;

          text-align: center;

          border:
            2px dashed
            #cbd5e1;

          border-radius: 9px;

          background: #f8fafc;

          transition:
            border-color 0.2s,
            background 0.2s;
        }

        .drop-zone.dragging {
          border-color: #2563eb;

          background: #eff6ff;
        }

        .upload-icon {
          width: 60px;
          height: 60px;

          display: flex;

          align-items: center;
          justify-content: center;

          margin-bottom: 18px;

          border-radius: 12px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 28px;

          font-weight: 300;
        }

        .drop-zone h2 {
          margin: 0;

          color: #374151;

          font-size: 18px;
        }

        .drop-zone > p {
          margin: 8px 0 20px;

          color: #94a3b8;

          font-size: 10px;
        }


        /* =================================================
           BROWSE BUTTON
        ================================================= */

        .browse-button {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          padding: 11px 18px;

          border-radius: 6px;

          background: #2563eb;

          color: #ffffff;

          font-size: 9px;

          font-weight: 700;

          cursor: pointer;

          transition:
            background 0.2s;
        }

        .browse-button:hover {
          background: #1d4ed8;
        }


        /* =================================================
           FORMATS
        ================================================= */

        .upload-formats {
          display: flex;

          flex-wrap: wrap;

          justify-content: center;

          gap: 5px;

          margin-top: 20px;
        }

        .upload-formats span {
          padding: 5px 8px;

          border:
            1px solid
            #e2e8f0;

          border-radius: 4px;

          background: #ffffff;

          color: #64748b;

          font-family: monospace;

          font-size: 7px;
        }

        .drop-zone small {
          margin-top: 12px;

          color: #94a3b8;

          font-size: 7px;
        }


        /* =================================================
           SELECTED FILE
        ================================================= */

        .selected-file {
          width: 100%;

          max-width: 600px;

          padding: 15px;

          display: flex;

          align-items: center;

          gap: 12px;

          border:
            1px solid
            #bfdbfe;

          border-radius: 8px;

          background: #ffffff;
        }

        .selected-file-icon {
          width: 48px;
          height: 48px;

          display: flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          border-radius: 8px;

          background: #eff6ff;

          color: #2563eb;

          font-family: monospace;

          font-size: 8px;

          font-weight: 700;
        }

        .selected-file-details {
          flex: 1;

          min-width: 0;

          text-align: left;
        }

        .selected-file-details strong {
          display: block;

          overflow: hidden;

          color: #374151;

          font-family: monospace;

          font-size: 10px;

          text-overflow: ellipsis;

          white-space: nowrap;
        }

        .selected-file-details span {
          display: block;

          margin-top: 4px;

          color: #94a3b8;

          font-size: 8px;
        }

        .remove-button {
          width: 28px;
          height: 28px;

          border: 1px solid #e5e7eb;

          border-radius: 5px;

          background: #ffffff;

          color: #64748b;

          font-size: 17px;

          cursor: pointer;
        }

        .remove-button:hover {
          border-color: #fecaca;

          color: #dc2626;

          background: #fef2f2;
        }


        /* =================================================
           PROGRESS
        ================================================= */

        .progress-section {
          margin-top: 18px;

          padding: 15px;

          border:
            1px solid
            #e5e7eb;

          border-radius: 7px;

          background: #f8fafc;
        }

        .progress-header {
          display: flex;

          justify-content: space-between;

          margin-bottom: 8px;

          color: #64748b;

          font-size: 8px;
        }

        .progress-header strong {
          color: #2563eb;
        }

        .progress-bar {
          width: 100%;

          height: 5px;

          overflow: hidden;

          border-radius: 5px;

          background: #e2e8f0;
        }

        .progress-fill {
          height: 100%;

          border-radius: 5px;

          background: #2563eb;

          transition:
            width 0.15s linear;
        }


        /* =================================================
           MESSAGE
        ================================================= */

        .message {
          margin-top: 12px;

          padding: 10px 12px;

          display: flex;

          align-items: center;

          gap: 7px;

          border-radius: 6px;

          font-size: 8px;
        }

        .message.success {
          border: 1px solid #bbf7d0;

          background: #f0fdf4;

          color: #15803d;
        }

        .message.error {
          border: 1px solid #fecaca;

          background: #fef2f2;

          color: #dc2626;
        }

        .message span {
          font-weight: 700;
        }


        /* =================================================
           ANALYZE BUTTON
        ================================================= */

        .analyze-button {
          width: 100%;

          margin-top: 15px;

          padding: 13px;

          display: flex;

          align-items: center;

          justify-content: center;

          gap: 10px;

          border: none;

          border-radius: 7px;

          background: #2563eb;

          color: #ffffff;

          font-size: 10px;

          font-weight: 700;

          cursor: pointer;

          transition:
            background 0.2s,
            transform 0.2s;
        }

        .analyze-button:hover {
          background: #1d4ed8;

          transform: translateY(-1px);
        }

        .analyze-button .arrow {
          font-size: 14px;
        }


        /* =================================================
           INFO CARDS
        ================================================= */

        .upload-info {
          max-width: 850px;

          margin: 20px auto 0;

          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 10px;
        }

        .info-card {
          position: relative;

          padding: 20px;

          border:
            1px solid
            #e5e7eb;

          border-radius: 8px;

          background: #ffffff;
        }

        .info-number {
          position: absolute;

          top: 15px;

          right: 15px;

          color: #cbd5e1;

          font-family: monospace;

          font-size: 8px;
        }

        .info-icon {
          width: 34px;
          height: 34px;

          display: flex;

          align-items: center;
          justify-content: center;

          margin-bottom: 15px;

          border-radius: 7px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 8px;

          font-weight: 700;
        }

        .info-card h3 {
          margin: 0 0 6px;

          color: #374151;

          font-size: 12px;
        }

        .info-card p {
          margin: 0;

          color: #64748b;

          font-size: 8px;

          line-height: 1.7;
        }


        /* =================================================
           SECURITY
        ================================================= */

        .security-note {
          max-width: 850px;

          margin: 15px auto 0;

          padding: 13px;

          display: flex;

          align-items: center;

          gap: 10px;

          border:
            1px solid
            #e5e7eb;

          border-radius: 7px;

          background: #ffffff;
        }

        .security-icon {
          width: 30px;
          height: 30px;

          display: flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          border-radius: 6px;

          background: #f0fdf4;

          color: #16a34a;

          font-size: 10px;

          font-weight: 700;
        }

        .security-note strong {
          display: block;

          color: #374151;

          font-size: 8px;
        }

        .security-note p {
          margin: 3px 0 0;

          color: #94a3b8;

          font-size: 7px;
        }


        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 700px) {

          .upload-page {
            padding:
              70px
              15px;
          }

          .upload-header h1 {
            font-size: 38px;
          }

          .upload-header p {
            font-size: 12px;
          }

          .drop-zone {
            min-height: 320px;

            padding: 30px 15px;
          }

          .upload-info {
            grid-template-columns: 1fr;
          }

          .selected-file {
            padding: 10px;
          }

        }

      `}</style>
    </section>
  );
}

export default Upload;