let minutes =25;
let seconds = 0;
let timer;
let Min =document.getElementById("min");
let Sec = document.getElementById("sec");
Min.innerText =minutes;
Sec.innerText =seconds;
function startpomodoro(){
   
     timer = setInterval(pomo, 1000);
}
 function pomo(){
        let Min =document.getElementById("min");
    let Sec = document.getElementById("sec");
    if(seconds==0 && minutes>0){
        seconds=59;
        minutes=minutes-1;
        localStorage.setItem("mysec",seconds);
        localStorage.setItem("mymin",minutes);
        Sec.innerText =localStorage.getItem("mysec");
        Min.innerText =localStorage.getItem("mymin");

    }else if(seconds>0 && minutes>0){
        seconds=seconds-1;
        Sec.innerText =seconds
    }else{
        clearInterval(timer);
      }
    }

    function restartpomo(){
      clearInterval(timer);
      minutes = 25;
      seconds = 0;
      Sec.innerText =seconds
      Min.innerText =minutes
    }
    function stoppomo(){
        clearInterval(timer);
    }

