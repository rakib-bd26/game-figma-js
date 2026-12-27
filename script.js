// Player One Name Elements start here

let playerOneName = document.getElementById("playerOneName");
let playerOneNameInput = document.getElementById("playerOneNameInput");
let playerOneNameBtn = document.getElementById("playerOneNameBtn");
let playerOneNameError = document.getElementById("playerOneNameError");

// Player One Number Elements

let playerOneNum = document.getElementById("playerOneNum");
let playerOneHeading = document.getElementById("playerOneHeading");
let playerOneNumInput = document.getElementById("playerOneNumInput");
let playerOneNumBtn = document.getElementById("playerOneNumBtn");
let playerOneNumError = document.getElementById("playerOneNumError");


// Player Two Name Elements

let playerTwoName = document.getElementById("playerTwoName");
let playerTwoNameInput = document.getElementById("playerTwoNameInput");
let playerTwoNameBtn = document.getElementById("playerTwoNameBtn");
let playerTwoNameError = document.getElementById("playerTwoNameError");


// Player Two Number Elements

let playerTwoNum = document.getElementById("playerTwoNum");
let playerTwoTitle = document.getElementById("playerTwoTitle");
let playerTwoNumInput = document.getElementById("playerTwoNumInput");
let playerTwoNumBtn = document.getElementById("playerTwoNumBtn");
let playerTwoNumError = document.getElementById("playerTwoNumError");


// Game Result Elements

let gameResult = document.getElementById("gameResult");
let resultTitle = document.getElementById("resultTitle");
let resultMessage = document.getElementById("resultMessage");
let restartBtn = document.getElementById("restartBtn");


// Player One Name Button

playerOneNameBtn.addEventListener("click", () => {

    let inputValue = playerOneNameInput.value;

    if (inputValue === "") {

        playerOneNameError.removeAttribute("hidden");

    } else {

        playerOneNameValue = inputValue;

        playerOneNameError.setAttribute("hidden", true);

        playerOneName.setAttribute("hidden", true);

        playerOneNum.removeAttribute("hidden");

        playerOneHeading.innerText = `Hello ${inputValue}`;

    }

});


// Player One Number Button

playerOneNumBtn.addEventListener("click", () => {

    let inputValue = playerOneNumInput.value;

    if (inputValue === "") {

        playerOneNumError.innerText = "Number is Missing!";
        playerOneNumError.removeAttribute("hidden");

    } else if (!Number.isInteger(Number(inputValue)) || Number(inputValue) < 0) {

        playerOneNumError.innerText = "Please give a valid number";
        playerOneNumError.removeAttribute("hidden");

    } else {

        playerOneNumber = Number(inputValue);

        playerOneNumError.setAttribute("hidden", true);

        playerOneNum.setAttribute("hidden", true);

        playerTwoName.removeAttribute("hidden");

    }

});


// Player Two Name Button

playerTwoNameBtn.addEventListener("click", () => {

    let inputValue = playerTwoNameInput.value;

    if (inputValue === "") {

        playerTwoNameError.removeAttribute("hidden");

    } else {

        playerTwoNameValue = inputValue;

        playerTwoNameError.setAttribute("hidden", true);

        playerTwoName.setAttribute("hidden", true);

        playerTwoNum.removeAttribute("hidden");

        playerTwoTitle.innerText = `Hello ${inputValue}`;

    }

});


// Player Two Number Button

playerTwoNumBtn.addEventListener("click", () => {

    let inputValue = playerTwoNumInput.value;

    if (inputValue === "") {

        playerTwoNumError.innerText = "Number is Missing!";
        playerTwoNumError.removeAttribute("hidden");

    } else if (!Number.isInteger(Number(inputValue)) || Number(inputValue) < 0) {

        playerTwoNumError.innerText = "Please give a valid number";
        playerTwoNumError.removeAttribute("hidden");

    } else {

        playerTwoNumError.setAttribute("hidden", true);

        playerTwoNum.setAttribute("hidden", true);

        gameResult.removeAttribute("hidden");

        if (Number(inputValue) === playerOneNumber) {

            resultTitle.innerText = "Congratulations!";

            resultMessage.innerText = `${playerTwoNameValue} Wins!`;

        } else {

            resultTitle.innerText = "Game Over!";

            resultMessage.innerText = `${playerTwoNameValue}, Sorry! You Lose!`;

        }

    }

});


