/* DIGITAL CLOCK */

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    const ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    const time =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    document.getElementById("clock").textContent = time;

    document.getElementById("ampm").textContent = ampm;

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

updateClock();

setInterval(updateClock, 1000);


/* STOPWATCH */

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let isPaused = false;

const LAPS_STORAGE_KEY = "timezone_stopwatch_laps";
let laps = loadLaps();

const stopwatch = document.getElementById("stopwatch");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const lapList = document.getElementById("laps");
const clearLapsBtn = document.getElementById("clearLapsBtn");

function formatTime(milliseconds) {

    const totalCentiseconds = Math.floor(milliseconds / 10);

    const hours = Math.floor(totalCentiseconds / 360000);

    const minutes = Math.floor((totalCentiseconds % 360000) / 6000);

    const seconds = Math.floor((totalCentiseconds % 6000) / 100);

    const centiseconds = totalCentiseconds % 100;

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(centiseconds).padStart(2, "0")
    );
}

function updateStopwatch() {

    const currentTime = performance.now();

    elapsedTime = currentTime - startTime;

    stopwatch.textContent = formatTime(elapsedTime);
}

function loadLaps() {

    try {
        const stored = localStorage.getItem(LAPS_STORAGE_KEY);
        const parsed = stored ? JSON.parse(stored) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function saveLaps() {

    try {
        localStorage.setItem(LAPS_STORAGE_KEY, JSON.stringify(laps));
    } catch (error) {
        // Ignore storage write errors (e.g. private browsing quota)
    }
}

function renderLaps() {

    lapList.innerHTML = "";

    if (laps.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.textContent = "No laps recorded yet";
        lapList.appendChild(emptyItem);
        clearLapsBtn.disabled = true;
        return;
    }

    for (let i = laps.length - 1; i >= 0; i--) {
        const lap = laps[i];
        const lapItem = document.createElement("li");

        const labelSpan = document.createElement("span");
        labelSpan.textContent = `Lap ${lap.lapNumber}`;

        const timeSpan = document.createElement("span");
        timeSpan.textContent = lap.time;

        lapItem.appendChild(labelSpan);
        lapItem.appendChild(timeSpan);
        lapList.appendChild(lapItem);
    }

    clearLapsBtn.disabled = false;
}

function updateButtons() {

    startBtn.disabled = isRunning || isPaused;
    stopBtn.disabled = !isRunning && !isPaused;
    pauseBtn.disabled = !isRunning && !isPaused;
    lapBtn.disabled = !isRunning;

    if (isPaused) {
        pauseBtn.textContent = "Resume";
        pauseBtn.classList.add("resume-mode");
    } else {
        pauseBtn.textContent = "Pause";
        pauseBtn.classList.remove("resume-mode");
    }
}


/* START BUTTON */

startBtn.addEventListener("click", function () {

    if (!isRunning && !isPaused) {

        elapsedTime = 0;

        startTime = performance.now();

        timerInterval = setInterval(updateStopwatch, 10);

        isRunning = true;
        isPaused = false;

        updateStopwatch();
        updateButtons();
    }

});


/* PAUSE / RESUME BUTTON */

pauseBtn.addEventListener("click", function () {

    if (isRunning) {

        updateStopwatch();

        clearInterval(timerInterval);
        timerInterval = null;

        isRunning = false;
        isPaused = true;

        updateButtons();

    } else if (isPaused) {

        startTime = performance.now() - elapsedTime;

        timerInterval = setInterval(updateStopwatch, 10);

        isRunning = true;
        isPaused = false;

        updateButtons();
    }

});


/* STOP BUTTON */

stopBtn.addEventListener("click", function () {

    if (isRunning || isPaused) {

        clearInterval(timerInterval);
        timerInterval = null;

        isRunning = false;
        isPaused = false;

        elapsedTime = 0;
        startTime = 0;

        stopwatch.textContent = "00:00:00.00";

        updateButtons();
    }

});


/* LAP BUTTON */

lapBtn.addEventListener("click", function () {

    if (isRunning) {

        updateStopwatch();

        laps.push({
            lapNumber: laps.length + 1,
            time: formatTime(elapsedTime)
        });

        saveLaps();
        renderLaps();
    }

});


/* CLEAR LAP HISTORY BUTTON */

clearLapsBtn.addEventListener("click", function () {

    laps = [];
    saveLaps();
    renderLaps();

});


renderLaps();
updateButtons();