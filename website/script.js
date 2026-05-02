let randomNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess(){

    let input = document.getElementById("guess").value;

    let result = document.getElementById("result");

    if(input === ""){
        result.innerHTML = "⚠ Please enter a number.";
        return;
    }

    let userGuess = Number(input);

    if(isNaN(userGuess)){
        result.innerHTML = "❌ Invalid input.";
        return;
    }

    if(userGuess < 1 || userGuess > 10){
        result.innerHTML = "⚠ Enter number between 1 and 10.";
        return;
    }

    if(userGuess === randomNumber){

        result.innerHTML = "🎉 Correct Guess!";
    }
    else{

        result.innerHTML = "❌ Wrong Guess! Try Again.";
    }
}