let count = 0;
let timer = null;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

startBtn.addEventListener("click", startCount);
stopBtn.addEventListener("click", stopCount);
function startCount(){
    if (timer === null) {
        timer = setInterval(() => {
            count++;
            display.innerText = count;
        }, 1000);
    }
}

function stopCount() {
    clearInterval(timer);
    timer = null;
    
}