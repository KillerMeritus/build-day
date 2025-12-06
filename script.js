let startBtn = document.getElementById("startBtn");
let display = document.getElementById("display");
let beep = document.getElementById("beep");

startBtn.addEventListener("click", function(){
  let time = Number(document.getElementById("seconds").value);

  if(time <= 0){
    display.textContent = "Please enter a valid number";
    return;
  }

  Notification.requestPermission();
  display.textContent = time;

  let timer = setInterval(function(){
    time = time - 1;
    display.textContent = time;

    if(time <= 0){
      clearInterval(timer);
      new Notification("Timer Finished!");
      beep.play();
    }
  }, 1000);
});