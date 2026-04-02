let minutes = 25;
let seconds = 0;
let timer; // Declare timer in global scope

let Min = document.getElementById("min");
let Sec = document.getElementById("sec");

Min.innerText = minutes;
Sec.innerText = seconds;

function startpomodoro() {
    // Clear any existing timer before starting new one
    if (timer) clearInterval(timer);
    timer = setInterval(pomo, 1000);
}

function pomo() {
    // Don't redeclare minutes/seconds - use global variables
    
    if (seconds === 0 && minutes > 0) {
        seconds = 59;
        minutes = minutes - 1;
        
        // Update display
        Sec.innerText = seconds;
        Min.innerText = minutes;
        
        // Save to localStorage
        localStorage.setItem("mysec", seconds);
        localStorage.setItem("mymin", minutes);
        
    } else if (seconds > 0) {
        seconds = seconds - 1;
        Sec.innerText = seconds;
        
        // Save current state
        localStorage.setItem("mysec", seconds);
        localStorage.setItem("mymin", minutes);
        
    } else if (seconds === 0 && minutes === 0) {
        // Timer finished
        clearInterval(timer);
        alert("Pomodoro Complete! 🎉");
    }
}

// Load saved timer on page load
function loadSavedTimer() {
    let savedMin = localStorage.getItem("mymin");
    let savedSec = localStorage.getItem("mysec");
    
    if (savedMin !== null && savedSec !== null) {
        minutes = parseInt(savedMin);
        seconds = parseInt(savedSec);
    } else {
        minutes = 25;
        seconds = 0;
    }
    
    Min.innerText = minutes;
    Sec.innerText = seconds;
}

// Call this when page loads
loadSavedTimer();