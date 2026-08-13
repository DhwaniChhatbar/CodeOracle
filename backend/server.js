const express = require("express");
const path = require("path");
const multer = require("multer");
const unzipper = require("unzipper");
const fs = require("fs");
const fsp = require("fs").promises;
const crypto = require("crypto");
const dotenv = require("dotenv");

const { GoogleGenAI } = require("@google/genai");

const envPath = path.join(__dirname, "..", ".env");

dotenv.config({
    path: envPath
});

const app = express();
const PORT = process.env.PORT || 5000;

const projectsPath = path.join(__dirname, "projects");

const upload = multer({
    dest: path.join(__dirname, "uploads")
});

const GEMINI_MODEL = "gemini-3.6-flash";

// ------------------------------------------------------------
// Middleware
// ------------------------------------------------------------

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header(
        "Access-Control-Allow-Methods",
        "GET,POST,DELETE,OPTIONS"
    );
    res.header(
        "Access-Control-Allow-Headers",
        "Content-Type"
    );

    if (req.method === "OPTIONS") {
        return res.sendStatus(200);
    }

    next();
});

// ------------------------------------------------------------
// Gemini helper
// ------------------------------------------------------------

async function generateGeminiResponse(prompt) {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error(
            "GEMINI_API_KEY was not loaded from .env"
        );
    }

    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });

    const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        input: prompt
    });

    if (
        !interaction ||
        typeof interaction.output_text !== "string"
    ) {
        throw new Error(
            "Gemini returned no text output."
        );
    }

    return interaction.output_text;
}

// ------------------------------------------------------------
// Helper functions
// ------------------------------------------------------------

function getProjectPath(projectId) {
    return path.join(projectsPath, projectId);
}

function getProjectFilesPath(projectId) {
    return path.join(
        getProjectPath(projectId),
        "files"
    );
}

function getProjectAnalysisPath(projectId) {
    return path.join(
        getProjectPath(projectId),
        "analysis"
    );
}

function getProjectTestsPath(projectId) {
    return path.join(
        getProjectPath(projectId),
        "tests"
    );
}

function getProjectRefactorPath(projectId) {
    return path.join(
        getProjectPath(projectId),
        "refactor"
    );
}

function normalizePath(filePath) {
    return filePath.replace(/\\/g, "/");
}

// ------------------------------------------------------------
// Root route
// ------------------------------------------------------------

app.get("/", (req, res) => {
    res.json({
        success: true,
        message:
            "CodeOracle backend is running."
    });
});

// ------------------------------------------------------------
// Health check
// ------------------------------------------------------------

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message:
            "CodeOracle backend is healthy."
    });
});

// ------------------------------------------------------------
// Upload codebase
// POST /api/upload
// ------------------------------------------------------------

app.post(
    "/api/upload",
    upload.single("file"),
    async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Please upload a ZIP file."
                });
            }

            const originalName =
                req.file.originalname;

            if (
                !originalName
                    .toLowerCase()
                    .endsWith(".zip")
            ) {
                await fsp.unlink(
                    req.file.path
                );

                return res.status(400).json({
                    success: false,
                    message:
                        "Only ZIP files are supported."
                });
            }

            const projectId =
                crypto.randomUUID();

            const filesPath =
                getProjectFilesPath(
                    projectId
                );

            const analysisPath =
                getProjectAnalysisPath(
                    projectId
                );

            const testsPath =
                getProjectTestsPath(
                    projectId
                );

            const refactorPath =
                getProjectRefactorPath(
                    projectId
                );

            await fsp.mkdir(
                filesPath,
                {
                    recursive: true
                }
            );

            await fsp.mkdir(
                analysisPath,
                {
                    recursive: true
                }
            );

            await fsp.mkdir(
                testsPath,
                {
                    recursive: true
                }
            );

            await fsp.mkdir(
                refactorPath,
                {
                    recursive: true
                }
            );

            await fs
                .createReadStream(
                    req.file.path
                )
                .pipe(
                    unzipper.Extract({
                        path: filesPath
                    })
                )
                .promise();

            await fsp.unlink(
                req.file.path
            );

            res.json({
                success: true,
                message:
                    "Codebase uploaded successfully.",
                projectId,
                fileName: originalName
            });

        } catch (error) {
            console.error(
                "Upload error:",
                error
            );

            if (req.file) {
                try {
                    await fsp.unlink(
                        req.file.path
                    );
                } catch {
                    // Temporary upload may already be removed.
                }
            }

            res.status(500).json({
                success: false,
                message:
                    "Failed to upload codebase.",
                error: error.message
            });
        }
    }
);

