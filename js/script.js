const board = document.getElementById("game-board");
const movesText = document.getElementById("moves");
const bestText = document.getElementById("best");

let moves = 0;
let openCards = [];
let foundPairs = 0;
let bestScore = localStorage.getItem("bestScore");

if(bestScore){
    bestText.textContent = bestScore;
}

const cards = [
  "🎄","🎄",
  "🎅","🎅",
  "❄️","❄️",
  "⛄","⛄",
  "🦌","🦌",
  "🎁","🎁",
  "🕯️","🕯️",
  "🍪","🍪"
];

// zamíchání karet
cards.sort(() => Math.random() - 0.5);

// vytvoření karet
cards.forEach(emoji => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.textContent = "?";
    card.dataset.emoji = emoji;

    board.appendChild(card);

    // reakce na kliknutí
    card.addEventListener("click", () => {
        openCard(card);
    });
});


// funkce pro otočení karty
function openCard(card){

    // pokud jsou už otevřené 2 karty, nepustíme další klik
    if(openCards.length === 2) return;

    // zabránění opakovanému kliknutí na tu samou
    if(card.classList.contains("open")) return;

    card.classList.add("open");
    card.textContent = card.dataset.emoji;

    openCards.push(card);

    // pokud máme 2 otevřené
    if(openCards.length === 2){
        moves++;
        movesText.textContent = moves;

        checkPair();
    }
}


// kontrola shody
function checkPair(){

    const [first, second] = openCards;

    if(first.dataset.emoji === second.dataset.emoji){
    foundPairs++;
    openCards = [];

    if(foundPairs === 8){

        if(!bestScore || moves < bestScore){
            bestScore = moves;
            localStorage.setItem("bestScore", bestScore);
            bestText.textContent = bestScore;
        }
    
        setTimeout(() => {
            alert("Vyhrála jsi! Tahy: " + moves);
        }, 300);
    
    }
}
 else {
        // nejsou stejné -> po chvíli zavřít
        setTimeout(() => {
            first.classList.remove("open");
            second.classList.remove("open");

            first.textContent = "?";
            second.textContent = "?";

            openCards = [];
        }, 800);
    }

}

const reset = document.getElementById("reset");

reset.addEventListener("click", () => {
    location.reload();
});
