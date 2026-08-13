const express = require("express");
const path = require("path");
const multer = require("multer");
const unzipper = require("unzipper");
const fs = require("fs");
const fsp = require("fs").promises;
const crypto = require("crypto");
const dotenv = require("dotenv");

const { GoogleGenAI } = require("@google/genai");

// ============================================================
// ENVIRONMENT
// ============================================================

const envPath = path.join(
    __dirname,
    "..",
    ".env"
);

dotenv.config({
    path: envPath
});

// ============================================================
// APP
// ============================================================

const app = express();

const PORT =
    process.env.PORT || 5000;

const projectsPath =
    path.join(
        __dirname,
        "projects"
    );

const uploadsPath =
    path.join(
        __dirname,
        "uploads"
    );

// ============================================================
// MULTER
// ============================================================

const upload = multer({
    dest: uploadsPath
});

// ============================================================
// GEMINI
// ============================================================

const GEMINI_MODEL =
    "gemini-3.6-flash";

// ============================================================
// MIDDLEWARE
// ============================================================

app.use(
    express.json()
);

app.use(
    express.urlencoded({
        extended: true
    })
);

// ============================================================
// CORS
// ============================================================

app.use(
    (req, res, next) => {
        res.header(
            "Access-Control-Allow-Origin",
            "*"
        );

        res.header(
            "Access-Control-Allow-Methods",
            "GET,POST,DELETE,OPTIONS"
        );

        res.header(
            "Access-Control-Allow-Headers",
            "Content-Type"
        );

        if (
            req.method ===
            "OPTIONS"
        ) {
            return res.sendStatus(
                200
            );
        }

        next();
    }
);

// ============================================================
// GEMINI HELPER
// ============================================================

async function generateGeminiResponse(
    prompt
) {
    if (
        !process.env
            .GEMINI_API_KEY
    ) {
        throw new Error(
            "GEMINI_API_KEY was not loaded from .env"
        );
    }

    const ai =
        new GoogleGenAI({
            apiKey:
                process.env
                    .GEMINI_API_KEY
        });

    const interaction =
        await ai.interactions.create(
            {
                model:
                    GEMINI_MODEL,
                input: prompt
            }
        );

    if (
        !interaction ||
        typeof interaction.output_text !==
            "string"
    ) {
        throw new Error(
            "Gemini returned no text output."
        );
    }

    return interaction.output_text;
}

// ============================================================
// PROJECT PATH HELPERS
// ============================================================

function getProjectPath(
    projectId
) {
    return path.join(
        projectsPath,
        projectId
    );
}

function getProjectFilesPath(
    projectId
) {
    return path.join(
        getProjectPath(
            projectId
        ),
        "files"
    );
}

function getProjectAnalysisPath(
    projectId
) {
    return path.join(
        getProjectPath(
            projectId
        ),
        "analysis"
    );
}

function getProjectTestsPath(
    projectId
) {
    return path.join(
        getProjectPath(
            projectId
        ),
        "tests"
    );
}

function getProjectRefactorPath(
    projectId
) {
    return path.join(
        getProjectPath(
            projectId
        ),
        "refactor"
    );
}

function normalizePath(
    filePath
) {
    return filePath.replace(
        /\\/g,
        "/"
    );
}

// ============================================================
// ROOT
// ============================================================

app.get(
    "/",
    (req, res) => {
        res.json({
            success: true,
            message:
                "CodeOracle backend is running."
        });
    }
);

// ============================================================
// HEALTH
// ============================================================

app.get(
    "/api/health",
    (req, res) => {
        res.json({
            success: true,
            message:
                "CodeOracle backend is healthy."
        });
    }
);

// ============================================================
// UPLOAD CODEBASE
// POST /api/upload
// ============================================================

