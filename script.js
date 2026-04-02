let minutes = 25;
let seconds = 0;
let timer;
let Min = document.getElementById("min");
let Sec = document.getElementById("sec");
let isrunning = false;

// ✅ CHANGE 1: LOAD saved values from localStorage (ADD THESE 6 LINES)
let savedMinutes = localStorage.getItem("mysec");
let savedSeconds = localStorage.getItem("mymin");

if(savedMinutes !== null && savedSeconds !== null) {
    minutes = parseInt(savedMinutes);
    seconds = parseInt(savedSeconds);
}

// ✅ CHANGE 2: Save current values to localStorage (CHANGED from getItem to setItem)
localStorage.setItem("mymin", minutes);
localStorage.setItem("mysec", seconds);

Min.innerText = minutes;
Sec.innerText = seconds;

function startpomodoro(){
    if(isrunning == false){
     timer = setInterval(pomo, 1000);
     isrunning = true;
    }else{

    }
}

function pomo(){
    // REMOVED: let Min = document.getElementById("min");
    // REMOVED: let Sec = document.getElementById("sec");
    
    if(seconds==0 && minutes>0){
        seconds=59;
        minutes=minutes-1;
        localStorage.setItem("mysec",seconds);
        localStorage.setItem("mymin",minutes);
        Sec.innerText = seconds;  // ✅ CHANGE 3: Use variable directly
        Min.innerText = minutes;   // ✅ CHANGE 3: Use variable directly
        console.log(localStorage.getItem("mysec"))
        console.log(localStorage.getItem("mymin"))
        
    }else if(seconds>0 && minutes>0){
        seconds=seconds-1;
        Sec.innerText = seconds;
        localStorage.setItem("mysec",seconds);
        // ✅ CHANGE 4: Also save minutes (even though they don't change)
        localStorage.setItem("mymin",minutes);
        console.log(localStorage.getItem("mysec"))
        console.log(localStorage.getItem("mymin"))
    }else{
        clearInterval(timer);
        isrunning = false;  // ✅ CHANGE 5: Reset running flag
    }
}

function restartpomo(){
    clearInterval(timer);
    isrunning = false;  // ✅ CHANGE 6: Reset running flag
    minutes = 25;
    seconds = 0;
    // ✅ CHANGE 7: Save reset values
    localStorage.setItem("mymin", minutes);
    localStorage.setItem("mysec", seconds);
    Sec.innerText = seconds;
    Min.innerText = minutes;
}

function stoppomo(){
    clearInterval(timer);
    isrunning = false;  // ✅ CHANGE 8: Reset running flag
    // ✅ CHANGE 9: Save current values when stopping
    localStorage.setItem("mymin", minutes);
    localStorage.setItem("mysec", seconds);
}
