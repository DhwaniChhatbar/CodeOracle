const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,

      headers: {
        ...(options.body instanceof FormData
          ? {}
          : {
              "Content-Type": "application/json",
            }),

        ...(options.headers || {}),
      },
    }
  );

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
      `Request failed: ${response.status}`
    );
  }

  return data;
}


// Upload ZIP/source code
export async function uploadCodebase(file) {
  const formData = new FormData();

  formData.append("file", file);

  return request("/upload", {
    method: "POST",
    body: formData,
  });
}


// Start analysis
export async function analyzeCodebase(projectId) {
  return request("/analyze", {
    method: "POST",

    body: JSON.stringify({
      projectId,
    }),
  });
}


// Get processing status
export async function getAnalysisStatus(projectId) {
  return request(
    `/analysis/${encodeURIComponent(projectId)}/status`
  );
}


// Get project information
export async function getProject(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}`
  );
}


// Get statistics
export async function getProjectStats(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/stats`
  );
}


// Get explanation
export async function getExplanation(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/explanation`
  );
}


// Get dependencies
export async function getDependencyGraph(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/dependencies`
  );
}


// Generate tests
export async function generateTests(projectId) {
  return request("/tests/generate", {
    method: "POST",

    body: JSON.stringify({
      projectId,
    }),
  });
}


// Get tests
export async function getGeneratedTests(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/tests`
  );
}


// Get coverage
export async function getTestCoverage(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/coverage`
  );
}


// Generate refactoring
export async function generateRefactor(projectId) {
  return request("/refactor", {
    method: "POST",

    body: JSON.stringify({
      projectId,
    }),
  });
}


// Get refactored code
export async function getRefactoredCode(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/refactor`
  );
}


// Get breaking changes
export async function getBreakingChanges(projectId) {
  return request(
    `/projects/${encodeURIComponent(
      projectId
    )}/breaking-changes`
  );
}


// Get project files
export async function getProjectFiles(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/files`
  );
}


// Get individual source file
export async function getSourceCode(
  projectId,
  filePath
) {
  return request(
    `/projects/${encodeURIComponent(
      projectId
    )}/source?path=${encodeURIComponent(filePath)}`
  );
}


// GitHub repository
export async function analyzeGitHubRepository(
  repositoryUrl
) {
  return request("/github/analyze", {
    method: "POST",

    body: JSON.stringify({
      repositoryUrl,
    }),
  });
}


// Backend health
export async function checkServerHealth() {
  return request("/health");
}


const api = {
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
  getProjectFiles,
  getSourceCode,
  analyzeGitHubRepository,
  checkServerHealth,
};

export default api;