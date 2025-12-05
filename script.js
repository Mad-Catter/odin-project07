
getHumanChoice = ()=> prompt("Rock, Paper, or Scissors?");

function getComputerChoice() {
    num = Math.floor(Math.random() * 3);
    if (num === 0) {
        return "scissors";
    } else if (num === 1) {
        return "paper";
    }
    else {
        return "rock";
    }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    resetColors();
    const computerAnswer = computerChoice();
    // If the human's choice beats the computer's choice, increment the humanScore counter and tell them they won.
    if ((humanChoice === 'rock' && computerAnswer === "scissors") ||
    (humanChoice === 'scissors' && computerAnswer === "paper") ||
    (humanChoice === 'paper' && computerAnswer === "rock")
    ) {
        humanScore++;
        runningScore.textContent = `The current score is ${humanScore} to ${computerScore}!`
        information.textContent = `You Win!  Your ${humanChoice} beats the computer's ${computerAnswer}!`;
    // If the computer's choice beats the human's choice, increment the computerScore counter and tell them they lost.
    }else if (((computerAnswer === 'rock' && humanChoice === "scissors") ||
            (computerAnswer === 'scissors' && humanChoice === "paper") ||
            (computerAnswer === 'paper' && humanChoice === "rock"))
            ) {
        computerScore++;
        runningScore.textContent = `The current score is ${humanScore} to ${computerScore}!`
        information.textContent = `You Lost! The computer's ${computerAnswer} beats your ${humanChoice}!`;
    } else {
        runningScore.textContent = `The current score is ${humanScore} to ${computerScore}!`
        information.textContent = `You Tied!  You chose ${humanChoice} and the computer chose ${computerAnswer}!`;
    }
    if (humanScore === 5 || computerScore === 5) {
        if (humanScore === 5) {
            information.textContent = "You won!  Press a button to play again!";
            victoryColors();
        } else if (computerScore === 5) {
            information.textContent = "You lost!  Press a button to play again!";
            lossColors();
        }
        humanScore = 0;
        computerScore = 0;
    }
    function lossColors() {
        information.classList.add("red");
        runningScore.classList.add("red");
    }
    function victoryColors() {
        information.classList.add("green");
        runningScore.classList.add("green");
    }
    function resetColors() {
        information.classList.remove("green");
        runningScore.classList.remove("green");
        information.classList.remove("red");
        runningScore.classList.remove("red");
    }
}

const mainDiv = document.createElement("div");
const runningScore = document.createElement("p");
const buttonDiv = document.createElement("div");
const rockBtn = document.createElement("button");
const paperBtn = document.createElement("button");
const scissorsBtn = document.createElement("button");
const information = document.createElement("p");

mainDiv.classList.add("main-div");

runningScore.textContent = `The current score is ${humanScore} to ${computerScore}!`
information.textContent = `Press a button to make your choice!`

rockBtn.setAttribute("id", "rock");
paperBtn.setAttribute("id", "paper");
scissorsBtn.setAttribute("id", "scissors");

rockBtn.textContent = "Rock";
paperBtn.textContent = "Paper";
scissorsBtn.textContent = "Scissors";

buttonDiv.classList.add("button-div");
buttonDiv.appendChild(rockBtn);
buttonDiv.appendChild(paperBtn);
buttonDiv.appendChild(scissorsBtn);


mainDiv.appendChild(runningScore);
mainDiv.appendChild(buttonDiv);
mainDiv.appendChild(information);
document.querySelector("body").appendChild(mainDiv);

buttonDiv.addEventListener("click", (event) => {
    console.log(event);
    console.log(event.target.id);
    if (event.target.id) {
        playRound(event.target.id, getComputerChoice);
    }
})