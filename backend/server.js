const express = require("express");
const path = require("path");
const multer = require("multer");
const unzipper = require("unzipper");
const fs = require("fs");
const fsp = require("fs").promises;
const dotenv = require("dotenv");

const { GoogleGenAI } = require("@google/genai");

const envPath = path.join(__dirname, "..", ".env");

dotenv.config({
    path: envPath
});

const app = express();
const PORT = process.env.PORT || 3000;

const upload = multer({
    dest: path.join(__dirname, "uploads")
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Gemini API test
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
            contents: "Reply with exactly: Gemini connection successful."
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

// Extract Python/JavaScript dependencies
function extractDependencies(file) {
    const dependencies = [];

    if (file.language === "Python") {
        const importRegex =
            /(?:^|\n)\s*(?:from\s+([a-zA-Z0-9_./-]+)\s+import|import\s+([a-zA-Z0-9_./-]+))/g;

        let match;

        while ((match = importRegex.exec(file.content)) !== null) {
            const moduleName = match[1] || match[2];

            dependencies.push(moduleName);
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

// Upload, read and analyze Python / JavaScript files
app.post("/api/upload", upload.single("codebase"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No ZIP file uploaded."
            });
        }

        const zipPath = req.file.path;

        const extractPath = path.join(
            __dirname,
            "uploads",
            Date.now().toString()
        );

        fs.mkdirSync(extractPath, { recursive: true });

        await fs
            .createReadStream(zipPath)
            .pipe(unzipper.Extract({ path: extractPath }))
            .promise();

        fs.unlinkSync(zipPath);

        const supportedFiles = [];

        async function readFiles(directory) {
            const entries = await fsp.readdir(directory, {
                withFileTypes: true
            });

            for (const entry of entries) {
                const fullPath = path.join(directory, entry.name);

                if (entry.isDirectory()) {
                    await readFiles(fullPath);
                } else {
                    const extension = path.extname(entry.name).toLowerCase();

                    if (extension === ".py" || extension === ".js") {
                        const content = await fsp.readFile(
                            fullPath,
                            "utf-8"
                        );

                        supportedFiles.push({
                            name: path.relative(extractPath, fullPath),
                            language:
                                extension === ".py"
                                    ? "Python"
                                    : "JavaScript",
                            content: content
                        });
                    }
                }
            }
        }

        await readFiles(extractPath);

        if (supportedFiles.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No supported Python or JavaScript files found."
            });
        }

        // Create a set of project file names for local dependency matching
        const projectFiles = new Set(
            supportedFiles.map((file) => {
                return file.name.replace(/\\/g, "/");
            })
        );

        const dependencyGraph = [];

        for (const file of supportedFiles) {
            const dependencies = extractDependencies(file);

            for (const dependency of dependencies) {
                let targetFile = dependency;

                // JavaScript local imports
                if (
                    file.language === "JavaScript" &&
                    dependency.startsWith(".")
                ) {
                    const fileDirectory = path.posix.dirname(
                        file.name.replace(/\\/g, "/")
                    );

                    targetFile = path.posix.normalize(
                        path.posix.join(fileDirectory, dependency)
                    );

                    if (!targetFile.endsWith(".js")) {
                        targetFile += ".js";
                    }
                }

                // Python local imports
                if (file.language === "Python") {
                    const possiblePath = `${dependency.replace(/\./g, "/")}.py`;

                    if (projectFiles.has(possiblePath)) {
                        targetFile = possiblePath;
                    }
                }

                // Only include dependencies that point to files in the uploaded project
                if (projectFiles.has(targetFile)) {
                    dependencyGraph.push({
                        from: file.name.replace(/\\/g, "/"),
                        to: targetFile,
                        type: "dependency"
                    });
                }
            }
        }

        // Prepare codebase for Gemini explanation
        const codebase = supportedFiles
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

Your explanation must include:

1. PROJECT OVERVIEW
   - Briefly explain the overall purpose of the codebase.

2. MODULE EXPLANATIONS
   - For every file, explain what the module/file does.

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

        res.json({
            success: true,
            message: "Codebase analyzed successfully.",

            files: supportedFiles.map((file) => ({
                name: file.name,
                language: file.language
            })),

            explanation: response.text,

            dependencyGraph
        });

    } catch (error) {
        console.error("Upload/analysis error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to analyze the codebase.",
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`CodeOracle running at http://localhost:${PORT}`);
});