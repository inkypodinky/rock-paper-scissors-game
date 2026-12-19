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