// 1. Generate a random number between 1 and 100
let correctNumber = Math.floor(Math.random() * 100) + 1;

// 2. Set the number of attempts to zero
let attempts = 0;

// 3. Connect JavaScript to HTML elements
let playerInput = document.getElementById("Playerinput");
let myButton = document.getElementById("myButton");
let hint = document.getElementById("Hint");
let tries = document.getElementById("tries");

// 4. Listen for button clicks
myButton.addEventListener("click", function() {

    // Get the player's guess
    let guess = Number(playerInput.value);

    // Check for invalid input
    if (playerInput.value.trim() === "" || !Number.isInteger(guess) || guess < 1 || guess > 100) {
        hint.textContent = "Please enter a whole number from 1 to 100";
        return;
    }

    // Increase the attempts
    attempts++;

    // Display the number of attempts
    tries.textContent = attempts + " times";

    // Check the player's guess
    if (guess === correctNumber) {
        hint.textContent = "Bravo! You guessed it correctly!";
        myButton.disabled = true;
    }

    else if (guess < correctNumber) {
        hint.textContent = " You gat this, Aim higher!";
    }

    else {
        hint.textContent = "You can do better, Aim lower!";
    }

});




