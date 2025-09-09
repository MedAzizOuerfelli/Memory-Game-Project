const images = [
    '🍎', '🍎', 
    '🍌', '🍌', 
    '🍒', '🍒', 
    '🍇', '🍇',
    '🍉', '🍉', 
    '🍊', '🍊', 
    '🍓', '🍓', 
    '🍋', '🍋', 
    '🍏', '🍏', 
    '🍍', '🍍', 
    '🥝', '🥝', 
    '🍈', '🍈', 
    '🥭', '🥭', 
    '🍑', '🍑', 
    '🥥', '🥥',
    '🌸', '🌸'
    
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let score = 0;
let elapsedTime = 0;
let timerInterval;
const gameBoard = document.getElementById('game-board');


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


function startTimer() {
    timerInterval = setInterval(() => {
        elapsedTime++;
        document.getElementById('timer').textContent = `Temps: ${elapsedTime}s`;
        if(elapsedTime==120)clearInterval(timerInterval);
    }, 1000);
}


function stopTimer() {
    clearInterval(timerInterval);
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

    
    score++;
    document.getElementById('score').textContent = `Score: ${score}`;

    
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
        firstCard = null; 
        secondCard = null; 
        lockBoard = false; 
    }, 1000);
}


function checkForWinner() {
    const totalPairs = images.length / 2;
    if (score === totalPairs) {
        stopTimer(); 
        showWinner("🥳🥳🥳🥳Félicitations, vous avez trouvé toutes les paires!🥳🥳🥳🥳");
    }
}


function showWinner(message) {
    document.getElementById('winner-message').textContent = message;
    document.getElementById('winner-modal').style.display = "block";
}


document.getElementById('reset-button').addEventListener('click', () => {
    gameBoard.innerHTML = '';
    score = 0;
    elapsedTime = 0; 
    document.getElementById('score').textContent = 'Score: 0';
    document.getElementById('timer').textContent = 'Temps: 0s'; 
    createBoard();
    
});


document.getElementById('close-modal').addEventListener('click', () => {
    document.getElementById('winner-modal').style.display = "none";
});


createBoard();
