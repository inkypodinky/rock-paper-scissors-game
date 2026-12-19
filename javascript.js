console.log("Hello, World!");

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