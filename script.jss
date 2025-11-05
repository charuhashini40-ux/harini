document.getElementById("analyzeBtn").addEventListener("click", async () => {
    const resume = document.getElementById("resume").value;
    const jobdesc = document.getElementById("jobdesc").value;
    const resultDiv = document.getElementById("result");

    resultDiv.innerHTML = "<p>Analyzing...</p>";

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jobdesc", jobdesc);

    const response = await fetch("/analyze", {
        method: "POST",
        body: formData
    });

    const data = await response.json();

    if (data.result) {
        resultDiv.innerHTML = `<pre>${data.result}</pre>`;
    } else {
        resultDiv.innerHTML = `<p style="color:red;">Error: ${data.error}</p>`;
    }
});
