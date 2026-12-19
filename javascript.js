console.log("Get ready to play rock, paper, scissors!");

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
            console.log("That is not a weapon. You've skipped this round.");
            break;
    };
}

function playGame() {
    // Plays a full game (5 rounds) of rock, paper, scissors
    // And declares a winner

    let humanScore = 0;
    let computerScore = 0;
    
    // At first I didn't believe playRound() had to 
    // be included in the playGame() function, but
    // then I remembered that I moved the score
    // variables in here, so of course playRound()
    // needs to be in their scope to see them and
    // update them. 

    function playRound(humanChoice, computerChoice) {
        // Plays a single round of rock, paper, scissors
        // And updates the scores, based on the outcome.

        humanChoice = getHumanChoice();
        computerChoice = getComputerChoice();

        if (humanChoice === computerChoice) {
            console.log(`This round is a tie! You both picked ${humanChoice}`);
        }

        if (humanChoice === "rock" && computerChoice === "paper"
            || humanChoice === "paper" && computerChoice === "scissors"
            || humanChoice === "scissors" && computerChoice === "rock") {
                console.log(`You lose this round! ${computerChoice} beats ${humanChoice}`);
                ++computerScore;
        }
            
        if (humanChoice === "rock" && computerChoice === "scissors"
            || humanChoice === "paper" && computerChoice === "rock"
            || humanChoice === "scissors" && computerChoice === "paper") {
                console.log(`You win this round! ${humanChoice} beats ${computerChoice}`);
                ++humanScore;
        }
    }

    // Sets the round number to 5 and plays 5 rounds

    let roundCounter = 0;
    while (roundCounter < 5) {
        playRound();
        ++roundCounter;
    }

    if (humanScore === computerScore) {
        console.log("The game is a tie! Try again!");
    } else if (humanScore > computerScore) {
        console.log("You won this game! Congratulations!");
    } else {
        console.log("You lost this game! Try again!");
    }
}

playGame();
// Automatically plays the game when the page loads