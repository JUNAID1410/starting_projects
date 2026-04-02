let minutes =25;
let seconds = 0;
let timer;
let Min =document.getElementById("min");
let Sec = document.getElementById("sec");
<<<<<<< HEAD
Min.innerText =minutes;
Sec.innerText =seconds;
function startpomodoro(){
   
     timer = setInterval(pomo, 1000);
}
 function pomo(){
        let Min =document.getElementById("min");
    let Sec = document.getElementById("sec");
=======
let isrunning = false;


let savedmin =localStorage.getItem("mymin");
let savedsec =localStorage.getItem("mysec");


if(savedmin!==null && savedsec!==null){
    minutes = parseInt(savedmin);
    seconds = parseInt(savedsec);
    Min.innerText =minutes;
    Sec.innerText =seconds;
}
localStorage.setItem("mymin",minutes);
localStorage.setItem("mysec",seconds);

Min.innerText =minutes;
Sec.innerText =seconds;
function startpomodoro(){
    if(isrunning == false){
     timer = setInterval(pomo, 1000);
      isrunning = true;
    }else{

    }
}
 function pomo(){
    
>>>>>>> localstorage
    if(seconds==0 && minutes>0){
        seconds=59;
        minutes=minutes-1;
        localStorage.setItem("mysec",seconds);
        localStorage.setItem("mymin",minutes);
<<<<<<< HEAD
        Sec.innerText =localStorage.getItem("mysec");
        Min.innerText =localStorage.getItem("mymin");
=======
        Sec.innerText =seconds;
        Min.innerText =minutes;
        console.log(localStorage.getItem("mysec"))
        console.log(localStorage.getItem("mymin"))
        
>>>>>>> localstorage

    }else if(seconds>0 && minutes>0){
        seconds=seconds-1;
        Sec.innerText =seconds
<<<<<<< HEAD
    }else{
        clearInterval(timer);
=======
        localStorage.setItem("mysec",seconds);
        localStorage.setItem("mymin",minutes)
        console.log(localStorage.getItem("mysec"))
        console.log(localStorage.getItem("mymin"))
    }else{
        clearInterval(timer);
        isrunning = false;
>>>>>>> localstorage
      }
    }

    function restartpomo(){
      clearInterval(timer);
      minutes = 25;
      seconds = 0;
<<<<<<< HEAD
      Sec.innerText =seconds
      Min.innerText =minutes
    }
    function stoppomo(){
        clearInterval(timer);
    }

=======
      localStorage.setItem("mymin",minutes);
      localStorage.setItem("mysec", seconds);
      Sec.innerText =seconds;
      Min.innerText =minutes;
      isrunning =false;
    }
    function stoppomo(){
        clearInterval(timer);

        localStorage.setItem("mymin",minutes);
        localStorage.setItem("mysec",seconds);
        isrunning=false;
    }
   
>>>>>>> localstorage
