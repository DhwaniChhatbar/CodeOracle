import React from "react";

function Home({ onNavigate }) {

  // ============================================================
  // NAVIGATION HANDLERS
  // ============================================================

  const goToUpload = () => {
    if (typeof onNavigate === "function") {
      onNavigate("upload");
      return;
    }

    window.location.hash = "#upload";
  };


  const goToDashboard = () => {
    if (typeof onNavigate === "function") {
      onNavigate("dashboard");
      return;
    }

    window.location.hash = "#dashboard";
  };


  const goToAbout = () => {
    if (typeof onNavigate === "function") {
      onNavigate("about");
      return;
    }

    window.location.hash = "#about";
  };


  // ============================================================
  // COMMON BUTTON STYLE
  // ============================================================

  const primaryButton = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "14px 24px",
    border: "none",
    borderRadius: "9px",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.25s ease",
    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.18)",
  };


  const secondaryButton = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "14px 24px",
    border: "1px solid #dbe3ed",
    borderRadius: "9px",
    background: "#ffffff",
    color: "#374151",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.25s ease",
  };


  return (

    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#f8fafc",
        color: "#111827",
        overflow: "hidden",
      }}
    >

      {/* ========================================================
          HERO SECTION
      ========================================================= */}

      <section
        style={{
          position: "relative",
          width: "100%",
          minHeight: "720px",
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
          borderBottom: "1px solid #e5e7eb",
        }}
      >

        {/* Background decoration */}

        <div
          style={{
            position: "absolute",
            top: "-180px",
            right: "-160px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.12), rgba(37,99,235,0) 70%)",
            pointerEvents: "none",
          }}
        />


        <div
          style={{
            position: "absolute",
            bottom: "-180px",
            left: "-160px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.08), rgba(59,130,246,0) 70%)",
            pointerEvents: "none",
          }}
        />


        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "90px 25px",
          }}
        >

          {/* Hero grid */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "minmax(0, 1.1fr) minmax(360px, 0.9fr)",
              gap: "65px",
              alignItems: "center",
            }}
          >

            {/* LEFT SIDE */}

            <div>

              {/* Badge */}

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "7px 13px",
                  background: "#eff6ff",
                  border: "1px solid #dbeafe",
                  borderRadius: "30px",
                  color: "#2563eb",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "24px",
                }}
              >

                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    background: "#2563eb",
                    borderRadius: "50%",
                    display: "inline-block",
                  }}
                />

                AI-POWERED DEVELOPER TOOL

              </div>


              {/* Main heading */}

              <h1
                style={{
                  margin: "0 0 25px",
                  fontSize:
                    "clamp(42px, 6vw, 72px)",
                  lineHeight: "1.04",
                  letterSpacing: "-3px",
                  fontWeight: "800",
                  color: "#111827",
                }}
              >

                Understand.

                <br />

                <span
                  style={{
                    color: "#2563eb",
                  }}
                >
                  Modernize.
                </span>

                <br />

                Legacy Code.

              </h1>


              {/* Description */}

              <p
                style={{
                  maxWidth: "650px",
                  margin: "0 0 32px",
                  color: "#64748b",
                  fontSize: "17px",
                  lineHeight: "1.75",
                }}
              >
                CodeOracle transforms complex legacy codebases into
                understandable documentation, dependency maps,
                automated tests and safer modernized code.
              </p>


              {/* CTA buttons */}

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "32px",
                }}
              >

                <button
                  onClick={goToUpload}
                  style={primaryButton}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.background =
                      "#1d4ed8";
                    event.currentTarget.style.transform =
                      "translateY(-2px)";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.background =
                      "#2563eb";
                    event.currentTarget.style.transform =
                      "translateY(0)";
                  }}
                >
                  <span>↑</span>
                  Analyze Your Code
                </button>


                <button
                  onClick={goToDashboard}
                  style={secondaryButton}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.borderColor =
                      "#93c5fd";
                    event.currentTarget.style.color =
                      "#2563eb";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.borderColor =
                      "#dbe3ed";
                    event.currentTarget.style.color =
                      "#374151";
                  }}
                >
                  View Demo
                  <span>→</span>
                </button>

              </div>


              {/* Supported languages */}

              <div>

                <p
                  style={{
                    margin: "0 0 10px",
                    color: "#94a3b8",
                    fontSize: "11px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                  }}
                >
                  Supports
                </p>


                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >

                  {[
                    "Python",
                    "JavaScript",
                    "C++",
                  ].map((language) => (

                    <span
                      key={language}
                      style={{
                        padding: "6px 11px",
                        borderRadius: "6px",
                        background: "#ffffff",
                        border:
                          "1px solid #e5e7eb",
                        color: "#475569",
                        fontSize: "11px",
                        fontWeight: "600",
                      }}
                    >
                      {language}
                    </span>

                  ))}

                </div>

              </div>

            </div>


            {/* RIGHT SIDE - CODEORACLE VISUAL */}

            <div
              style={{
                position: "relative",
              }}
            >

              {/* Main analysis card */}

              <div
                style={{
                  background: "#0f172a",
                  borderRadius: "14px",
                  border: "1px solid #1e293b",
                  boxShadow:
                    "0 25px 60px rgba(15,23,42,0.18)",
                  overflow: "hidden",
                }}
              >

                {/* Editor header */}

                <div
                  style={{
                    height: "45px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 15px",
                    borderBottom:
                      "1px solid #1e293b",
                    background: "#111827",
                  }}
                >

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >

                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#ef4444",
                      }}
                    />

                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#f59e0b",
                      }}
                    />

                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#22c55e",
                      }}
                    />

                  </div>


                  <span
                    style={{
                      color: "#94a3b8",
                      fontSize: "10px",
                      fontFamily:
                        "JetBrains Mono, monospace",
                    }}
                  >
                    legacy_project.py
                  </span>


                  <span
                    style={{
                      color: "#60a5fa",
                      fontSize: "10px",
                    }}
                  >
                    Python
                  </span>

                </div>


                {/* Code */}

                <div
                  style={{
                    padding: "22px",
                    fontFamily:
                      "JetBrains Mono, monospace",
                    fontSize: "11px",
                    lineHeight: "1.9",
                    color: "#cbd5e1",
                    minHeight: "245px",
                  }}
                >

                  <div>
                    <span
                      style={{
                        color: "#64748b",
                        marginRight: "15px",
                      }}
                    >
                      01
                    </span>

                    <span
                      style={{
                        color: "#c084fc",
                      }}
                    >
                      def
                    </span>{" "}

                    <span
                      style={{
                        color: "#60a5fa",
                      }}
                    >
                      process_data
                    </span>
                    (data):

                  </div>


                  <div>
                    <span
                      style={{
                        color: "#64748b",
                        marginRight: "15px",
                      }}
                    >
                      02
                    </span>

                    &nbsp;&nbsp;&nbsp;&nbsp;

                    <span
                      style={{
                        color: "#c084fc",
                      }}
                    >
                      for
                    </span>{" "}

                    item{" "}

                    <span
                      style={{
                        color: "#c084fc",
                      }}
                    >
                      in
                    </span>{" "}

                    data:

                  </div>


                  <div>
                    <span
                      style={{
                        color: "#64748b",
                        marginRight: "15px",
                      }}
                    >
                      03
                    </span>

                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;

                    result.append(item)

                  </div>


                  <div>
                    <span
                      style={{
                        color: "#64748b",
                        marginRight: "15px",
                      }}
                    >
                      04
                    </span>

                    &nbsp;&nbsp;&nbsp;&nbsp;

                    <span
                      style={{
                        color: "#c084fc",
                      }}
                    >
                      return
                    </span>{" "}

                    result

                  </div>


                  <div
                    style={{
                      marginTop: "15px",
                      padding: "10px",
                      background: "#1e293b",
                      borderRadius: "6px",
                      color: "#94a3b8",
                    }}
                  >
                    ✦ AI is analyzing this function...
                  </div>

                </div>


                {/* AI results */}

                <div
                  style={{
                    padding: "15px",
                    borderTop:
                      "1px solid #1e293b",
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(3, 1fr)",
                    gap: "8px",
                    background: "#111827",
                  }}
                >

                  <div
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      background: "#172033",
                    }}
                  >

                    <div
                      style={{
                        color: "#60a5fa",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      187
                    </div>

                    <div
                      style={{
                        color: "#64748b",
                        fontSize: "9px",
                        marginTop: "3px",
                      }}
                    >
                      Functions
                    </div>

                  </div>


                  <div
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      background: "#172033",
                    }}
                  >

                    <div
                      style={{
                        color: "#4ade80",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      74%
                    </div>

                    <div
                      style={{
                        color: "#64748b",
                        fontSize: "9px",
                        marginTop: "3px",
                      }}
                    >
                      Coverage
                    </div>

                  </div>


                  <div
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      background: "#172033",
                    }}
                  >

                    <div
                      style={{
                        color: "#fbbf24",
                        fontSize: "15px",
                        fontWeight: "700",
                      }}
                    >
                      82
                    </div>

                    <div
                      style={{
                        color: "#64748b",
                        fontSize: "9px",
                        marginTop: "3px",
                      }}
                    >
                      Health
                    </div>

                  </div>

                </div>

              </div>


              {/* Floating status card */}

              <div
                style={{
                  position: "absolute",
                  right: "-25px",
                  bottom: "-30px",
                  width: "190px",
                  padding: "15px",
                  background: "#ffffff",
                  border:
                    "1px solid #e5e7eb",
                  borderRadius: "10px",
                  boxShadow:
                    "0 15px 35px rgba(15,23,42,0.12)",
                }}
              >

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "8px",
                  }}
                >

                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      background: "#22c55e",
                      borderRadius: "50%",
                    }}
                  />

                  <span
                    style={{
                      color: "#374151",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}
                  >
                    Analysis Complete
                  </span>

                </div>


                <div
                  style={{
                    color: "#64748b",
                    fontSize: "10px",
                    lineHeight: "1.5",
                  }}
                >
                  Dependency graph and tests
                  generated successfully.
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          STATISTICS
      ========================================================= */}

      <section
        style={{
          width: "100%",
          background: "#ffffff",
          borderBottom:
            "1px solid #e5e7eb",
        }}
      >

        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            padding: "30px 25px",
            display: "grid",
            gridTemplateColumns:
              "repeat(4, 1fr)",
            gap: "20px",
          }}
        >

          {[
            ["10K+", "Lines Supported"],
            ["4", "AI Capabilities"],
            ["60%+", "Target Coverage"],
            ["3", "Languages"],
          ].map(([number, label]) => (

            <div
              key={label}
              style={{
                textAlign: "center",
                padding: "10px",
              }}
            >

              <div
                style={{
                  color: "#2563eb",
                  fontSize: "25px",
                  fontWeight: "800",
                  marginBottom: "3px",
                }}
              >
                {number}
              </div>

              <div
                style={{
                  color: "#64748b",
                  fontSize: "11px",
                  fontWeight: "600",
                }}
              >
                {label}
              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ========================================================
          FEATURES SECTION
      ========================================================= */}

      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "90px 25px",
        }}
      >

        <div
          style={{
            textAlign: "center",
            marginBottom: "45px",
          }}
        >

          <div
            style={{
              color: "#2563eb",
              fontSize: "11px",
              fontWeight: "800",
              letterSpacing: "1px",
              textTransform: "uppercase",
              marginBottom: "10px",
            }}
          >
            Core Capabilities
          </div>


          <h2
            style={{
              fontSize: "34px",
              letterSpacing: "-1px",
              marginBottom: "12px",
            }}
          >
            Everything You Need to
            <br />
            Understand Legacy Software
          </h2>


          <p
            style={{
              maxWidth: "650px",
              margin: "0 auto",
              fontSize: "14px",
              color: "#64748b",
              lineHeight: "1.7",
            }}
          >
            CodeOracle brings explanation, dependency analysis,
            testing and modernization into a single workflow.
          </p>

        </div>


        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(2, 1fr)",
            gap: "16px",
          }}
        >

          {/* Feature 1 */}

          <div
            style={{
              background: "#ffffff",
              border:
                "1px solid #e5e7eb",
              borderRadius: "12px",
              padding: "28px",
              transition:
                "transform 0.25s ease, box-shadow 0.25s ease",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.transform =
                "translateY(-4px)";
              event.currentTarget.style.boxShadow =
                "0 15px 30px rgba(15,23,42,0.07)";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.transform =
                "translateY(0)";
              event.currentTarget.style.boxShadow =
                "none";
            }}
          >

            <div
              style={{
                width: "45px",
                height: "45px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "9px",
                background: "#eff6ff",
                color: "#2563eb",
                fontSize: "21px",
                marginBottom: "18px",
              }}
            >
              ✦
            </div>


            <h3
              style={{
                fontSize: "17px",
                marginBottom: "8px",
              }}
            >
              Natural Language Explanation
            </h3>


            <p
              style={{
                fontSize: "13px",
                lineHeight: "1.7",
              }}
            >
              Automatically explain what every module,
              class and function does using clear natural
              language.
            </p>

          </div>


          {/* Feature 2 */}

          <div
            style={{
              background: "#ffffff",
              border:
                "1px solid #e5e7eb",
              borderRadius: "12px",
              padding: "28px",
              transition:
                "transform 0.25s ease, box-shadow 0.25s ease",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.transform =
                "translateY(-4px)";
              event.currentTarget.style.boxShadow =
                "0 15px 30px rgba(15,23,42,0.07)";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.transform =
                "translateY(0)";
              event.currentTarget.style.boxShadow =
                "none";
            }}
          >

            <div
              style={{
                width: "45px",
                height: "45px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "9px",
                background: "#eff6ff",
                color: "#2563eb",
                fontSize: "21px",
                marginBottom: "18px",
              }}
            >
              ◇
            </div>


            <h3
              style={{
                fontSize: "17px",
                marginBottom: "8px",
              }}
            >
              Dependency Intelligence
            </h3>


            <p
              style={{
                fontSize: "13px",
                lineHeight: "1.7",
              }}
            >
              Visualize relationships between modules and
              identify high-coupling and circular dependencies.
            </p>

          </div>


          {/* Feature 3 */}

          <div
            style={{
              background: "#ffffff",
              border:
                "1px solid #e5e7eb",
              borderRadius: "12px",
              padding: "28px",
              transition:
                "transform 0.25s ease, box-shadow 0.25s ease",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.transform =
                "translateY(-4px)";
              event.currentTarget.style.boxShadow =
                "0 15px 30px rgba(15,23,42,0.07)";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.transform =
                "translateY(0)";
              event.currentTarget.style.boxShadow =
                "none";
            }}
          >

            <div
              style={{
                width: "45px",
                height: "45px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "9px",
                background: "#f0fdf4",
                color: "#16a34a",
                fontSize: "21px",
                marginBottom: "18px",
              }}
            >
              ✓
            </div>


            <h3
              style={{
                fontSize: "17px",
                marginBottom: "8px",
              }}
            >
              Automated Unit Tests
            </h3>


            <p
              style={{
                fontSize: "13px",
                lineHeight: "1.7",
              }}
            >
              Generate meaningful unit tests and track
              line coverage against your legacy code.
            </p>

          </div>


          {/* Feature 4 */}

          <div
            style={{
              background: "#ffffff",
              border:
                "1px solid #e5e7eb",
              borderRadius: "12px",
              padding: "28px",
              transition:
                "transform 0.25s ease, box-shadow 0.25s ease",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.transform =
                "translateY(-4px)";
              event.currentTarget.style.boxShadow =
                "0 15px 30px rgba(15,23,42,0.07)";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.transform =
                "translateY(0)";
              event.currentTarget.style.boxShadow =
                "none";
            }}
          >

            <div
              style={{
                width: "45px",
                height: "45px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "9px",
                background: "#fff7ed",
                color: "#ea580c",
                fontSize: "21px",
                marginBottom: "18px",
              }}
            >
              ↻
            </div>


            <h3
              style={{
                fontSize: "17px",
                marginBottom: "8px",
              }}
            >
              Safe Code Modernization
            </h3>


            <p
              style={{
                fontSize: "13px",
                lineHeight: "1.7",
              }}
            >
              Compare legacy and modernized code while
              detecting possible breaking changes.
            </p>

          </div>

        </div>

      </section>


      {/* ========================================================
          HOW IT WORKS
      ========================================================= */}

      <section
        style={{
          background: "#ffffff",
          borderTop:
            "1px solid #e5e7eb",
          borderBottom:
            "1px solid #e5e7eb",
          padding: "90px 25px",
        }}
      >

        <div
          style={{
            maxWidth: "1050px",
            margin: "0 auto",
          }}
        >

          <div
            style={{
              textAlign: "center",
              marginBottom: "50px",
            }}
          >

            <h2
              style={{
                fontSize: "32px",
                marginBottom: "10px",
              }}
            >
              How CodeOracle Works
            </h2>


            <p
              style={{
                color: "#64748b",
                fontSize: "14px",
              }}
            >
              From legacy code to modernization insights in four steps.
            </p>

          </div>


          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(4, 1fr)",
              gap: "20px",
            }}
          >

            {[
              [
                "01",
                "Upload",
                "Upload a ZIP file or connect a GitHub repository.",
              ],
              [
                "02",
                "Analyze",
                "CodeOracle parses and understands your codebase.",
              ],
              [
                "03",
                "Generate",
                "Generate explanations, dependencies and tests.",
              ],
              [
                "04",
                "Modernize",
                "Get modernized code and breaking-change warnings.",
              ],
            ].map(([number, title, text]) => (

              <div
                key={number}
                style={{
                  textAlign: "center",
                  padding: "10px",
                }}
              >

                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    margin:
                      "0 auto 15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    background: "#eff6ff",
                    color: "#2563eb",
                    fontSize: "12px",
                    fontWeight: "800",
                  }}
                >
                  {number}
                </div>


                <h3
                  style={{
                    fontSize: "16px",
                    marginBottom: "7px",
                  }}
                >
                  {title}
                </h3>


                <p
                  style={{
                    color: "#64748b",
                    fontSize: "12px",
                    lineHeight: "1.6",
                  }}
                >
                  {text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ========================================================
          ABOUT / WHY SECTION
      ========================================================= */}

      <section
        style={{
          maxWidth: "1050px",
          margin: "0 auto",
          padding: "90px 25px",
        }}
      >

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr",
            gap: "50px",
            alignItems: "center",
          }}
        >

          <div>

            <div
              style={{
                color: "#2563eb",
                fontSize: "11px",
                fontWeight: "800",
                letterSpacing: "1px",
                textTransform: "uppercase",
                marginBottom: "12px",
              }}
            >
              Why CodeOracle?
            </div>


            <h2
              style={{
                fontSize: "34px",
                lineHeight: "1.2",
                marginBottom: "18px",
              }}
            >
              Legacy software shouldn't
              be a black box.
            </h2>


            <p
              style={{
                fontSize: "14px",
                lineHeight: "1.8",
                marginBottom: "20px",
              }}
            >
              Many organizations depend on old software that
              contains years of business knowledge. When the
              original developers leave, understanding that
              knowledge becomes a major challenge.
            </p>


            <p
              style={{
                fontSize: "14px",
                lineHeight: "1.8",
              }}
            >
              CodeOracle helps developers understand the existing
              system before changing it, reducing modernization
              risks and improving knowledge transfer.
            </p>


            <button
              onClick={goToAbout}
              style={{
                marginTop: "25px",
                padding: "11px 18px",
                border:
                  "1px solid #dbe3ed",
                background: "#ffffff",
                color: "#2563eb",
                borderRadius: "7px",
                fontSize: "12px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Learn More About CodeOracle →
            </button>

          </div>


          {/* Right visual */}

          <div
            style={{
              background: "#111827",
              borderRadius: "14px",
              padding: "25px",
              boxShadow:
                "0 20px 40px rgba(15,23,42,0.12)",
            }}
          >

            <div
              style={{
                color: "#94a3b8",
                fontSize: "10px",
                marginBottom: "20px",
                fontFamily:
                  "JetBrains Mono, monospace",
              }}
            >
              CODEBASE TRANSFORMATION
            </div>


            <div
              style={{
                display: "grid",
                gap: "10px",
              }}
            >

              <div
                style={{
                  padding: "14px",
                  borderRadius: "7px",
                  background: "#1e293b",
                  color: "#cbd5e1",
                  fontSize: "12px",
                  fontFamily:
                    "JetBrains Mono, monospace",
                }}
              >
                Legacy Code
              </div>


              <div
                style={{
                  textAlign: "center",
                  color: "#60a5fa",
                  fontSize: "18px",
                }}
              >
                ↓
              </div>


              <div
                style={{
                  padding: "14px",
                  borderRadius: "7px",
                  background: "#172554",
                  border:
                    "1px solid #1d4ed8",
                  color: "#93c5fd",
                  fontSize: "12px",
                  fontWeight: "700",
                  fontFamily:
                    "JetBrains Mono, monospace",
                  textAlign: "center",
                }}
              >
                CodeOracle AI
              </div>


              <div
                style={{
                  textAlign: "center",
                  color: "#60a5fa",
                  fontSize: "18px",
                }}
              >
                ↓
              </div>


              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "1fr 1fr",
                  gap: "8px",
                }}
              >

                {[
                  "Explanation",
                  "Dependencies",
                  "Tests",
                  "Modern Code",
                ].map((item) => (

                  <div
                    key={item}
                    style={{
                      padding: "12px 8px",
                      textAlign: "center",
                      borderRadius: "6px",
                      background: "#1e293b",
                      color: "#cbd5e1",
                      fontSize: "10px",
                    }}
                  >
                    {item}
                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          FINAL CTA
      ========================================================= */}

      <section
        style={{
          background: "#111827",
          color: "#ffffff",
          padding: "80px 25px",
          textAlign: "center",
        }}
      >

        <div
          style={{
            maxWidth: "750px",
            margin: "0 auto",
          }}
        >

          <div
            style={{
              color: "#60a5fa",
              fontSize: "11px",
              fontWeight: "800",
              letterSpacing: "1px",
              marginBottom: "12px",
            }}
          >
            START WITH YOUR CODE
          </div>


          <h2
            style={{
              color: "#ffffff",
              fontSize:
                "clamp(30px, 5vw, 44px)",
              marginBottom: "15px",
              letterSpacing: "-1px",
            }}
          >
            Turn Legacy Code
            Into Understanding.
          </h2>


          <p
            style={{
              color: "#94a3b8",
              fontSize: "14px",
              lineHeight: "1.7",
              marginBottom: "28px",
            }}
          >
            Upload your codebase and let CodeOracle reveal
            the structure, behavior, tests and modernization
            opportunities hidden inside your software.
          </p>


          <button
            onClick={goToUpload}
            style={{
              padding: "14px 25px",
              border: "none",
              borderRadius: "8px",
              background: "#2563eb",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow:
                "0 10px 25px rgba(37,99,235,0.25)",
            }}
          >
            Start Code Analysis →
          </button>

        </div>

      </section>


      {/* ========================================================
          RESPONSIVE STYLE
      ========================================================= */}

      <style>{`

        @media (max-width: 950px) {

          section > div {
            max-width: 100%;
          }

        }


        @media (max-width: 800px) {

          section div[style*="grid-template-columns: minmax"] {
            grid-template-columns: 1fr !important;
          }


          section div[style*="repeat(4, 1fr)"] {
            grid-template-columns:
              repeat(2, 1fr) !important;
          }


          section div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }

        }


        @media (max-width: 600px) {

          section {
            padding-left: 18px !important;
            padding-right: 18px !important;
          }


          h1 {
            letter-spacing: -2px !important;
          }


          section div[style*="repeat(2, 1fr)"] {
            grid-template-columns: 1fr !important;
          }


          section div[style*="repeat(4, 1fr)"] {
            grid-template-columns: 1fr 1fr !important;
          }


          button {
            max-width: 100%;
          }

        }


        @media (max-width: 420px) {

          section div[style*="repeat(4, 1fr)"] {
            grid-template-columns: 1fr !important;
          }

        }

      `}</style>

    </div>
  );
}

export default Home;