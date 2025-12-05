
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
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    for (let i = 1; i <=5; i++) {
        playRound(getHumanChoice,getComputerChoice);
    }
    function playRound(humanChoice, computerChoice) {
        const humanAnswer = humanChoice().toLowerCase();
        const computerAnswer = computerChoice();
        // If the human's choice beats the computer's choice, increment the humanScore counter and tell them they won.
        if ((humanAnswer === 'rock' && computerAnswer === "scissors") ||
           (humanAnswer === 'scissors' && computerAnswer === "paper") ||
           (humanAnswer === 'paper' && computerAnswer === "rock")
        ) {
            humanScore++;
            console.log(`You Win!  Your ${humanAnswer} beats the computer's ${computerAnswer}!  The score is now ${humanScore} to ${computerScore}.`);
        // If the computer's choice beats the human's choice, increment the computerScore counter and tell them they lost.
        }else if (((computerAnswer === 'rock' && humanAnswer === "scissors") ||
                   (computerAnswer === 'scissors' && humanAnswer === "paper") ||
                   (computerAnswer === 'paper' && humanAnswer === "rock"))
                ) {
            computerScore++;
            console.log(`You Lost! The computer's ${computerAnswer} beats your ${humanAnswer}!  The score is now ${humanScore} to ${computerScore}.`);
        } else {
            console.log(`You Tied!  You chose ${humanAnswer} and the computer chose ${computerAnswer}!  The score remains ${humanScore} to ${computerScore}.`)
        }
    }
}
playGame();