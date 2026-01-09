let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

/* Update the stopwatch display */
function updateDisplay() {
    const h = hours < 10 ? "0" + hours : hours;
    const m = minutes < 10 ? "0" + minutes : minutes;
    const s = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("display").innerText = `${h}:${m}:${s}`;
}

/* Start the stopwatch */
function start() {
    if (timer !== null) return;

    timer = setInterval(() => {
        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();
    }, 1000);
}

/* Pause the stopwatch */
function pause() {
    clearInterval(timer);
    timer = null;
}

/* Reset the stopwatch */
function reset() {
    pause();
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateDisplay();
    document.getElementById("laps").innerHTML = "";
}

/* Record lap time */
function lap() {
    if (timer === null) return;

    const lapTime = document.getElementById("display").innerText;
    const li = document.createElement("li");
    li.textContent = lapTime;
    document.getElementById("laps").appendChild(li);
}
