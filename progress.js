function calculateProgress(startDate, endDate) {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start) {
        return 0;
    } else if (now > end) {
        return 99.98;
    }

    const totalDuration = end - start;
    const timeElapsed = now - start;
    const progress = (timeElapsed / totalDuration) * 100;
    return progress.toFixed(2);
}

function smoothProgressBar(targetProgress) {
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    const uploadingText = document.getElementById("uploading-text");

    let currentProgress = 0;
    const interval = setInterval(() => {
        if (currentProgress >= targetProgress) {
            clearInterval(interval);
            progressBar.innerHTML = targetProgress + "%";
            uploadingText.style.display = "block";
        } else {
            currentProgress += 0.1;
            progressBar.style.width = currentProgress + "%";
            progressBar.innerHTML = Math.floor(currentProgress) + "%";
            progressText.innerHTML = "Progress: " + Math.floor(currentProgress) + "%";
        }
    }, 1);
}

function updateProgressBar() {
    const progress = calculateProgress("2024-04-30", "2024-10-20");
    smoothProgressBar(progress);
}

window.addEventListener('DOMContentLoaded', updateProgressBar);