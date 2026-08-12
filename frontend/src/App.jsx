import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Upload from "./components/Upload";
import UploadBox from "./components/UploadBox";
import GitHubInput from "./components/GitHubInput";
import Processing from "./components/Processing";
import ProcessingStatus from "./components/ProcessingStatus";
import Dashboard from "./components/Dashboard";
import ProjectStats from "./components/ProjectStats";
import Explanation from "./components/Explanation";
import DependencyGraph from "./components/DependencyGraph";
import GeneratedTests from "./components/GeneratedTests";
import RefactorCode from "./components/RefactorCode";
import BreakingChanges from "./components/BreakingChanges";
import CodeViewer from "./components/CodeViewer";
import Footer from "./components/Footer";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const [project, setProject] = useState(null);

  // =========================================================
  // Navigate between pages
  // =========================================================

  const navigateTo = (page) => {
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================================
  // Handle codebase upload
  // =========================================================

  const handleUpload = (file) => {
    console.log("Uploaded file:", file);

    setProject({
      name: file?.name || "Legacy Project",
      status: "uploaded",
    });

    navigateTo("processing");
  };

  // =========================================================
  // Handle GitHub repository
  // =========================================================

  const handleGitHubSubmit = (repositoryUrl) => {
    console.log("GitHub Repository:", repositoryUrl);

    setProject({
      name: repositoryUrl || "GitHub Project",
      status: "uploaded",
      source: "github",
    });

    navigateTo("processing");
  };

  // =========================================================
  // HOME PAGE
  // =========================================================

  const renderHome = () => {
    return (
      <>
        <Home />

        <section id="upload-section">
          <UploadBox
            onUpload={handleUpload}
          />

          <GitHubInput
            onSubmit={handleGitHubSubmit}
          />
        </section>
      </>
    );
  };

  // =========================================================
  // UPLOAD PAGE
  // =========================================================

  const renderUpload = () => {
    return (
      <Upload
        onUpload={handleUpload}
      />
    );
  };

  // =========================================================
  // PROCESSING PAGE
  // =========================================================

  const renderProcessing = () => {
    return (
      <>
        <Processing />

        <ProcessingStatus />
      </>
    );
  };

  // =========================================================
  // DASHBOARD
  // =========================================================

  const renderDashboard = () => {
    return (
      <>
        <Dashboard />

        <ProjectStats />

        <section id="results">

          <Explanation />

          <DependencyGraph />

          <GeneratedTests />

          <RefactorCode />

          <BreakingChanges />

          <CodeViewer />

        </section>
      </>
    );
  };

  // =========================================================
  // MAIN CONTENT
  // =========================================================

  const renderPage = () => {

    switch (currentPage) {

      case "home":
        return renderHome();

      case "upload":
        return renderUpload();

      case "processing":
        return renderProcessing();

      case "dashboard":
        return renderDashboard();

      default:
        return renderHome();
    }
  };

  // =========================================================
  // APP
  // =========================================================

  return (
    <div className="app">

      {/* ===================================================
          NAVBAR
      ==================================================== */}

      <Navbar
        onNavigate={navigateTo}
      />


      {/* ===================================================
          MAIN CONTENT
      ==================================================== */}

      <main>
        {renderPage()}
      </main>


      {/* ===================================================
          FOOTER
      ==================================================== */}

      <Footer />


      {/* ===================================================
          GLOBAL CSS
      ==================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;

          padding: 0;

          font-family:
            Inter,
            Arial,
            sans-serif;

          background: #f8fafc;

          color: #111827;
        }

        button,
        input,
        textarea,
        select {
          font-family: inherit;
        }

        button {
          cursor: pointer;
        }

        a {
          text-decoration: none;

          color: inherit;
        }

        #root {
          min-height: 100vh;
        }

        .app {
          min-height: 100vh;

          display: flex;

          flex-direction: column;
        }

        main {
          flex: 1;
        }

        #upload-section {
          scroll-margin-top: 80px;
        }

        #results {
          scroll-margin-top: 80px;
        }

      `}</style>

    </div>
  );
}

export default App;