// ------------------------------------------------------------
// Read supported project files
// ------------------------------------------------------------

async function readProjectFiles(
    projectId
) {
    const filesPath =
        getProjectFilesPath(
            projectId
        );

    if (
        !fs.existsSync(
            filesPath
        )
    ) {
        throw new Error(
            "Project not found."
        );
    }

    const supportedFiles = [];

    async function readDirectory(
        directory
    ) {
        const entries =
            await fsp.readdir(
                directory,
                {
                    withFileTypes: true
                }
            );

        for (
            const entry of entries
        ) {
            const fullPath =
                path.join(
                    directory,
                    entry.name
                );

            if (entry.isDirectory()) {
                await readDirectory(
                    fullPath
                );
            } else {
                const extension =
                    path
                        .extname(
                            entry.name
                        )
                        .toLowerCase();

                if (
                    extension === ".py" ||
                    extension === ".js"
                ) {
                    const content =
                        await fsp.readFile(
                            fullPath,
                            "utf-8"
                        );

                    supportedFiles.push({
                        name:
                            normalizePath(
                                path.relative(
                                    filesPath,
                                    fullPath
                                )
                            ),
                        language:
                            extension === ".py"
                                ? "Python"
                                : "JavaScript",
                        content
                    });
                }
            }
        }
    }

    await readDirectory(
        filesPath
    );

    return supportedFiles;
}

// ------------------------------------------------------------
// Extract dependencies
// ------------------------------------------------------------

function extractDependencies(
    file
) {
    const dependencies = [];

    if (
        file.language === "Python"
    ) {
        const importRegex =
            /(?:^|\n)\s*(?:from\s+([a-zA-Z0-9_./-]+)\s+import|import\s+([a-zA-Z0-9_./-]+))/g;

        let match;

        while (
            (match =
                importRegex.exec(
                    file.content
                )) !== null
        ) {
            dependencies.push(
                match[1] ||
                match[2]
            );
        }
    }

    if (
        file.language ===
        "JavaScript"
    ) {
        const requireRegex =
            /require\s*\(\s*["'](.+?)["']\s*\)/g;

        const importRegex =
            /import\s+(?:.+?\s+from\s+)?["'](.+?)["']/g;

        let match;

        while (
            (match =
                requireRegex.exec(
                    file.content
                )) !== null
        ) {
            dependencies.push(
                match[1]
            );
        }

        while (
            (match =
                importRegex.exec(
                    file.content
                )) !== null
        ) {
            dependencies.push(
                match[1]
            );
        }
    }

    return [
        ...new Set(
            dependencies
        )
    ];
}

// ------------------------------------------------------------
// Build dependency graph
// ------------------------------------------------------------

function buildDependencyGraph(
    files
) {
    const projectFiles =
        new Set(
            files.map(
                (file) =>
                    normalizePath(
                        file.name
                    )
            )
        );

    const dependencyGraph = [];

    for (
        const file of files
    ) {
        const dependencies =
            extractDependencies(
                file
            );

        for (
            const dependency of dependencies
        ) {
            let targetFile =
                dependency;

            if (
                file.language ===
                    "JavaScript" &&
                dependency.startsWith(".")
            ) {
                const fileDirectory =
                    path.posix.dirname(
                        normalizePath(
                            file.name
                        )
                    );

                targetFile =
                    path.posix.normalize(
                        path.posix.join(
                            fileDirectory,
                            dependency
                        )
                    );

                if (
                    !targetFile.endsWith(
                        ".js"
                    )
                ) {
                    targetFile += ".js";
                }
            }

            if (
                file.language ===
                "Python"
            ) {
                const possiblePath =
                    `${dependency.replace(/\./g, "/")}.py`;

                if (
                    projectFiles.has(
                        possiblePath
                    )
                ) {
                    targetFile =
                        possiblePath;
                }
            }

            if (
                projectFiles.has(
                    targetFile
                )
            ) {
                dependencyGraph.push({
                    from:
                        normalizePath(
                            file.name
                        ),
                    to:
                        targetFile,
                    type:
                        "dependency"
                });
            }
        }
    }

    return dependencyGraph;
}

// ------------------------------------------------------------
// Analyze project
// POST /api/analyze
// ------------------------------------------------------------

app.post(
    "/api/analyze",
    async (req, res) => {
        try {
            const {
                projectId
            } = req.body;

            if (!projectId) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Project ID is required."
                });
            }

            const files =
                await readProjectFiles(
                    projectId
                );

            if (
                files.length === 0
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "No supported Python or JavaScript files found."
                });
            }

            const dependencyGraph =
                buildDependencyGraph(
                    files
                );

            const codebase =
                files
                    .map(
                        (file) => {
                            return `
===== FILE: ${file.name} =====
LANGUAGE: ${file.language}

${file.content}
`;
                        }
                    )
                    .join("\n");

            const prompt = `
You are CodeOracle, a legacy codebase analysis tool.

Analyze the following Python and JavaScript codebase.

Provide:

1. PROJECT OVERVIEW
   - Explain the overall purpose of the codebase.

2. MODULE EXPLANATIONS
   - For every file, explain what the module does.

3. FUNCTION EXPLANATIONS
   - For every function, explain:
     - function name
     - purpose
     - important inputs
     - important output
     - important behavior

Do not invent functionality that is not present in the code.

Use clear headings and concise technical language.

CODEBASE:
${codebase}
`;

            const explanation =
                await generateGeminiResponse(
                    prompt
                );

            const analysisPath =
                getProjectAnalysisPath(
                    projectId
                );

            await fsp.writeFile(
                path.join(
                    analysisPath,
                    "explanation.json"
                ),
                JSON.stringify(
                    {
                        explanation
                    },
                    null,
                    2
                ),
                "utf-8"
            );

            await fsp.writeFile(
                path.join(
                    analysisPath,
                    "dependencies.json"
                ),
                JSON.stringify(
                    {
                        dependencyGraph
                    },
                    null,
                    2
                ),
                "utf-8"
            );

            res.json({
                success: true,
                message:
                    "Codebase analyzed successfully.",
                projectId,
                files:
                    files.map(
                        (file) => ({
                            name:
                                file.name,
                            language:
                                file.language
                        })
                    ),
                explanation,
                dependencyGraph
            });

        } catch (error) {
            console.error(
                "Analysis error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to analyze codebase.",
                error:
                    error.message
            });
        }
    }
);

