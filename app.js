let boxes = document.getElementsByClassName("box");
let resetBtn = document.getElementById("reset-btn");
let turnO = true;

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

for (let box of boxes) {
    box.addEventListener("click", handleClick);
}
resetBtn.addEventListener("click", resetGame);

function handleClick() {
    if (this.innerText === "") {
        this.innerText = turnO ? "O" : "X";
        this.style.pointerEvents = "none";
        turnO = !turnO;
        checkWinner();
    }
}

function checkWinner() {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        if (boxes[a].innerText && boxes[a].innerText === boxes[b].innerText && boxes[a].innerText === boxes[c].innerText) {
            alert(`${boxes[a].innerText} wins!`);
            disableAll();
            resetGame();
            return;
        }
    }
}

function disableAll() {
    for (let box of boxes) {
        box.style.pointerEvents = "none";
    }
}

function resetGame() {
    for (let box of boxes) {
        box.innerText = "";
        box.style.pointerEvents = "auto";
    }
    turnO = true;
}