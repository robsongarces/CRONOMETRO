let seconds = 0;
let timer = null;

const display = document.getElementById("display");

// 🔊 Sons
const startSound = new Audio("sounds/start.mp3");
const stopSound = new Audio("sounds/stop.mp3");
const resetSound = new Audio("sounds/reset.mp3");

function formatTime(sec) {
    const hrs = String(Math.floor(sec / 3600)).padStart(2, '0');
    const min = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${hrs}:${min}:${s}`;
}

function updateDisplay() {
    display.innerText = formatTime(seconds);
}

function start() {
    if (timer !== null) return;

    startSound.play();

    timer = setInterval(() => {
        seconds++;
        updateDisplay();
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
    timer = null;

    stopSound.play();
}

function reset() {
    clearInterval(timer);
    timer = null;
    seconds = 0;

    updateDisplay();
    resetSound.play();
}