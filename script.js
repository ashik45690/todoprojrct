const board = document.getElementById("board");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const restartBtn = document.getElementById("restart");

const size = 20;
const cells = [];

let snake;
let direction;
let nextDirection;
let food;
let score;
let best = Number(localStorage.getItem("neonSnakeBest") || 0);
let speed = 130;
let loop;

bestEl.textContent = best;

for (let i = 0; i < size * size; i += 1) {
  const cell = document.createElement("div");
  cell.className = "cell";
  board.appendChild(cell);
  cells.push(cell);
}

function playTone(freq, duration, type = "sine", volume = 0.06) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = volume;

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + duration);

  osc.onended = () => ctx.close();
}

function eatSound() {
  playTone(820, 0.08, "square", 0.05);
  setTimeout(() => playTone(1120, 0.1, "triangle", 0.05), 65);
}

function failSound() {
  playTone(220, 0.2, "sawtooth", 0.07);
  setTimeout(() => playTone(140, 0.24, "sawtooth", 0.07), 120);
}

function key(x, y) {
  return y * size + x;
}

function randomFood() {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * size),
      y: Math.floor(Math.random() * size),
    };
  } while (snake.some((part) => part.x === pos.x && part.y === pos.y));
  return pos;
}

function draw() {
  cells.forEach((c) => {
    c.className = "cell";
  });

  cells[key(food.x, food.y)].classList.add("food");

  snake.forEach((part, idx) => {
    const segment = cells[key(part.x, part.y)];
    segment.classList.add("snake");
    if (idx === 0) segment.classList.add("head");
  });
}

function gameOver() {
  clearInterval(loop);
  failSound();
  alert(`Game Over! Your score: ${score}`);
}

function tick() {
  direction = nextDirection;

  const head = { ...snake[0] };
  head.x += direction.x;
  head.y += direction.y;

  const out = head.x < 0 || head.x >= size || head.y < 0 || head.y >= size;
  const hit = snake.some((part) => part.x === head.x && part.y === head.y);

  if (out || hit) {
    gameOver();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    eatSound();
    score += 1;
    scoreEl.textContent = score;

    if (score > best) {
      best = score;
      bestEl.textContent = best;
      localStorage.setItem("neonSnakeBest", String(best));
    }

    if (speed > 75 && score % 4 === 0) {
      speed -= 7;
      clearInterval(loop);
      loop = setInterval(tick, speed);
    }

    food = randomFood();
  } else {
    snake.pop();
  }

  draw();
}

function startGame() {
  clearInterval(loop);

  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];

  direction = { x: 1, y: 0 };
  nextDirection = { ...direction };
  food = randomFood();
  score = 0;
  speed = 130;
  scoreEl.textContent = score;

  draw();
  loop = setInterval(tick, speed);
}

window.addEventListener("keydown", (e) => {
  const keyName = e.key.toLowerCase();

  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(keyName)) {
    e.preventDefault();
  }

  if ((keyName === "arrowup" || keyName === "w") && direction.y !== 1) {
    nextDirection = { x: 0, y: -1 };
  } else if ((keyName === "arrowdown" || keyName === "s") && direction.y !== -1) {
    nextDirection = { x: 0, y: 1 };
  } else if ((keyName === "arrowleft" || keyName === "a") && direction.x !== 1) {
    nextDirection = { x: -1, y: 0 };
  } else if ((keyName === "arrowright" || keyName === "d") && direction.x !== -1) {
    nextDirection = { x: 1, y: 0 };
  }
});

restartBtn.addEventListener("click", startGame);

startGame();