app.post(
    "/api/upload",
    upload.single("file"),
    async (req, res) => {
        try {
            if (!req.file) {
                return res
                    .status(400)
                    .json({
                        success: false,
                        message:
                            "Please upload a ZIP file."
                    });
            }

            const originalName =
                req.file
                    .originalname;

            if (
                !originalName
                    .toLowerCase()
                    .endsWith(".zip")
            ) {
                await fsp.unlink(
                    req.file.path
                );

                return res
                    .status(400)
                    .json({
                        success: false,
                        message:
                            "Only ZIP files are supported."
                    });
            }

            // ------------------------------------------------
            // CREATE PROJECT ID
            // ------------------------------------------------

            const projectId =
                crypto.randomUUID();

            const projectPath =
                getProjectPath(
                    projectId
                );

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
                projectPath,
                {
                    recursive: true
                }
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

            // ------------------------------------------------
            // EXTRACT ZIP
            // ------------------------------------------------

            await fs
                .createReadStream(
                    req.file.path
                )
                .pipe(
                    unzipper.Extract(
                        {
                            path:
                                filesPath
                        }
                    )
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
                fileName:
                    originalName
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
                    // Temporary upload may already be deleted.
                }
            }

            res
                .status(500)
                .json({
                    success: false,
                    message:
                        "Failed to upload codebase.",
                    error:
                        error.message
                });
        }
    }
);

// ============================================================
// READ PROJECT FILES
// ============================================================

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

    const supportedFiles =
        [];

    async function readDirectory(
        directory
    ) {
        const entries =
            await fsp.readdir(
                directory,
                {
                    withFileTypes:
                        true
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

            if (
                entry.isDirectory()
            ) {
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

                    supportedFiles.push(
                        {
                            name:
                                normalizePath(
                                    path.relative(
                                        filesPath,
                                        fullPath
                                    )
                                ),
                            language:
                                extension ===
                                ".py"
                                    ? "Python"
                                    : "JavaScript",
                            content
                        }
                    );
                }
            }
        }
    }

    await readDirectory(
        filesPath
    );

    return supportedFiles;
}

// ============================================================
// EXTRACT DEPENDENCIES
// ============================================================

function extractDependencies(
    file
) {
    const dependencies =
        [];

    // --------------------------------------------------------
    // PYTHON
    // --------------------------------------------------------

    if (
        file.language ===
        "Python"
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

    // --------------------------------------------------------
    // JAVASCRIPT
    // --------------------------------------------------------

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

// ============================================================
// BUILD DEPENDENCY GRAPH
// ============================================================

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

    const dependencyGraph =
        [];

    for (
        const file of files
    ) {
        const dependencies =
            extractDependencies(
                file
            );

        for (
            const dependency of
                dependencies
        ) {
            let targetFile =
                dependency;

            // ------------------------------------------------
            // JAVASCRIPT LOCAL IMPORT
            // ------------------------------------------------

            if (
                file.language ===
                    "JavaScript" &&
                dependency.startsWith(
                    "."
                )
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
                    targetFile +=
                        ".js";
                }
            }

            // ------------------------------------------------
            // PYTHON LOCAL MODULE
            // ------------------------------------------------

            if (
                file.language ===
                "Python"
            ) {
                const possiblePath =
                    `${dependency.replace(
                        /\./g,
                        "/"
                    )}.py`;

                if (
                    projectFiles.has(
                        possiblePath
                    )
                ) {
                    targetFile =
                        possiblePath;
                }
            }

            // ------------------------------------------------
            // SAVE RELATIONSHIP
            // ------------------------------------------------

            if (
                projectFiles.has(
                    targetFile
                )
            ) {
                dependencyGraph.push(
                    {
                        from:
                            normalizePath(
                                file.name
                            ),
                        to:
                            targetFile,
                        type:
                            "dependency"
                    }
                );
            }
        }
    }

    return dependencyGraph;
}

// ============================================================
// ANALYZE PROJECT
// POST /api/analyze
// ============================================================

