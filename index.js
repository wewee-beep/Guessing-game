function startGame() {

let running = true; 

let difficulty = window.prompt("Choose difficulty: 1 (Easy 1-10) | 2 (Medium 1-100) | 3 (Hard 1-1000) | 4 (Extreme 1-10000)");


let min = 1;let max = 100;  let cultyname = "medium";

if (difficulty === null){
    running = false;
    
} else {
    
    if (difficulty === "1"){
        max = 10; cultyname = "easy";
    } else if(difficulty === "3"){
        max = 1000; cultyname = "hard";
    } else if (difficulty === "4"){ 
        max = 10000; cultyname = "extreme";
    }
}


if(running){



// range
const diff = max - min                                      
let answer = Math.floor(Math.random()* (diff + 1)) + min;
console.log(answer);
// --------------------------------------------------------------------------------------------
let attempts = 0; 
let guess;


while(running){

    guess = window.prompt(`Guess a number between ${min} - ${max}`)
    guess = Number(guess);

    if(isNaN(guess) || guess < min || guess > max){
        window.alert("Please enter a valid number")
    }

    else{
        attempts++;
        if(guess < answer){
            window.alert("TOO LOW TRY AGAIN!")
        }
        else if(guess > answer){
            window.alert("TOO HIGH TRY AGAIN!")
        }
        else{
            window.alert(`CORRECT! the answer was ${answer}. It took you ${attempts} attempts in ${cultyname} difficulty`);
            running = false;
        }
    }
}

while(running == false){ 
    let playagain = window.prompt("press Enter to play again!")
    if (playagain ==""){
        startGame();
    } else{
        running = true;
    }
}
}
}
startGame();
