let buttons = document.querySelectorAll(".colorbtn");
let container = document.querySelector(".entry-container");
let yellow = document.querySelector(".yellow");
let black = document.querySelector(".black");
let white = document.querySelector(".white");
let diarycontainer = document.querySelector(".diary-container")




yellow.addEventListener("click", ()=>{
    container.style.backgroundColor="yellow";
    container.style.color="black";
})

black.addEventListener("click", ()=>{
    container.style.backgroundColor="black";
    container.style.color="white";
})

white.addEventListener("click", ()=>{
    container.style.backgroundColor="white";
    container.style.color="black";
})

buttons.forEach(button=>button.addEventListener("click", ()=>{
  if(container.style.backgroundColor){
    diarycontainer.style.backgroundColor = container.style.backgroundColor
    diarycontainer.style.Color = container.style.Color
  }
}))