app.post(
    "/api/analyze",
    async (req, res) => {
        try {
            const {
                projectId
            } = req.body;

            if (!projectId) {
                return res
                    .status(400)
                    .json({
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
                files.length ===
                0
            ) {
                return res
                    .status(400)
                    .json({
                        success: false,
                        message:
                            "No supported Python or JavaScript files found."
                    });
            }

            const dependencyGraph =
                buildDependencyGraph(
                    files
                );

            // ------------------------------------------------
            // ANALYSIS CACHE
            // ------------------------------------------------

            const analysisPath =
                getProjectAnalysisPath(
                    projectId
                );

            const explanationPath =
                path.join(
                    analysisPath,
                    "explanation.json"
                );

            const dependenciesPath =
                path.join(
                    analysisPath,
                    "dependencies.json"
                );

            if (
                fs.existsSync(
                    explanationPath
                ) &&
                fs.existsSync(
                    dependenciesPath
                )
            ) {
                const explanationData =
                    JSON.parse(
                        await fsp.readFile(
                            explanationPath,
                            "utf-8"
                        )
                    );

                const dependencyData =
                    JSON.parse(
                        await fsp.readFile(
                            dependenciesPath,
                            "utf-8"
                        )
                    );

                console.log(
                    `Using cached analysis for project ${projectId}`
                );

                return res.json({
                    success: true,
                    message:
                        "Existing analysis loaded successfully.",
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
                    explanation:
                        explanationData.explanation,
                    dependencyGraph:
                        dependencyData.dependencyGraph,
                    cached: true
                });
            }

            // ------------------------------------------------
            // BUILD CODEBASE PROMPT
            // ------------------------------------------------

            const codebase =
                files
                    .map(
                        (file) => `
===== FILE: ${file.name} =====
LANGUAGE: ${file.language}

${file.content}
`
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

            // ------------------------------------------------
            // GEMINI ANALYSIS
            // ------------------------------------------------

            const explanation =
                await generateGeminiResponse(
                    prompt
                );

            // ------------------------------------------------
            // SAVE ANALYSIS
            // ------------------------------------------------

            await fsp.writeFile(
                explanationPath,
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
                dependenciesPath,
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
                dependencyGraph,
                cached: false
            });

        } catch (error) {
            console.error(
                "Analysis error:",
                error
            );

            res
                .status(500)
                .json({
                    success: false,
                    message:
                        "Failed to analyze codebase.",
                    error:
                        error.message
                });
        }
    }
);

// ============================================================
// LOCAL TEST GENERATOR
// ============================================================
//
// IMPORTANT:
// This endpoint intentionally does NOT call Gemini.
// This prevents test generation from consuming Gemini quota.
// ============================================================

app.post(
    "/api/tests/generate",
    async (req, res) => {
        try {
            const {
                projectId
            } = req.body;

            if (!projectId) {
                return res
                    .status(400)
                    .json({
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
                files.length ===
                0
            ) {
                return res
                    .status(400)
                    .json({
                        success: false,
                        message:
                            "No supported Python or JavaScript files found."
                    });
            }

            const testsPath =
                getProjectTestsPath(
                    projectId
                );

            const generatedTestsPath =
                path.join(
                    testsPath,
                    "generated-tests.json"
                );

            await fsp.mkdir(
                testsPath,
                {
                    recursive: true
                }
            );

            // ------------------------------------------------
            // CACHE
            // ------------------------------------------------

            if (
                fs.existsSync(
                    generatedTestsPath
                )
            ) {
                const existingTests =
                    JSON.parse(
                        await fsp.readFile(
                            generatedTestsPath,
                            "utf-8"
                        )
                    );

                console.log(
                    `Using cached generated tests for project ${projectId}`
                );

                return res.json({
                    success: true,
                    message:
                        "Existing generated tests loaded successfully.",
                    projectId,
                    tests:
                        existingTests.tests ||
                        [],
                    coverage:
                        existingTests.coverage ??
                        0,
                    coverageStatus:
                        existingTests.coverageStatus ||
                        "Not executed yet",
                    cached: true,
                    source:
                        existingTests.source ||
                        "local-test-generator"
                });
            }

            // ------------------------------------------------
            // FIND PROJECT FILES
            // ------------------------------------------------

            const pythonMain =
                files.find(
                    (file) =>
                        normalizePath(
                            file.name
                        ) ===
                        "main.py"
                );

            const pythonUtils =
                files.find(
                    (file) =>
                        normalizePath(
                            file.name
                        ) ===
                        "utils.py"
                );

            const pythonDatabase =
                files.find(
                    (file) =>
                        normalizePath(
                            file.name
                        ) ===
                        "database.py"
                );

            const javascriptApp =
                files.find(
                    (file) =>
                        normalizePath(
                            file.name
                        ) ===
                        "app.js"
                );

            const javascriptDiscount =
                files.find(
                    (file) =>
                        normalizePath(
                            file.name
                        ) ===
                        "discount.js"
                );

            // ------------------------------------------------
            // CREATE TESTS
            // ------------------------------------------------

            const tests = [];

            let id = 1;

            // =================================================
            // PYTHON TESTS
            // =================================================

            // process_order()
            if (pythonMain) {
                tests.push({
                    id:
                        id++,
                    name:
                        "test_process_order",
                    file:
                        "test_main.py",
                    function:
                        "process_order()",
                    language:
                        "Python",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`import pytest

from main import process_order


def test_process_order():
    items = [100, 200, 50]

    result = process_order(items)

    assert result == 350
`
                });

                // Empty list
                tests.push({
                    id:
                        id++,
                    name:
                        "test_process_order_empty",
                    file:
                        "test_main.py",
                    function:
                        "process_order()",
                    language:
                        "Python",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`import pytest

from main import process_order


def test_process_order_empty():
    result = process_order([])

    assert result == 0
`
                });
            }

            // =================================================
            // calculate_total()
            // =================================================

            if (pythonUtils) {
                tests.push({
                    id:
                        id++,
                    name:
                        "test_calculate_total",
                    file:
                        "test_utils.py",
                    function:
                        "calculate_total()",
                    language:
                        "Python",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`import pytest

from utils import calculate_total


def test_calculate_total():
    items = [10, 20, 30]

    result = calculate_total(items)

    assert result == 60
`
                });

                tests.push({
                    id:
                        id++,
                    name:
                        "test_calculate_total_empty",
                    file:
                        "test_utils.py",
                    function:
                        "calculate_total()",
                    language:
                        "Python",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`import pytest

from utils import calculate_total


def test_calculate_total_empty():
    result = calculate_total([])

    assert result == 0
`
                });

                tests.push({
                    id:
                        id++,
                    name:
                        "test_calculate_total_negative_values",
                    file:
                        "test_utils.py",
                    function:
                        "calculate_total()",
                    language:
                        "Python",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`import pytest

from utils import calculate_total


def test_calculate_total_negative_values():
    items = [-10, 20, -5]

    result = calculate_total(items)

    assert result == 5
`
                });
            }

            // =================================================
            // save_order()
            // =================================================

            if (pythonDatabase) {
                tests.push({
                    id:
                        id++,
                    name:
                        "test_save_order",
                    file:
                        "test_database.py",
                    function:
                        "save_order()",
                    language:
                        "Python",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`from database import save_order


def test_save_order(capsys):
    save_order(500)

    captured = capsys.readouterr()

    assert "Saving order:" in captured.out
    assert "500" in captured.out
`
                });
            }

            // =================================================
            // JAVASCRIPT TESTS
            // =================================================

            // processBill()
            if (javascriptApp) {
                tests.push({
                    id:
                        id++,
                    name:
                        "processBill_applies_discount",
                    file:
                        "app.test.js",
                    function:
                        "processBill()",
                    language:
                        "JavaScript",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`const {
    processBill
} = require("./app");


test(
    "processBill applies discount above 500",
    () => {
        expect(
            processBill(1000)
        ).toBe(900);
    }
);
`
                });

                tests.push({
                    id:
                        id++,
                    name:
                        "processBill_without_discount",
                    file:
                        "app.test.js",
                    function:
                        "processBill()",
                    language:
                        "JavaScript",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`const {
    processBill
} = require("./app");


test(
    "processBill does not apply discount at 500",
    () => {
        expect(
            processBill(500)
        ).toBe(500);
    }
);
`
                });
            }

            // =================================================
            // calculateDiscount()
            // =================================================

            if (javascriptDiscount) {
                tests.push({
                    id:
                        id++,
                    name:
                        "calculateDiscount_above_500",
                    file:
                        "discount.test.js",
                    function:
                        "calculateDiscount()",
                    language:
                        "JavaScript",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`const {
    calculateDiscount
} = require("./discount");


test(
    "calculateDiscount returns 10 percent above 500",
    () => {
        expect(
            calculateDiscount(1000)
        ).toBe(100);
    }
);
`
                });

                tests.push({
                    id:
                        id++,
                    name:
                        "calculateDiscount_at_500",
                    file:
                        "discount.test.js",
                    function:
                        "calculateDiscount()",
                    language:
                        "JavaScript",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`const {
    calculateDiscount
} = require("./discount");


test(
    "calculateDiscount returns zero at 500",
    () => {
        expect(
            calculateDiscount(500)
        ).toBe(0);
    }
);
`
                });

                tests.push({
                    id:
                        id++,
                    name:
                        "calculateDiscount_below_500",
                    file:
                        "discount.test.js",
                    function:
                        "calculateDiscount()",
                    language:
                        "JavaScript",
                    status:
                        "Warning",
                    coverage:
                        0,
                    code:
`const {
    calculateDiscount
} = require("./discount");


test(
    "calculateDiscount returns zero below 500",
    () => {
        expect(
            calculateDiscount(200)
        ).toBe(0);
    }
);
`
                });
            }

            // =================================================
            // NO TESTS FOUND
            // =================================================

            if (
                tests.length ===
                0
            ) {
                return res
                    .status(400)
                    .json({
                        success: false,
                        message:
                            "No supported functions were found for local test generation."
                    });
            }

            // =================================================
            // SAVE
            // =================================================

            const result = {
                projectId,

                generatedAt:
                    new Date()
                        .toISOString(),

                source:
                    "local-test-generator",

                tests,

                coverage:
                    0,

                coverageStatus:
                    "Not executed yet"
            };

            await fsp.writeFile(
                generatedTestsPath,
                JSON.stringify(
                    result,
                    null,
                    2
                ),
                "utf-8"
            );

            console.log(
                `Generated ${tests.length} local unit tests for project ${projectId}`
            );

            return res.json({
                success: true,
                message:
                    "Unit tests generated successfully.",
                projectId,
                tests,
                coverage:
                    0,
                coverageStatus:
                    "Not executed yet",
                cached:
                    false,
                source:
                    "local-test-generator"
            });

        } catch (error) {
            console.error(
                "Test generation error:",
                error
            );

            return res
                .status(500)
                .json({
                    success: false,
                    message:
                        "Failed to generate unit tests.",
                    error:
                        error.message
                });
        }
    }
);

// ============================================================
// GET GENERATED TESTS
// GET /api/projects/:projectId/tests
// ============================================================

app.get(
    "/api/projects/:projectId/tests",
    async (req, res) => {
        try {
            const {
                projectId
            } = req.params;

            const generatedTestsPath =
                path.join(
                    getProjectTestsPath(
                        projectId
                    ),
                    "generated-tests.json"
                );

            if (
                !fs.existsSync(
                    generatedTestsPath
                )
            ) {
                return res
                    .status(404)
                    .json({
                        success: false,
                        message:
                            "Generated tests are not available. Generate them first."
                    });
            }

            const data =
                JSON.parse(
                    await fsp.readFile(
                        generatedTestsPath,
                        "utf-8"
                    )
                );

            return res.json({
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

            return res
                .status(500)
                .json({
                    success: false,
                    message:
                        "Failed to retrieve generated tests.",
                    error:
                        error.message
                });
        }
    }
);

// ============================================================
// GET TEST COVERAGE
// GET /api/projects/:projectId/coverage
// ============================================================

app.get(
    "/api/projects/:projectId/coverage",
    async (req, res) => {
        try {
            const {
                projectId
            } = req.params;

            const generatedTestsPath =
                path.join(
                    getProjectTestsPath(
                        projectId
                    ),
                    "generated-tests.json"
                );

            if (
                !fs.existsSync(
                    generatedTestsPath
                )
            ) {
                return res
                    .status(404)
                    .json({
                        success: false,
                        message:
                            "Coverage data is not available yet."
                    });
            }

            const data =
                JSON.parse(
                    await fsp.readFile(
                        generatedTestsPath,
                        "utf-8"
                    )
                );

            const coverage =
                Number(
                    data.coverage ??
                    0
                );

            return res.json({
                success: true,
                projectId,
                coverage,
                target:
                    60,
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

            return res
                .status(500)
                .json({
                    success: false,
                    message:
                        "Failed to retrieve coverage.",
                    error:
                        error.message
                });
        }
    }
);

// ============================================================
// GEMINI TEST
// GET /api/gemini-test
// ============================================================

app.get(
    "/api/gemini-test",
    async (req, res) => {
        try {
            const message =
                await generateGeminiResponse(
                    "Reply with exactly: Gemini connection successful."
                );

            return res.json({
                success: true,
                message
            });

        } catch (error) {
            console.error(
                "Gemini error:",
                error
            );

            return res
                .status(500)
                .json({
                    success: false,
                    message:
                        "Gemini API test failed.",
                    error:
                        error.message
                });
        }
    }
);

// ============================================================
// START SERVER
// ============================================================

app.listen(
    PORT,
    () => {
        console.log(
            `CodeOracle backend running at http://localhost:${PORT}`
        );
    }
);