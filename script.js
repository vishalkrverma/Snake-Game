const board = document.getElementById('game-board');
const instructionText = document.getElementById('instruction-text');
const logo = document.getElementById('logo');
const scoreText = document.getElementById('score');
const highScoreText = document.getElementById('highScore');
const modal = document.getElementById('game-over-modal');
const finalScoreText = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = randomFood();
let direction = 'right';
let gameInterval;
let speed = 200;
let started = false;
let highScore = 0;

function draw() {
  board.innerHTML = '';
  snake.forEach(s => drawBlock(s, 'snake'));
  if (started) drawBlock(food, 'food');
  scoreText.textContent = String(snake.length - 1).padStart(3, '0');
}

function drawBlock(pos, cls) {
  const el = document.createElement('div');
  el.className = cls;
  el.style.gridColumn = pos.x;
  el.style.gridRow = pos.y;
  board.appendChild(el);
}

function randomFood() {
  return {
    x: Math.floor(Math.random() * gridSize) + 1,
    y: Math.floor(Math.random() * gridSize) + 1
  };
}

function move() {
  const head = { ...snake[0] };
  if (direction === 'up') head.y--;
  if (direction === 'down') head.y++;
  if (direction === 'left') head.x--;
  if (direction === 'right') head.x++;

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    food = randomFood();
    speed = Math.max(60, speed - 5);
    restartInterval();
  } else {
    snake.pop();
  }

  checkCollision();
  draw();
}

function checkCollision() {
  const h = snake[0];

  if (h.x < 1 || h.x > gridSize || h.y < 1 || h.y > gridSize)
    return gameOver();

  for (let i = 1; i < snake.length; i++)
    if (h.x === snake[i].x && h.y === snake[i].y)
      return gameOver();
}

function gameOver() {
  clearInterval(gameInterval);
  started = false;
  finalScoreText.textContent = snake.length - 1;
  if (snake.length - 1 > highScore) {
    highScore = snake.length - 1;
    highScoreText.textContent = String(highScore).padStart(3, '0');
    highScoreText.style.display = 'block';
  }
  modal.classList.remove('hidden');
}

function restartInterval() {
  clearInterval(gameInterval);
  gameInterval = setInterval(move, speed);
}

function startGame() {
  started = true;
  instructionText.style.display = 'none';
  logo.style.display = 'none';
  restartInterval();
}

document.addEventListener('keydown', e => {
  if (!started && e.code === 'Space') startGame();
  if (e.key === 'ArrowUp') direction = 'up';
  if (e.key === 'ArrowDown') direction = 'down';
  if (e.key === 'ArrowLeft') direction = 'left';
  if (e.key === 'ArrowRight') direction = 'right';
});

restartBtn.onclick = () => {
  modal.classList.add('hidden');
 instructionText.textContent = 'Press Spacebar to start the game';
  instructionText.style.display = 'block';
  snake = [{ x: 10, y: 10 }];
  direction = 'right';
  speed = 200;
  food = randomFood();
  draw();
};
