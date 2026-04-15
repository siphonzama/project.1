let number = Math.floor(Math.random() * 100) + 1;
const submit = document.getElementById("submit");
const input = document.getElementById("input");
const reset = document.getElementById("reset");

// Function to handle the game logic
function play() { 
    const guess = parseInt(input.value);

    if (guess < number) {
        document.body.style.backgroundColor = "red";
        document.querySelector("h1").textContent = "Too low! Try again.";
        setTimeout(() => {
            document.body.style.backgroundColor = "rgb(247, 236, 141)";
            document.querySelector("h1").textContent = "Guess The Number im thinking of";
        }, 2000);
    } else if (guess > number) {
        document.body.style.backgroundColor = "red";
        document.querySelector("h1").textContent = "Too high! Try again.";
        setTimeout(() => {
            document.body.style.backgroundColor = "rgb(247, 236, 141)";
            document.querySelector("h1").textContent = "Guess The Number im thinking of";
        }, 2000);
    }
    else if (guess === number) {
        document.body.style.backgroundColor = "green";
        document.querySelector("h1").textContent = "Congratulations! You guessed the number!";
        document.querySelector("h2").textContent = "Reset the game to play again";
    }
    console.log(number);
}

//eventListener to play game
submit.addEventListener("click", function() {
    play();
});

//reset the game loop to start new round
reset.addEventListener("click", function() {
    number = Math.floor(Math.random() * 100) + 1;
    document.body.style.backgroundColor = "rgb(247, 236, 141)";
    document.querySelector("h1").textContent = "Guess The Number im thinking of";
    document.querySelector("h2").textContent = "";
    input.value = "";
})