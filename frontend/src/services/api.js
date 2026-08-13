// frontend/src/services/api.js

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
    const contentType =
      response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { data: text } : {};
    }
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        data?.error ||
        `Request failed with status ${response.status}`
    );
  }

  return data;
}

export async function checkHealth() {
  return request("/health");
}

export async function uploadProject(file) {
  const formData = new FormData();

  formData.append("file", file);

  return request("/upload", {
    method: "POST",
    body: formData,
  });
}

export async function analyzeGitHub(repositoryUrl) {
  return request("/github/analyze", {
    method: "POST",
    body: JSON.stringify({
      repositoryUrl,
    }),
  });
}

export async function startAnalysis(projectId) {
  return request("/analyze", {
    method: "POST",
    body: JSON.stringify({
      projectId,
    }),
  });
}

export async function getProject(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}`
  );
}

export async function getProjectStats(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/stats`
  );
}

export async function getProcessingStatus(projectId) {
  return request(
    `/analysis/${encodeURIComponent(projectId)}/status`
  );
}

export async function getExplanation(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/explanation`
  );
}

export async function getDependencyGraph(projectId) {
  return request(
    `/projects/${encodeURIComponent(
      projectId
    )}/dependencies`
  );
}

export async function getDependencyMatrix(projectId) {
  return request(
    `/projects/${encodeURIComponent(
      projectId
    )}/dependency-matrix`
  );
}

export async function getGeneratedTests(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/tests`
  );
}

export async function getCoverage(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/coverage`
  );
}

export async function getRefactoredCode(projectId) {
  return request(
    `/projects/${encodeURIComponent(
      projectId
    )}/refactor`
  );
}

export async function getBreakingChanges(projectId) {
  return request(
    `/projects/${encodeURIComponent(
      projectId
    )}/breaking-changes`
  );
}

export async function getProjectFiles(projectId) {
  return request(
    `/projects/${encodeURIComponent(projectId)}/files`
  );
}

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

const api = {
  checkHealth,
  uploadProject,
  analyzeGitHub,
  startAnalysis,
  getProject,
  getProjectStats,
  getProcessingStatus,
  getExplanation,
  getDependencyGraph,
  getDependencyMatrix,
  getGeneratedTests,
  getCoverage,
  getRefactoredCode,
  getBreakingChanges,
  getProjectFiles,
  getSourceCode,
};

export default api;