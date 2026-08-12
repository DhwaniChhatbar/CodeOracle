import React from "react";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />

      <section
        id="home"
        style={{
          minHeight: "100vh",
          padding: "100px 20px",
          textAlign: "center",
        }}
      >
        <h1>Welcome to CodeOracle</h1>

        <p>
          AI-Powered Legacy Codebase Explainer & Modernizer
        </p>

        <div
          id="upload"
          style={{
            marginTop: "100px",
          }}
        >
          <h2>Upload Your Legacy Code</h2>
        </div>
      </section>
    </div>
  );
}

export default App;