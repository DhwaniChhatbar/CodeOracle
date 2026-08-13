import React, { useRef, useState } from "react";
import {
  uploadCodebase,
  analyzeCodebase,
} from "../services/api";

function UploadBox({ onUpload }) {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState("");
  const [githubUrl, setGithubUrl] = useState("");

  // Maximum file size: 100 MB
  const MAX_FILE_SIZE = 100 * 1024 * 1024;

  // Handle selected file
  const handleFile = (file) => {
    setError("");

    if (!file) {
      return;
    }

    // Check ZIP file
    const isZip =
      file.type === "application/zip" ||
      file.type === "application/x-zip-compressed" ||
      file.name.toLowerCase().endsWith(".zip");

    if (!isZip) {
      setError("Please upload a ZIP file containing your codebase.");
      return;
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      setError("File size must be less than 100 MB.");
      return;
    }

    setSelectedFile(file);
    setGithubUrl("");
  };

  // File input
  const handleFileInput = (event) => {
    const file = event.target.files[0];
    handleFile(file);
  };

  // Open file selector
  const openFileSelector = () => {
    fileInputRef.current?.click();
  };

  // Drag enter
  const handleDragEnter = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setIsDragging(true);
  };

  // Drag leave
  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setIsDragging(false);
  };

  // Drag over
  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setIsDragging(true);
  };

  // Drop
  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setIsDragging(false);

    const file = event.dataTransfer.files[0];

    handleFile(file);
  };

  // Remove selected file
  const removeFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) {
      return "0 Bytes";
    }

    const sizes = ["Bytes", "KB", "MB", "GB"];

    const i = Math.floor(Math.log(bytes) / Math.log(1024));

    return (
      parseFloat((bytes / Math.pow(1024, i)).toFixed(2)) +
      " " +
      sizes[i]
    );
  };

  // Upload file and start analysis
  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select a ZIP file first.");
      return;
    }

    setError("");
    setIsUploading(true);
    setUploadProgress(20);

    try {
      // Upload ZIP
      const uploadResponse = await uploadCodebase(selectedFile);

      setUploadProgress(50);

      if (!uploadResponse.projectId) {
        throw new Error("Project ID was not returned by the backend.");
      }

      // Start analysis using returned project ID
      await analyzeCodebase(uploadResponse.projectId);

      setUploadProgress(100);

      setIsUploading(false);

      // Send project information to App
      if (onUpload) {
        onUpload({
          name: selectedFile.name,
          projectId: uploadResponse.projectId,
          status: "analyzed",
        });
      }

    } catch (error) {
      console.error("Upload/analysis failed:", error);

      setIsUploading(false);
      setUploadProgress(0);
      setError(error.message || "Failed to upload and analyze the codebase.");
    }
  };

  // Analyze GitHub repository
  const handleGithubAnalyze = () => {
    setError("");

    if (!githubUrl.trim()) {
      setError("Please enter a GitHub repository URL.");
      return;
    }

    if (!githubUrl.includes("github.com")) {
      setError("Please enter a valid GitHub repository URL.");
      return;
    }

    alert(
      `GitHub repository selected:\n${githubUrl}\n\nGitHub analysis will be connected to the backend later.`
    );
  };

  return (
    <section className="upload-section" id="upload">

      {/* Heading */}
      <div className="upload-header">

        <div className="upload-badge">
          AI CODE ANALYZER
        </div>

        <h2>
          Analyze Your
          <span> Legacy Codebase</span>
        </h2>

        <p>
          Upload your legacy project or connect a GitHub repository.
          CodeOracle will explain, analyze, test, and modernize your code.
        </p>

      </div>


      {/* Upload Container */}
      <div className="upload-container">

        {/* ZIP Upload */}
        <div className="upload-card">

          <div className="card-title">

            <div className="card-icon">
              ↑
            </div>

            <div>
              <h3>Upload ZIP</h3>

              <p>
                Upload your legacy codebase as a ZIP file
              </p>
            </div>

          </div>


          {/* Drop Zone */}
          <div
            className={`drop-zone ${
              isDragging ? "dragging" : ""
            } ${
              selectedFile ? "file-selected" : ""
            }`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >

            {!selectedFile ? (

              <>
                <div className="upload-icon">
                  ↑
                </div>

                <h4>
                  Drag & Drop your ZIP file here
                </h4>

                <p>
                  or
                </p>

                <button
                  className="browse-button"
                  onClick={openFileSelector}
                >
                  Browse Files
                </button>

                <span className="file-info">
                  Maximum size: 100 MB
                </span>
              </>

            ) : (

              <div className="selected-file">

                <div className="file-icon">
                  ZIP
                </div>

                <div className="file-details">

                  <h4>
                    {selectedFile.name}
                  </h4>

                  <p>
                    {formatFileSize(selectedFile.size)}
                  </p>

                </div>

                <button
                  className="remove-button"
                  onClick={removeFile}
                  title="Remove file"
                >
                  ×
                </button>

              </div>

            )}

          </div>


          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".zip,application/zip"
            onChange={handleFileInput}
            style={{ display: "none" }}
          />


          {/* Upload Button */}
          <button
            className="analyze-button"
            onClick={handleUpload}
            disabled={!selectedFile || isUploading}
          >

            {isUploading ? (
              <>
                Analyzing... {uploadProgress}%
              </>
            ) : (
              <>
                Analyze Codebase →
              </>
            )}

          </button>


          {/* Progress */}
          {isUploading && (
            <div className="progress-container">

              <div className="progress-bar">

                <div
                  className="progress-fill"
                  style={{
                    width: `${uploadProgress}%`,
                  }}
                />

              </div>

              <span>
                Processing your codebase...
              </span>

            </div>
          )}

        </div>


        {/* OR */}
        <div className="or-divider">
          <span>OR</span>
        </div>


        {/* GitHub Card */}
        <div className="github-card">

          <div className="card-title">

            <div className="github-icon">
              GH
            </div>

            <div>
              <h3>Connect GitHub</h3>

              <p>
                Analyze a repository directly from GitHub
              </p>
            </div>

          </div>


          {/* GitHub Input */}
          <div className="github-input-container">

            <input
              type="text"
              placeholder="https://github.com/username/repository"
              value={githubUrl}
              onChange={(event) =>
                setGithubUrl(event.target.value)
              }
            />

            <button
              onClick={handleGithubAnalyze}
              disabled={!githubUrl.trim()}
            >
              Analyze
            </button>

          </div>


          <div className="github-note">
            <span>✓</span>
            Public GitHub repositories are supported
          </div>

        </div>


        {/* Error */}
        {error && (
          <div className="error-message">
            <span>⚠</span>
            {error}
          </div>
        )}

      </div>


      {/* Supported Languages */}
      <div className="supported-section">

        <p>Currently supported languages</p>

        <div className="language-list">

          <div className="language">
            <span className="language-dot python"></span>
            Python
          </div>

          <div className="language">
            <span className="language-dot java"></span>
            Java
          </div>

          <div className="language">
            <span className="language-dot javascript"></span>
            JavaScript
          </div>

        </div>

      </div>


      {/* CSS */}
      <style>{`

        * {
          box-sizing: border-box;
        }

        /* ==========================
           SECTION
        ========================== */

        .upload-section {
          width: 100%;
          padding: 90px 20px;

          background: #f8fafc;

          color: #111827;
        }


        /* ==========================
           HEADER
        ========================== */

        .upload-header {
          max-width: 750px;
          margin: 0 auto 50px;

          text-align: center;
        }

        .upload-badge {
          display: inline-block;

          padding: 7px 13px;

          border-radius: 20px;

          background: #eff6ff;
          color: #2563eb;

          font-size: 11px;
          font-weight: 700;

          letter-spacing: 1px;

          margin-bottom: 15px;
        }

        .upload-header h2 {
          margin: 0;

          font-size: 42px;
          line-height: 1.2;

          font-weight: 700;

          letter-spacing: -1px;
        }

        .upload-header h2 span {
          color: #2563eb;
        }

        .upload-header p {
          margin-top: 18px;

          color: #6b7280;

          font-size: 16px;

          line-height: 1.7;
        }


        /* ==========================
           MAIN CONTAINER
        ========================== */

        .upload-container {
          max-width: 900px;

          margin: 0 auto;

          display: flex;

          flex-direction: column;

          align-items: stretch;
        }


        /* ==========================
           CARDS
        ========================== */

        .upload-card,
        .github-card {
          background: #ffffff;

          border: 1px solid #e5e7eb;

          border-radius: 16px;

          padding: 28px;

          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.04);
        }


        /* ==========================
           CARD TITLE
        ========================== */

        .card-title {
          display: flex;

          align-items: center;

          gap: 14px;

          margin-bottom: 25px;
        }

        .card-title h3 {
          margin: 0;

          font-size: 18px;

          font-weight: 650;
        }

        .card-title p {
          margin: 5px 0 0;

          color: #6b7280;

          font-size: 13px;
        }

        .card-icon,
        .github-icon {
          width: 45px;
          height: 45px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 10px;

          background: #eff6ff;

          color: #2563eb;

          font-size: 20px;

          font-weight: 700;
        }

        .github-icon {
          background: #111827;
          color: #ffffff;

          font-size: 12px;
        }


        /* ==========================
           DROP ZONE
        ========================== */

        .drop-zone {
          width: 100%;

          min-height: 220px;

          border: 2px dashed #d1d5db;

          border-radius: 12px;

          display: flex;

          flex-direction: column;

          align-items: center;

          justify-content: center;

          padding: 30px;

          text-align: center;

          transition: all 0.2s ease;

          background: #fafafa;
        }

        .drop-zone.dragging {
          border-color: #2563eb;

          background: #eff6ff;

          transform: scale(1.01);
        }

        .drop-zone.file-selected {
          border-style: solid;

          border-color: #93c5fd;

          background: #f8fbff;
        }


        /* ==========================
           UPLOAD ICON
        ========================== */

        .upload-icon {
          width: 55px;
          height: 55px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #eff6ff;

          color: #2563eb;

          font-size: 25px;

          font-weight: bold;

          margin-bottom: 15px;
        }

        .drop-zone h4 {
          margin: 0;

          font-size: 16px;

          font-weight: 600;

          color: #374151;
        }

        .drop-zone > p {
          margin: 8px 0;

          color: #9ca3af;

          font-size: 13px;
        }


        /* ==========================
           BROWSE BUTTON
        ========================== */

        .browse-button {
          border: 1px solid #2563eb;

          background: #ffffff;

          color: #2563eb;

          border-radius: 7px;

          padding: 9px 18px;

          font-size: 13px;

          font-weight: 600;

          cursor: pointer;

          transition: all 0.2s ease;
        }

        .browse-button:hover {
          background: #2563eb;

          color: #ffffff;
        }

        .file-info {
          margin-top: 12px;

          color: #9ca3af;

          font-size: 11px;
        }


        /* ==========================
           SELECTED FILE
        ========================== */

        .selected-file {
          width: 100%;

          display: flex;

          align-items: center;

          gap: 15px;

          padding: 15px;

          border-radius: 10px;

          background: #ffffff;

          border: 1px solid #e5e7eb;

          text-align: left;
        }

        .file-icon {
          width: 48px;
          height: 48px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 8px;

          background: #2563eb;

          color: #ffffff;

          font-size: 11px;

          font-weight: 700;
        }

        .file-details {
          flex: 1;
        }

        .file-details h4 {
          margin: 0;

          font-size: 14px;

          color: #111827;

          word-break: break-all;
        }

        .file-details p {
          margin: 4px 0 0;

          color: #6b7280;

          font-size: 12px;
        }

        .remove-button {
          width: 30px;
          height: 30px;

          border: none;

          background: #fee2e2;

          color: #dc2626;

          border-radius: 6px;

          font-size: 20px;

          line-height: 1;

          cursor: pointer;
        }

        .remove-button:hover {
          background: #fecaca;
        }


        /* ==========================
           ANALYZE BUTTON
        ========================== */

        .analyze-button {
          width: 100%;

          margin-top: 20px;

          padding: 13px 20px;

          border: none;

          border-radius: 8px;

          background: #2563eb;

          color: #ffffff;

          font-size: 14px;

          font-weight: 600;

          cursor: pointer;

          transition: all 0.2s ease;
        }

        .analyze-button:hover:not(:disabled) {
          background: #1d4ed8;

          transform: translateY(-1px);
        }

        .analyze-button:disabled {
          background: #d1d5db;

          cursor: not-allowed;
        }


        /* ==========================
           PROGRESS
        ========================== */

        .progress-container {
          margin-top: 18px;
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

        .progress-container span {
          display: block;

          margin-top: 8px;

          color: #6b7280;

          font-size: 12px;

          text-align: center;
        }


        /* ==========================
           OR DIVIDER
        ========================== */

        .or-divider {
          display: flex;

          align-items: center;

          gap: 15px;

          margin: 25px 0;

          color: #9ca3af;

          font-size: 12px;

          font-weight: 600;
        }

        .or-divider::before,
        .or-divider::after {
          content: "";

          height: 1px;

          flex: 1;

          background: #e5e7eb;
        }


        /* ==========================
           GITHUB INPUT
        ========================== */

        .github-input-container {
          display: flex;

          gap: 10px;
        }

        .github-input-container input {
          flex: 1;

          height: 44px;

          border: 1px solid #d1d5db;

          border-radius: 8px;

          padding: 0 14px;

          outline: none;

          color: #111827;

          font-size: 13px;
        }

        .github-input-container input:focus {
          border-color: #2563eb;

          box-shadow: 0 0 0 3px #dbeafe;
        }

        .github-input-container button {
          height: 44px;

          padding: 0 20px;

          border: none;

          border-radius: 8px;

          background: #111827;

          color: #ffffff;

          font-size: 13px;

          font-weight: 600;

          cursor: pointer;
        }

        .github-input-container button:hover:not(:disabled) {
          background: #000000;
        }

        .github-input-container button:disabled {
          opacity: 0.5;

          cursor: not-allowed;
        }

        .github-note {
          margin-top: 12px;

          color: #6b7280;

          font-size: 12px;
        }

        .github-note span {
          color: #16a34a;

          margin-right: 6px;

          font-weight: bold;
        }


        /* ==========================
           ERROR
        ========================== */

        .error-message {
          margin-top: 20px;

          padding: 12px 15px;

          border-radius: 8px;

          background: #fef2f2;

          border: 1px solid #fecaca;

          color: #b91c1c;

          font-size: 13px;

          display: flex;

          align-items: center;

          gap: 8px;
        }


        /* ==========================
           SUPPORTED LANGUAGES
        ========================== */

        .supported-section {
          max-width: 900px;

          margin: 35px auto 0;

          text-align: center;
        }

        .supported-section > p {
          color: #9ca3af;

          font-size: 12px;

          margin-bottom: 15px;
        }

        .language-list {
          display: flex;

          justify-content: center;

          align-items: center;

          gap: 25px;
        }

        .language {
          display: flex;

          align-items: center;

          gap: 7px;

          color: #6b7280;

          font-size: 13px;

          font-weight: 500;
        }

        .language-dot {
          width: 8px;
          height: 8px;

          border-radius: 50%;
        }

        .python {
          background: #2563eb;
        }

        .java {
          background: #dc2626;
        }

        .javascript {
          background: #eab308;
        }


        /* ==========================
           TABLET
        ========================== */

        @media (max-width: 700px) {

          .upload-header h2 {
            font-size: 34px;
          }

          .upload-card,
          .github-card {
            padding: 20px;
          }

          .github-input-container {
            flex-direction: column;
          }

          .github-input-container button {
            width: 100%;
          }

        }


        /* ==========================
           MOBILE
        ========================== */

        @media (max-width: 500px) {

          .upload-section {
            padding: 60px 15px;
          }

          .upload-header h2 {
            font-size: 29px;
          }

          .upload-header p {
            font-size: 14px;
          }

          .drop-zone {
            min-height: 190px;

            padding: 20px;
          }

          .language-list {
            flex-direction: column;

            gap: 10px;
          }

        }

      `}</style>
    </section>
  );
}

export default UploadBox;