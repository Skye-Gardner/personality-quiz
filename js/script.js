console.log("script.js connected!");

const Anwsers = [0,0,0]
const CalculateResult = [0]

let buttons1 = document.querySelectorAll("#question-1 button");
let buttons2 = document.querySelectorAll("#question-2 button");
let buttons3 = document.querySelectorAll("#question-3 button");
let result = document.getElementById("show-result");
let textI = document.getElementById("resulttext");

buttons1.forEach(function(button){
  button.addEventListener("click", function() {
    console.log("button clicked!");
    
     buttons1.forEach(function(btn) {
      btn.classList.remove("selected"); 
    });

    button.classList.add("selected");
    Anwsers[0] = parseInt(button.getAttribute("data-choice"));
    console.log("Anwsers array:", Anwsers);
    CalculateResult[0] = Anwsers[0] + Anwsers[1] + Anwsers[2]
    console.log("Calculated result:", CalculateResult[0]);
  })
})

buttons2.forEach(function(button){
  button.addEventListener("click", function() {
    console.log("button clicked!");
    
     buttons2.forEach(function(btn) {
      btn.classList.remove("selected"); 
    });

    button.classList.add("selected");
    Anwsers[1] = parseInt(button.getAttribute("data-choice"));
    console.log("Anwsers array:", Anwsers);
    CalculateResult[0] = Anwsers[0] + Anwsers[1] + Anwsers[2]
    console.log("Calculated result:", CalculateResult[0]);
  })
})


buttons3.forEach(function(button){
  button.addEventListener("click", function() {
    console.log("button clicked!");
    
     buttons3.forEach(function(btn) {
      btn.classList.remove("selected"); 
    });

    button.classList.add("selected");
    Anwsers[2] = parseInt(button.getAttribute("data-choice"));
    console.log("Anwsers array:", Anwsers);
    CalculateResult[0] = Anwsers[0] + Anwsers[1] + Anwsers[2]
    console.log("Calculated result:", CalculateResult[0]);
  })
})

result.addEventListener("click", function() {
  console.log("result button clicked!");
  console.log("Final calculated result:", CalculateResult[0]);
  
  
  document.getElementById("result-container").style.display = "";
    if (CalculateResult[0] <= 0) {
      textI.textContent = "put something in the quiz.";
    } else if (CalculateResult[0] <= 3) {
      textI.textContent = "Red Bull energy.";
    } else if (CalculateResult[0] <= 6) {
      textI.textContent = "Monster energy.";
    } else {
      textI.textContent = "Venom energy.";
    }
});