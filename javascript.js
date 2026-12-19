console.log("Get ready to play rock, paper, scissors!");

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    // Gets the computer to make a selection
    // of rock, paper, or scissors

    let choice = Math.floor(Math.random() * 3 + 1);
    // Gets random number, then converts that number
    // to a 1, 2, or 3

    switch (choice) {
        case 1:
            return "rock";
            break;  
        
        case 2: 
            return "paper";
            break;
        
        case 3: 
            return "scissors";
            break;
    };
}

function getHumanChoice() {
    // Gets the player's choice of 
    // rock, paper, or scissors

    let choice = prompt("Choose your weapon");
    choice = choice.toUpperCase();

    switch (choice) {
        case "ROCK":
            return "rock";
            break;
        
        case "PAPER":
            return "paper";
            break;

        case "SCISSORS":
            return "scissors";
            break;

        default: 
            console.log("That is not a weapon");
            break;
    };
}

function playRound(humanChoice, computerChoice) {

    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();

    if (humanChoice === computerChoice) {
        console.log(`Tie! You both picked ${humanChoice}`);
    }

    if (humanChoice === "rock" && computerChoice === "paper"
        || humanChoice === "paper" && computerChoice === "scissors"
        || humanChoice === "scissors" && computerChoice === "rock") {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            ++computerScore;
        }
        
    if (humanChoice === "rock" && computerChoice === "scissors"
        || humanChoice === "paper" && computerChoice === "rock"
        || humanChoice === "scissors" && computerChoice === "paper") {
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            ++humanScore;
        }

    console.log(`Your score is ${humanScore}`);
    console.log(`The computer's score is ${computerScore}`);
}