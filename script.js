const images = [
    '🐧', '🐧', 
    '🐢', '🐢', 
    '🐊', '🐊', 
    '🐒', '🐒',
    '🐳', '🐳', 
    '🦉', '🦉', 
    '🦆', '🦆',
    '🦒', '🦒', 
    '🐍', '🐍', 
    '🐝', '🐝', 
    '🐮', '🐮', 
    '🦋', '🦋', 
    '🐔', '🐔', 
    '🦞', '🦞', 
    '🦝', '🦝',
    '🦩', '🦩'
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let score1 = 0;
let score2 = 0;
let playerTurn = 1;
const gameBoard = document.getElementById('game-board');
const winnerModal = document.getElementById('winner-modal');
const winnerMessage = document.getElementById('winner-message');


function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}


function createBoard() {
    const shuffledImages = shuffle([...images]);
    shuffledImages.forEach((image) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.image = image;
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}


function flipCard() {
    if (lockBoard || this === firstCard) return;

    this.classList.add('flipped');
    this.textContent = this.dataset.image;

    if (!firstCard) {
        firstCard = this; 
        return;
    }

    secondCard = this; 
    lockBoard = true; 

    checkForMatch(); 
}


function checkForMatch() {
    const isMatch = firstCard.dataset.image === secondCard.dataset.image;

    if (isMatch) {
        disableCards(); 
    } else {
        unflipCards(); 
    }
}


function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);

  
    if (playerTurn === 1) {
        score1++;
        document.getElementById('score1').textContent = `Joueur 1: ${score1}`;
    } else {
        score2++;
        document.getElementById('score2').textContent = `Joueur 2: ${score2}`;
    }


    checkForWinner();


    firstCard = null;
    secondCard = null;
    lockBoard = false; 
}


function unflipCards() {
    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        firstCard.textContent = '';
        secondCard.textContent = '';
        resetTurn(); 
        lockBoard = false; 
    }, 1000);
}


function checkForWinner() {
    const totalPairs = images.length / 2;
    if (score1 + score2 === totalPairs) {
        let winner = score1 > score2 ? "🥳🥳🥳🥳Joueur 1 a gagné!🥳🥳🥳🥳" : "🥳🥳🥳🥳Joueur 2 a gagné!🥳🥳🥳🥳";
        if (score1 === score2) {
            winner = "🟰C'est une égalité!🟰";
        }
        showWinner(winner);
    }
}


function resetTurn() {
    
    playerTurn = playerTurn === 1 ? 2 : 1; 
    firstCard = null; 
    secondCard = null; 
    lockBoard = false; 
}


function showWinner(message) {
    winnerMessage.textContent = message;
    winnerModal.style.display = "block";
}


document.getElementById('reset-button').addEventListener('click', () => {
    gameBoard.innerHTML = '';
    score1 = 0;
    score2 = 0;
    document.getElementById('score1').textContent = 'Joueur 1: 0';
    document.getElementById('score2').textContent = 'Joueur 2: 0';
    playerTurn = 1;
    winnerModal.style.display = "none"; 
    createBoard();
});


document.getElementById('close-modal').addEventListener('click', () => {
    winnerModal.style.display = "none";
});


createBoard();
