const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const target = tab.dataset.tab;

        tabs.forEach((item) => {
            item.classList.remove("active");
        });

        tabContents.forEach((content) => {
            content.classList.remove("active");
        });

        tab.classList.add("active");
        document.getElementById(target).classList.add("active");
    });
});

const analyzeBtn = document.getElementById("analyzeBtn");

analyzeBtn.addEventListener("click", async () => {
    const fileInput = document.getElementById("codebaseInput");

    if (!fileInput.files.length) {
        alert("Please select a ZIP file first.");
        return;
    }

    const file = fileInput.files[0];

    if (!file.name.toLowerCase().endsWith(".zip")) {
        alert("Please upload a ZIP file.");
        return;
    }

    const formData = new FormData();
    formData.append("codebase", file);

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";

    try {
        const response = await fetch("/api/upload", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Analysis failed.");
        }

        document.getElementById("explanationOutput").textContent =
            data.explanation;

        console.log("Files analyzed:", data.files);

    } catch (error) {
        console.error(error);

        document.getElementById("explanationOutput").textContent =
            error.message;

    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Codebase";
    }
});