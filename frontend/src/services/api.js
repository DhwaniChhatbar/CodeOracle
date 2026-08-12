// ============================================================
// CODEORACLE API
// Frontend API service for communicating with the backend
// ============================================================

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";


// ============================================================
// Generic API Request
// ============================================================

async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const config = {
      ...options,
      headers: {
        ...(options.body instanceof FormData
          ? {}
          : {
              "Content-Type": "application/json",
            }),
        ...(options.headers || {}),
      },
    };

    const response = await fetch(url, config);

    let data = {};

    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      throw new Error(
        data.message ||
          data.error ||
          `API Error: ${response.status}`
      );
    }

    return data;
  } catch (error) {
    console.error("CodeOracle API Error:", error);
    throw error;
  }
}


// ============================================================
// 1. SERVER HEALTH
// ============================================================

export async function checkServerHealth() {
  return apiRequest("/health");
}


// ============================================================
// 2. UPLOAD CODEBASE
// ============================================================

export async function uploadCodebase(file) {
  if (!file) {
    throw new Error("Please select a file.");
  }

  const formData = new FormData();

  formData.append("file", file);

  return apiRequest("/upload", {
    method: "POST",
    body: formData,
  });
}


// ============================================================
// 3. START CODE ANALYSIS
// ============================================================

export async function analyzeCodebase(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest("/analyze", {
    method: "POST",
    body: JSON.stringify({
      projectId,
    }),
  });
}


// ============================================================
// 4. GET ANALYSIS STATUS
// ============================================================

export async function getAnalysisStatus(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/analysis/${encodeURIComponent(projectId)}/status`
  );
}


// ============================================================
// 5. GET PROJECT
// ============================================================

export async function getProject(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}`
  );
}


// ============================================================
// 6. GET PROJECT STATISTICS
// ============================================================

export async function getProjectStats(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}/stats`
  );
}


// ============================================================
// 7. GET AI EXPLANATION
// ============================================================

export async function getExplanation(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}/explanation`
  );
}


// ============================================================
// 8. GET DEPENDENCY GRAPH
// ============================================================

export async function getDependencyGraph(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}/dependencies`
  );
}


// ============================================================
// 9. GENERATE UNIT TESTS
// ============================================================

export async function generateTests(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest("/tests/generate", {
    method: "POST",
    body: JSON.stringify({
      projectId,
    }),
  });
}


// ============================================================
// 10. GET GENERATED TESTS
// ============================================================

export async function getGeneratedTests(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}/tests`
  );
}


// ============================================================
// 11. GET TEST COVERAGE
// ============================================================

export async function getTestCoverage(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}/coverage`
  );
}


// ============================================================
// 12. GENERATE REFACTORED CODE
// ============================================================

export async function generateRefactor(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest("/refactor", {
    method: "POST",
    body: JSON.stringify({
      projectId,
    }),
  });
}


// ============================================================
// 13. GET REFACTORED CODE
// ============================================================

export async function getRefactoredCode(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}/refactor`
  );
}


// ============================================================
// 14. GET BREAKING CHANGES
// ============================================================

export async function getBreakingChanges(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(
      projectId
    )}/breaking-changes`
  );
}


// ============================================================
// 15. GET SOURCE CODE
// ============================================================

export async function getSourceCode(
  projectId,
  filePath
) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  if (!filePath) {
    throw new Error("File path is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(
      projectId
    )}/source?path=${encodeURIComponent(filePath)}`
  );
}


// ============================================================
// 16. GET PROJECT FILES
// ============================================================

export async function getProjectFiles(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}/files`
  );
}


// ============================================================
// 17. ANALYZE GITHUB REPOSITORY
// ============================================================

export async function analyzeGitHubRepository(
  repositoryUrl
) {
  if (!repositoryUrl) {
    throw new Error(
      "GitHub repository URL is required."
    );
  }

  return apiRequest("/github/analyze", {
    method: "POST",
    body: JSON.stringify({
      repositoryUrl,
    }),
  });
}


// ============================================================
// 18. DELETE PROJECT
// ============================================================

export async function deleteProject(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}`,
    {
      method: "DELETE",
    }
  );
}


// ============================================================
// 19. EXPORT REPORT
// ============================================================

export async function exportReport(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required.");
  }

  return apiRequest(
    `/projects/${encodeURIComponent(projectId)}/export`
  );
}


// ============================================================
// 20. DEFAULT API OBJECT
// ============================================================

const api = {
  checkServerHealth,

  uploadCodebase,

  analyzeCodebase,

  getAnalysisStatus,

  getProject,

  getProjectStats,

  getExplanation,

  getDependencyGraph,

  generateTests,

  getGeneratedTests,

  getTestCoverage,

  generateRefactor,

  getRefactoredCode,

  getBreakingChanges,

  getSourceCode,

  getProjectFiles,

  analyzeGitHubRepository,

  deleteProject,

  exportReport,
};


export default api;