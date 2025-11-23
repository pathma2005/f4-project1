let timerlist=document.getElementById("timerList")
let setBtn=document.getElementById("setBtn")
let noTimersMessage = document.getElementById("noTimersMessage");

let timers=[];
setBtn.addEventListener("click", function () {
    let hourinupt=document.getElementById("hh");
    let mininput=document.getElementById("mm");
    let secondinput=document.getElementById("ss");
    let hh=Number(hourinupt.value);
    let mm=Number(mininput.value);
    let ss=Number(secondinput.value);
    if(
        hourinupt.value===""||
        mininput.value===""||
        secondinput.value===""||
        (hh===0&&mm===0&&ss===0)
    ){
 noTimersMessage.style.display="block";
 return;
    }
     noTimersMessage .style.display="none"
     let totalseconds=hh*3600+mm*60+ss;
   createTimer(totalseconds);

});
function createTimer(sec){
    let timerobj={
        timeLeft:sec,
        intervalID:null,
        element:null,
    };
    let div=document.createElement("div");
    div.className="timer";
     div.innerHTML = `
        <span class="time">Time Left : ${formatTime(sec)}</span>
        <button class="delete-btn">Delete</button>
    `;
timerobj.element=div;
timerlist.appendChild(div);
timerobj.intervalID=setInterval(()=> updatedTimer(timerobj),1000)
div.querySelector(".delete-btn").addEventListener("click",()=>{
   clearInterval(timerobj.intervalID);
    div.remove();
    checkIfEmpty();
});
timers.push(timerobj)
}
function updatedTimer(t){
    if(t.timeLeft<=0){
  clearInterval(t.intervalID);
  showTimerEnd(t.element);
  playSound();
  return;
    }
    t.timeLeft--;
    t.element.querySelector(".time").innerHTML="Time Left:"+formatTime(t.timeLeft)
}
function formatTime(sec) {
    let h = String(Math.floor(sec / 3600)).padStart(2, "0");
    let m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    let s = String(sec % 60).padStart(2, "0");
    return `${h} : ${m} : ${s}`;
}

function showTimerEnd(div) {
    div.classList.add("timer-ended");

    div.innerHTML = `
        <span class="time-up">Timer Is Up !</span>
        <button class="stop-btn">Stop</button>
    `;

    div.querySelector(".stop-btn").addEventListener("click", () => {
        div.remove();
        checkIfEmpty();
    });
}

function playSound() {
    let audio = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");
    audio.play();
}

function checkIfEmpty() {
    if (timerList.children.length === 0) {
        noTimersMessage.style.display = "block";
    }
}
