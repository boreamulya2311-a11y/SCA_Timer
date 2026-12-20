let timeLeft = 300;
let timerInterval = null;

function updateDisplay() {
    let mins = Math.floor(timeLeft / 60);
    let secs = timeLeft % 60;

    document.getElementById("display").textContent =
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null) return;

    let minInput = document.getElementById("minutes").value;
    let secInput = document.getElementById("seconds").value;

    if (timeLeft === 300 &&
        (minInput !== "" || secInput !== "")) {
        let mins = Number(minInput || 0);
        let secs = Number(secInput || 0);

        if (mins < 0 || secs < 0 || secs > 59 ||
            !Number.isInteger(mins) ||
            !Number.isInteger(secs)) {
            alert("Enter valid minutes and seconds!");
            return;
        }

        timeLeft = mins * 60 + secs;
    }

    if (timeLeft <= 0) {
        document.getElementById("message").textContent =
            "Please set a time!";
        return;
    }

    document.getElementById("message").textContent =
        "Timer is running...";

    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            document.getElementById("message").textContent =
                "Time is up!";
            alert("Time is up!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    document.getElementById("message").textContent =
        "Timer paused";
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = 300;
    updateDisplay();

    document.getElementById("minutes").value = "";
    document.getElementById("seconds").value = "";

    document.getElementById("message").textContent =
        "Timer reset!";
}

updateDisplay();