// ------------------------------------------------------------
// Generate unit tests
// POST /api/tests/generate
// ------------------------------------------------------------

app.post(
    "/api/tests/generate",
    async (req, res) => {
        try {
            const {
                projectId
            } = req.body;

            if (!projectId) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Project ID is required."
                });
            }

            const files =
                await readProjectFiles(
                    projectId
                );

            if (
                files.length === 0
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "No supported Python or JavaScript files found."
                });
            }

            const codebase =
                files
                    .map(
                        (file) => {
                            return `
===== FILE: ${file.name} =====
LANGUAGE: ${file.language}

${file.content}
`;
                        }
                    )
                    .join("\n");

            const prompt = `
You are CodeOracle, an AI legacy-code testing assistant.

Generate useful unit tests for the following Python and JavaScript codebase.

Requirements:

1. Generate tests for important functions.
2. Include normal cases.
3. Include edge cases where appropriate.
4. Include invalid/error cases where the source code supports them.
5. Do not invent functions, classes, modules, or behavior.
6. Use a suitable testing framework:
   - Python: pytest
   - JavaScript: Jest
7. Return ONLY valid JSON.
8. Do not wrap the JSON in Markdown code fences.

Return exactly this structure:

{
  "tests": [
    {
      "id": 1,
      "name": "test_function_name",
      "file": "test_file.py",
      "function": "function_name()",
      "language": "Python",
      "status": "Warning",
      "coverage": 0,
      "code": "complete test source code"
    }
  ]
}

Important:
- "coverage" must remain 0 because tests have not been executed yet.
- "status" must remain "Warning" because execution has not happened yet.
- Each "code" value must contain a complete generated test.
- Generate tests only for code that actually exists.

CODEBASE:
${codebase}
`;

            const rawText =
                await generateGeminiResponse(
                    prompt
                );

            let cleanedText =
                rawText
                    .trim()
                    .replace(
                        /^```json\s*/i,
                        ""
                    )
                    .replace(
                        /^```\s*/i,
                        ""
                    )
                    .replace(
                        /\s*```$/i,
                        ""
                    )
                    .trim();

            let generatedData;

            try {
                generatedData =
                    JSON.parse(
                        cleanedText
                    );
            } catch (
                parseError
            ) {
                console.error(
                    "Gemini returned invalid JSON:",
                    cleanedText
                );

                return res.status(500).json({
                    success: false,
                    message:
                        "Gemini returned invalid test data.",
                    error:
                        parseError.message
                });
            }

            if (
                !generatedData ||
                !Array.isArray(
                    generatedData.tests
                )
            ) {
                return res.status(500).json({
                    success: false,
                    message:
                        "Gemini returned an invalid test structure."
                });
            }

            const tests =
                generatedData.tests.map(
                    (
                        test,
                        index
                    ) => ({
                        id:
                            test.id ??
                            index + 1,
                        name:
                            test.name ||
                            `generated_test_${index + 1}`,
                        file:
                            test.file ||
                            "generated_test",
                        function:
                            test.function ||
                            "Unknown function",
                        language:
                            test.language ||
                            "Python",
                        status:
                            "Warning",
                        coverage:
                            0,
                        code:
                            test.code ||
                            ""
                    })
                );

            const testsPath =
                getProjectTestsPath(
                    projectId
                );

            await fsp.mkdir(
                testsPath,
                {
                    recursive: true
                }
            );

            const result = {
                projectId,
                generatedAt:
                    new Date().toISOString(),
                tests,
                coverage: 0,
                coverageStatus:
                    "Not executed yet"
            };

            await fsp.writeFile(
                path.join(
                    testsPath,
                    "generated-tests.json"
                ),
                JSON.stringify(
                    result,
                    null,
                    2
                ),
                "utf-8"
            );

            res.json({
                success: true,
                message:
                    "Unit tests generated successfully.",
                projectId,
                tests,
                coverage: 0,
                coverageStatus:
                    "Not executed yet"
            });

        } catch (error) {
            console.error(
                "Test generation error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to generate unit tests.",
                error:
                    error.message
            });
        }
    }
);

// ------------------------------------------------------------
// Get generated tests
// GET /api/projects/:projectId/tests
// ------------------------------------------------------------

app.get(
    "/api/projects/:projectId/tests",
    async (req, res) => {
        try {
            const {
                projectId
            } = req.params;

            const resultPath =
                path.join(
                    getProjectTestsPath(
                        projectId
                    ),
                    "generated-tests.json"
                );

            if (
                !fs.existsSync(
                    resultPath
                )
            ) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Generated tests are not available. Generate them first."
                });
            }

            const data =
                JSON.parse(
                    await fsp.readFile(
                        resultPath,
                        "utf-8"
                    )
                );

            res.json({
                success: true,
                projectId,
                tests:
                    data.tests ||
                    [],
                coverage:
                    data.coverage ??
                    0,
                coverageStatus:
                    data.coverageStatus ||
                    "Not executed yet"
            });

        } catch (error) {
            console.error(
                "Get tests error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to retrieve generated tests.",
                error:
                    error.message
            });
        }
    }
);

// ------------------------------------------------------------
// Get test coverage
// GET /api/projects/:projectId/coverage
// ------------------------------------------------------------

app.get(
    "/api/projects/:projectId/coverage",
    async (req, res) => {
        try {
            const {
                projectId
            } = req.params;

            const resultPath =
                path.join(
                    getProjectTestsPath(
                        projectId
                    ),
                    "generated-tests.json"
                );

            if (
                !fs.existsSync(
                    resultPath
                )
            ) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Coverage data is not available yet."
                });
            }

            const data =
                JSON.parse(
                    await fsp.readFile(
                        resultPath,
                        "utf-8"
                    )
                );

            const coverage =
                Number(
                    data.coverage ??
                    0
                );

            res.json({
                success: true,
                projectId,
                coverage,
                target: 60,
                meetsTarget:
                    coverage > 60,
                status:
                    data.coverageStatus ||
                    "Not executed yet"
            });

        } catch (error) {
            console.error(
                "Coverage error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to retrieve coverage.",
                error:
                    error.message
            });
        }
    }
);

// ------------------------------------------------------------
// Gemini API test
// GET /api/gemini-test
// ------------------------------------------------------------

app.get(
    "/api/gemini-test",
    async (req, res) => {
        try {
            const message =
                await generateGeminiResponse(
                    "Reply with exactly: Gemini connection successful."
                );

            res.json({
                success: true,
                message
            });

        } catch (error) {
            console.error(
                "Gemini error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Gemini API test failed.",
                error:
                    error.message
            });
        }
    }
);

// ------------------------------------------------------------
// Start server
// ------------------------------------------------------------

app.listen(
    PORT,
    () => {
        console.log(
            `CodeOracle backend running at http://localhost:${PORT}`
        );
    }
);