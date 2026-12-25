const symbols = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼"];
let board = document.getElementById("game-board");
let scoreEl = document.getElementById("score");
let movesEl = document.getElementById("moves");
let timerEl = document.getElementById("timer");

let startBtn = document.getElementById("start-btn");
let message = document.getElementById("message");
let messageText = document.getElementById("message-text");
let playAgainBtn = document.getElementById("play-again-btn");

let firstCard = null;
let lock = true;
let score = 0;
let moves = 0;
let pairs = 0;
let timer = 0;
let timerId = null;
let flipTimeout = null;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}

function formatTime(total) {
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    let minStr = minutes.toString();
    let secStr = seconds.toString();
    if (minutes < 10) {
        minStr = "0" + minStr;
    }
    if (seconds < 10) {
        secStr = "0" + secStr;
    }
    return minStr + ":" + secStr;
}

function buildBoard() {
    board.innerHTML = "";
    const deck = shuffle(symbols.concat(symbols));
    deck.forEach((symbol) => {
        let card = document.createElement("button");
        card.className = "card";
        card.setAttribute("data-symbol", symbol);
        card.innerHTML =
            '<div class="card-inner">' +
            '<div class="card-front">?</div>' +
            '<div class="card-back">' + symbol + "</div>" +
            "</div>";
        card.addEventListener("click", () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lock || card === firstCard || card.classList.contains("matched")) {
        return;
    }
    card.classList.add("flipped");
    if (!firstCard) {
        firstCard = card;
        return;
    }
    moves++;
    movesEl.textContent = moves;
    if (firstCard.getAttribute("data-symbol") === card.getAttribute("data-symbol")) {
        firstCard.classList.add("matched");
        card.classList.add("matched");
        score += 10;
        pairs++;
        firstCard = null;
        if (pairs === symbols.length) {
            endGame();
        }
    } else {
        score = Math.max(0, score - 2);
        lock = true;
        const a = firstCard;
        firstCard = null;
        a.classList.add("wrong");
        card.classList.add("wrong");
        flipTimeout = setTimeout(() => {
            a.classList.remove("flipped", "wrong");
            card.classList.remove("flipped", "wrong");
            lock = false;
        }, 900);
    }
    scoreEl.textContent = score;
}

function startGame() {
    clearInterval(timerId);
    clearTimeout(flipTimeout);
    score = 0;
    moves = 0;
    pairs = 0;
    timer = 0;
    firstCard = null;
    lock = false;
    scoreEl.textContent = score;
    movesEl.textContent = moves;
    timerEl.textContent = formatTime(timer);
    message.classList.add("hidden");
    buildBoard();
    timerId = setInterval(() => {
        timer++;
        timerEl.textContent = formatTime(timer);
    }, 1000);
    startBtn.textContent = "Restart";
}

function endGame() {
    clearInterval(timerId);
    messageText.textContent = "Score: " + score + " | Moves: " + moves + " | Time: " + formatTime(timer);
    setTimeout(() => message.classList.remove("hidden"), 600);
    lock = true;
}

startBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);
document.addEventListener("keydown", (event) => {
    if (event.key === "r" || event.key === "R") {
        startGame();
    }
});
