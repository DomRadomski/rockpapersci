console.log("Hello World");

function getComputerChoice() 
{
    
    // generate random number from 1-3
    let choiceNum = Math.floor(Math.random() * 3) + 1;
    console.log(choiceNum);

    switch(choiceNum)
    {
        case 1:
            return "Rock";
        
        case 2:
            return "Paper";

        case 3:
            return "Scissors";
    }
}

function getHumanChoice() 
{
    return prompt("Rock, Paper or Scissors: ");
}

function playRound(humanChoice, computerChoice)
{
    switch(humanChoice)
    {
        case "Rock":
            if (computerChoice === "Rock")
            {
                return "Draw";
            } else if (computerChoice === "Scissors")
            {
                humanScore++;
                return "Human wins";
            } else 
            {
                computerScore++;
                return "Computer wins";
            }
        
        case "Paper":
            if (computerChoice === "Rock")
            {
                humanScore++;
                return "Human wins";
            } else if (computerChoice === "Scissors")
            {
                computerScore++;
                return "Computer wins";
            } else 
            {
                return "Draw";
            }

        case "Scissors":
            if (computerChoice === "Rock")
            {
                computerScore++;
                return "Computer wins";
            } else if (computerChoice === "Scissors")
            {
                return "Draw";
            } else 
            {
                humanScore++;
                return "Human wins";
            }
    }
}

let humanScore = 0;
let computerScore = 0;


alert(playRound(getHumanChoice(), getComputerChoice()));
console.log(humanScore);
console.log(computerScore);