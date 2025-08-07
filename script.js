const playerScoreElement = document.getElementById('player-score');
const computerScoreElement = document.getElementById('computer-score');
const resultElement = document.getElementById('result');
const computerChoiceElement = document.getElementById('computer-choice');
const resetButton = document.getElementById('reset');
const choices = document.querySelectorAll('.choice');

const notificationElement = document.getElementById('notification');
const roundIndicator = document.getElementById('round-indicator');

let playerScore = 0;
let computerScore = 0;

const choicesArray = ['rock', 'paper', 'scissors'];

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const playerChoice = choice.getAttribute('data-choice');
        const computerChoice = choicesArray[Math.floor(Math.random() * choicesArray.length)];
        
        computerChoiceElement.textContent = `Computer chose: ${computerChoice}`;

        const resultMessage = playRound(playerChoice, computerChoice);

        showNotification(resultMessage);

        setTimeout(() => {
            resultElement.textContent = resultMessage;
            showRoundIndicator();
        }, 2000);
    });
});

resetButton.addEventListener('click', resetScores);

function playRound(playerChoice, computerChoice) {
    let resultMessage;

    if (playerChoice === computerChoice) {
        resultMessage = `It's a draw! Both chose ${playerChoice}.`;
    } else {
        const winningCondition = {
            rock: 'scissors',
            paper: 'rock',
            scissors: 'paper'
        };

        if (winningCondition[playerChoice] === computerChoice) {
            playerScore++;
            playerScoreElement.textContent = `Player: ${playerScore}`;
            resultMessage = `You win! ${playerChoice} beats ${computerChoice}.`;
        } else {
            computerScore++;
            computerScoreElement.textContent = `Computer: ${computerScore}`;
            resultMessage = `You lose! ${computerChoice} beats ${playerChoice}.`;
        }
    }

    return resultMessage;
}

function resetScores() {
    playerScore = 0;
    computerScore = 0;

    playerScoreElement.textContent = 'Player: 0';
    computerScoreElement.textContent = 'Computer: 0';
    resultElement.textContent = 'Make your move!';
    computerChoiceElement.textContent = '';
}

function showNotification(message) {
    notificationElement.textContent = message;
    notificationElement.classList.remove('hidden');

    setTimeout(() => {
        notificationElement.classList.add('hidden');
    }, 2000);
}

function showRoundIndicator() {
    roundIndicator.textContent = 'New Round!';
    roundIndicator.classList.add('visible');

    setTimeout(() => {
        roundIndicator.classList.remove('visible');
    }, 1000);
}
