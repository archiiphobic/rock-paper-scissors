let playerScore = 0;
let catScore = 0;

const stars = document.querySelectorAll(".star");
const clickSound = document.getElementById("clickSound");

stars.forEach(star =>{
    star.addEventListener("click", function (){

        clickSound.currentTime = 0;
        clickSound.play();

        star.style.animation = "none";

        star.classList.add("clicked");

        setTimeout(() =>{
            star.classList.remove("clicked");

            star.style.animation = "float 3s ease-in-out infinite";
        }, 500);

        play(star.id);
    });
});

function play(playerChoice){

    const choices = ["rock", "paper", "scissors"];
    const catChoice = choices[Math.floor(Math.random() * 3)];

    let resultText = "";

    if (playerChoice === catChoice){
        resultText = "It's a tie!";
    }
    else if(
        (playerChoice === "rock" && catChoice === "scissors") ||
        (playerChoice === "paper" && catChoice === "rock") ||
        (playerChoice === "scissors" && catChoice === "paper")
    ){
        resultText = "You win! " + playerChoice + " beats " + catChoice;
        playerScore++;
    }
    else{
        resultText = "You lose! " + catChoice + " beats " + playerChoice;
        catScore++;
    }

    document.getElementById("result").innerText = resultText;
    document.getElementById("playerScore").innerText = playerScore;
    document.getElementById("catScore").innerText = catScore;
}