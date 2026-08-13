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

// ------------------------------------------------------------
// Middleware
// ------------------------------------------------------------

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Allow frontend to communicate with backend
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
// Helper functions
// ------------------------------------------------------------

function getProjectPath(projectId) {
    return path.join(projectsPath, projectId);
}

function getProjectFilesPath(projectId) {
    return path.join(getProjectPath(projectId), "files");
}

function getProjectAnalysisPath(projectId) {
    return path.join(getProjectPath(projectId), "analysis");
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
        message: "CodeOracle backend is running."
    });
});

// ------------------------------------------------------------
// Health check
// ------------------------------------------------------------

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "CodeOracle backend is healthy."
    });
});

// ------------------------------------------------------------
// Upload codebase
// POST /api/upload
// ------------------------------------------------------------

app.post("/api/upload", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a ZIP file."
            });
        }

        const originalName = req.file.originalname;

        if (!originalName.toLowerCase().endsWith(".zip")) {
            fs.unlinkSync(req.file.path);

            return res.status(400).json({
                success: false,
                message: "Only ZIP files are supported."
            });
        }

        const projectId = crypto.randomUUID();

        const projectPath = getProjectPath(projectId);
        const filesPath = getProjectFilesPath(projectId);
        const analysisPath = getProjectAnalysisPath(projectId);
        const testsPath = path.join(projectPath, "tests");
        const refactorPath = path.join(projectPath, "refactor");

        // Create project folders
        await fsp.mkdir(filesPath, { recursive: true });
        await fsp.mkdir(analysisPath, { recursive: true });
        await fsp.mkdir(testsPath, { recursive: true });
        await fsp.mkdir(refactorPath, { recursive: true });

        // Extract ZIP
        await fs
            .createReadStream(req.file.path)
            .pipe(unzipper.Extract({ path: filesPath }))
            .promise();

        // Remove temporary uploaded ZIP
        await fsp.unlink(req.file.path);

        res.json({
            success: true,
            message: "Codebase uploaded successfully.",
            projectId,
            fileName: originalName
        });

    } catch (error) {
        console.error("Upload error:", error);

        if (req.file) {
            try {
                await fsp.unlink(req.file.path);
            } catch {
                // Temporary file may already be removed.
            }
        }

        res.status(500).json({
            success: false,
            message: "Failed to upload codebase.",
            error: error.message
        });
    }
});

// ------------------------------------------------------------
// Read supported project files
// ------------------------------------------------------------

async function readProjectFiles(projectId) {
    const filesPath = getProjectFilesPath(projectId);

    if (!fs.existsSync(filesPath)) {
        throw new Error("Project not found.");
    }

    const supportedFiles = [];

    async function readDirectory(directory) {
        const entries = await fsp.readdir(directory, {
            withFileTypes: true
        });

        for (const entry of entries) {
            const fullPath = path.join(directory, entry.name);

            if (entry.isDirectory()) {
                await readDirectory(fullPath);
            } else {
                const extension = path.extname(entry.name).toLowerCase();

                if (extension === ".py" || extension === ".js") {
                    const content = await fsp.readFile(
                        fullPath,
                        "utf-8"
                    );

                    supportedFiles.push({
                        name: normalizePath(
                            path.relative(filesPath, fullPath)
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

    await readDirectory(filesPath);

    return supportedFiles;
}

// ------------------------------------------------------------
// Extract dependencies
// ------------------------------------------------------------

function extractDependencies(file) {
    const dependencies = [];

    if (file.language === "Python") {
        const importRegex =
            /(?:^|\n)\s*(?:from\s+([a-zA-Z0-9_./-]+)\s+import|import\s+([a-zA-Z0-9_./-]+))/g;

        let match;

        while ((match = importRegex.exec(file.content)) !== null) {
            dependencies.push(match[1] || match[2]);
        }
    }

    if (file.language === "JavaScript") {
        const requireRegex =
            /require\s*\(\s*["'](.+?)["']\s*\)/g;

        const importRegex =
            /import\s+(?:.+?\s+from\s+)?["'](.+?)["']/g;

        let match;

        while ((match = requireRegex.exec(file.content)) !== null) {
            dependencies.push(match[1]);
        }

        while ((match = importRegex.exec(file.content)) !== null) {
            dependencies.push(match[1]);
        }
    }

    return [...new Set(dependencies)];
}

// ------------------------------------------------------------
// Build dependency graph
// ------------------------------------------------------------

function buildDependencyGraph(files) {
    const projectFiles = new Set(
        files.map((file) => normalizePath(file.name))
    );

    const dependencyGraph = [];

    for (const file of files) {
        const dependencies = extractDependencies(file);

        for (const dependency of dependencies) {
            let targetFile = dependency;

            if (
                file.language === "JavaScript" &&
                dependency.startsWith(".")
            ) {
                const fileDirectory = path.posix.dirname(
                    normalizePath(file.name)
                );

                targetFile = path.posix.normalize(
                    path.posix.join(
                        fileDirectory,
                        dependency
                    )
                );

                if (!targetFile.endsWith(".js")) {
                    targetFile += ".js";
                }
            }

            if (file.language === "Python") {
                const possiblePath =
                    `${dependency.replace(/\./g, "/")}.py`;

                if (projectFiles.has(possiblePath)) {
                    targetFile = possiblePath;
                }
            }

            if (projectFiles.has(targetFile)) {
                dependencyGraph.push({
                    from: normalizePath(file.name),
                    to: targetFile,
                    type: "dependency"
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

app.post("/api/analyze", async (req, res) => {
    try {
        const { projectId } = req.body;

        if (!projectId) {
            return res.status(400).json({
                success: false,
                message: "Project ID is required."
            });
        }

        const files = await readProjectFiles(projectId);

        if (files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No supported Python or JavaScript files found."
            });
        }

        // Dependency graph
        const dependencyGraph = buildDependencyGraph(files);

        // Prepare codebase for Gemini
        const codebase = files
            .map((file) => {
                return `
===== FILE: ${file.name} =====
LANGUAGE: ${file.language}

${file.content}
`;
            })
            .join("\n");

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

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

        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: prompt
        });

        const explanation = response.text;

        const analysisPath = getProjectAnalysisPath(projectId);

        await fsp.writeFile(
            path.join(analysisPath, "explanation.json"),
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
            path.join(analysisPath, "dependencies.json"),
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
            message: "Codebase analyzed successfully.",
            projectId,
            files: files.map((file) => ({
                name: file.name,
                language: file.language
            })),
            explanation,
            dependencyGraph
        });

    } catch (error) {
        console.error("Analysis error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to analyze codebase.",
            error: error.message
        });
    }
});

// ------------------------------------------------------------
// Gemini API test
// ------------------------------------------------------------

app.get("/api/gemini-test", async (req, res) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                success: false,
                message: "GEMINI_API_KEY was not loaded from .env"
            });
        }

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents:
                "Reply with exactly: Gemini connection successful."
        });

        res.json({
            success: true,
            message: response.text
        });

    } catch (error) {
        console.error("Gemini error:", error);

        res.status(500).json({
            success: false,
            message: "Gemini API test failed.",
            error: error.message
        });
    }
});

// ------------------------------------------------------------
// Start server
// ------------------------------------------------------------

app.listen(PORT, () => {
    console.log(
        `CodeOracle backend running at http://localhost:${PORT}`
    );
});