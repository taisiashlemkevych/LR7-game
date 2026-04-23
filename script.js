let state = {
  canShoot: false,
  startTime: 0,
  enemyDelay: 1200,
  score: 0,
  coins: 0,
  round: 1,
  gameOver: false,
  loseTimeout: null,
  currentEnemy: 0
};

const enemies = [
  {
    idle: "assets/idle.png",
    shoot: "assets/shoot.png",
    death: "assets/death.png"
  },
  {
    idle: "assets/idle2.png",
    shoot: "assets/shoot2.png",
    death: "assets/death2.png"
  }
];

const statusEl = document.getElementById("status");
const enemy = document.getElementById("enemy");
const scoreEl = document.getElementById("score");
const startBtn = document.getElementById("start");
const restartBtn = document.getElementById("restart");

const shotSound = new Audio("assets/sfx/shot.m4a");
const winSound = new Audio("assets/sfx/win.m4a");
const loseSound = new Audio("assets/sfx/death.m4a");

const getRandomDelay = () =>
  Math.floor(Math.random() * state.enemyDelay) + 500;

const startRound = () => {
  if (state.gameOver) return;

  state.canShoot = false;
  statusEl.textContent = "Wait...";

  state.currentEnemy = Math.floor(Math.random() * enemies.length);
  const current = enemies[state.currentEnemy];
  enemy.src = current.idle;

  setTimeout(() => {
    statusEl.textContent = "FIRE!";
    state.canShoot = true;
    state.startTime = Date.now();
    autoLose();
  }, getRandomDelay());
};

const autoLose = () => {
  clearTimeout(state.loseTimeout);

  state.loseTimeout = setTimeout(() => {
    if (state.canShoot) lose();
  }, 2000);
};

const win = () => {
  state.canShoot = false;
  clearTimeout(state.loseTimeout);

  const current = enemies[state.currentEnemy];
  enemy.src = current.shoot;

  statusEl.textContent = "YOU WIN";

  winSound.currentTime = 0;
  winSound.play();

  const reward = state.round * 5;

  state.coins += reward;
  state.score += 10;

  state.round++;

  if (state.enemyDelay > 400) state.enemyDelay -= 100;

  scoreEl.textContent = `Score: ${state.score} | Coins: ${state.coins}`;

  setTimeout(startRound, 1200);
};

const lose = () => {
  state.canShoot = false;
  state.gameOver = true;

  clearTimeout(state.loseTimeout);

  const current = enemies[state.currentEnemy];
  enemy.src = current.death;

  statusEl.textContent = `YOU LOSE | Score: ${state.score} | Coins: ${state.coins}`;

  loseSound.currentTime = 0;
  loseSound.play();
};

enemy.addEventListener("click", () => {
  if (state.gameOver) return;

  shotSound.currentTime = 0;
  shotSound.play();

  if (!state.canShoot) return lose();

  win();
});

startBtn.addEventListener("click", startRound);

restartBtn.addEventListener("click", () => {
  state = {
    canShoot: false,
    startTime: 0,
    enemyDelay: 1200,
    score: 0,
    coins: 0,
    round: 1,
    gameOver: false,
    loseTimeout: null,
    currentEnemy: 0
  };

  scoreEl.textContent = "Score: 0 | Coins: 0";
  statusEl.textContent = "Restarted";
  enemy.src = enemies[0].idle;

  startRound();
});