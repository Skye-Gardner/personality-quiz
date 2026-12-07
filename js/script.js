console.log("script.js connected!");

const Anwsers = [0,0,0]

let buttons1 = document.querySelectorAll("#question-1 button");
let buttons2 = document.querySelectorAll("#question-2 button");
let buttons3 = document.querySelectorAll("#question-3 button");

buttons1.forEach(function(button){
  button.addEventListener("click", function() {
    console.log("button clicked!");
    
     buttons1.forEach(function(btn) {
      btn.classList.remove("selected"); 
    });

    button.classList.add("selected");
  })
})

buttons2.forEach(function(button){
  button.addEventListener("click", function() {
    console.log("button clicked!");
    
     buttons2.forEach(function(btn) {
      btn.classList.remove("selected"); 
    });

    button.classList.add("selected");
  })
})


buttons3.forEach(function(button){
  button.addEventListener("click", function() {
    console.log("button clicked!");
    
     buttons3.forEach(function(btn) {
      btn.classList.remove("selected"); 
    });

    button.classList.add("selected");
  })
})