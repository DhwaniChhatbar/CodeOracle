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

    console.log("Selected file:", fileInput.files[0].name);

    try {
        const response = await fetch("/api/test");
        const data = await response.json();

        console.log(data.message);

        document.getElementById("explanationOutput").textContent =
            "Backend connection successful. Codebase analysis will be implemented next.";
    } catch (error) {
        console.error("Backend connection failed:", error);
    }
});