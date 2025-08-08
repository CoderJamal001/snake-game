// Basic Snake v1.0.0 — playable, score, game over, restart

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const gameoverOverlay = document.getElementById("gameover");
const finalScoreEl = document.getElementById("finalScore");
const restartBtn = document.getElementById("restart");
const playAgainBtn = document.getElementById("playAgain");

const size = 20;                 // tile size
const tiles = canvas.width / size;

let snake, dir, food, score, tick, die;

function init() {
  snake = [{ x: 8, y: 10 }];
  dir = { x: 1, y: 0 };          // start moving right
  spawnFood();
  score = 0;
  scoreEl.textContent = score;
  tick = 0;
  die = false;
}

function spawnFood() {
  food = {
    x: Math.floor(Math.random() * tiles),
    y: Math.floor(Math.random() * tiles)
  };
  // Avoid spawning on snake
  if (snake.some(s => s.x === food.x && s.y === food.y)) {
    spawnFood();
  }
}

function update() {
  if (die) return;

  // Move every N frames for consistent speed
  tick++;
  if (tick % 6 !== 0) return;    // adjust to change difficulty

  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  // Wrap or collide? For v1 let's do collide with walls
  if (head.x < 0 || head.y < 0 || head.x >= tiles || head.y >= tiles) {
    return gameOver();
  }

  // Self collision
  if (snake.some(seg => seg.x === head.x && seg.y === head.y)) {
    return gameOver();
  }

  snake.unshift(head);

  // Eat
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreEl.textContent = score;
    spawnFood();
  } else {
    snake.pop(); // move forward
  }
}

function draw() {
  // background
  ctx.fillStyle = "#1b1b1b";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // grid (light)
  ctx.strokeStyle = "#2b2b2b";
  for (let i = 0; i <= tiles; i++) {
    ctx.beginPath();
    ctx.moveTo(i * size, 0);
    ctx.lineTo(i * size, canvas.height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i * size);
    ctx.lineTo(canvas.width, i * size);
    ctx.stroke();
  }

  // food
  ctx.fillStyle = "#e74c3c";
  ctx.fillRect(food.x * size, food.y * size, size, size);

  // snake
  ctx.fillStyle = "#2ecc71";
  snake.forEach((seg, i) => {
    ctx.fillRect(seg.x * size, seg.y * size, size, size);
  });
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

function gameOver() {
  die = true;
  finalScoreEl.textContent = score;
  gameoverOverlay.classList.remove("hidden");
}

function restart() {
  gameoverOverlay.classList.add("hidden");
  init();
}

// Input
window.addEventListener("keydown", (e) => {
  const k = e.key;
  // prevent reverse into itself
  if (k === "ArrowUp" && dir.y !== 1) dir = { x: 0, y: -1 };
  else if (k === "ArrowDown" && dir.y !== -1) dir = { x: 0, y: 1 };
  else if (k === "ArrowLeft" && dir.x !== 1) dir = { x: -1, y: 0 };
  else if (k === "ArrowRight" && dir.x !== -1) dir = { x: 1, y: 0 };
});

restartBtn.addEventListener("click", restart);
playAgainBtn.addEventListener("click", restart);

// Boot
init();
loop();
