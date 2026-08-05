let answer;
let attempts = 0;
let maxNumber;
let difficultyName;


function startGame(max, name) {

    maxNumber = max;
    difficultyName = name;

    answer = Math.floor(Math.random() * maxNumber) + 1;

    attempts = 0;


    document.getElementById("difficultyText").innerHTML =
        `${name} difficulty selected. Guess between 1 - ${max}`;


    document.getElementById("guessInput").disabled = false;
    document.getElementById("guessBtn").disabled = false;


    document.getElementById("result").innerHTML = "";

    console.log(answer);

}



function checkGuess() {

    let guess = Number(
        document.getElementById("guessInput").value
    );


    let result = document.getElementById("result");


    if (!guess || guess < 1 || guess > maxNumber) {

        result.innerHTML =
            `Enter number between 1 - ${maxNumber}`;

        return;
    }


    attempts++;


    if (guess < answer) {

        result.innerHTML = "TOO LOW! TRY AGAIN";

    }

    else if (guess > answer) {

        result.innerHTML = "TOO HIGH! TRY AGAIN";

    }

    else {

        result.innerHTML =
            `🎉 Correct! Answer was ${answer}. 
        Attempts: ${attempts} (${difficultyName})`;

        document.getElementById("guessInput").disabled = true;
        document.getElementById("guessBtn").disabled = true;

    }

}