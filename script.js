/* ===== 作業資訊：請改成自己的學號與姓名 ===== */
const CONFIG = { studentId: '1142914', name: '余育安' };

/* ===== 常數 ===== */
const HUMAN = 'X';     // 玩家先手
const AI = 'O';        // 電腦後手
const LINES = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];
const NS = 'http://www.w3.org/2000/svg';

/* ===== 狀態 ===== */
let board, over, busy;
let stats = loadStats();
let nodes = 0;

/* ===== DOM ===== */
const $ = id => document.getElementById(id);
const boardEl = $('board'), statusEl = $('status'), strikeEl = $('strike'),
      strikeLine = $('strikeLine'), infoEl = $('info'), wrap = document.querySelector('.board-wrap');

/* ===== 初始化 ===== */
document.title = `井字棋 Tic-Tac-Toe | ${CONFIG.studentId} HW06`;
$('pageTitle').textContent = `${CONFIG.studentId} HW06　井字棋`;
$('fId').textContent = CONFIG.studentId;
$('fName').textContent = CONFIG.name;

for (let i = 0; i < 9; i++) {
  const b = document.createElement('button');
  b.className = 'cell';
  b.dataset.i = i;
  b.addEventListener('click', () => humanMove(i));
  boardEl.appendChild(b);
}
$('restart').addEventListener('click', newGame);
$('reset').addEventListener('click', () => { stats = {win:0, draw:0, lose:0}; saveStats(); renderStats(); newGame(); });

newGame();

/* ===== 遊戲流程 ===== */
function newGame() {
  board = Array(9).fill(null);
  over = false; busy = false;
  strikeEl.className = 'strike';
  document.querySelectorAll('.cell').forEach((c, i) => {
    c.innerHTML = '';
    c.disabled = false;
    c.classList.remove('win');
    c.setAttribute('aria-label', `第 ${i + 1} 格，空`);
  });
  setStatus('輪到你了，請點選一格。');
  infoEl.textContent = '';
  renderStats();
}

function humanMove(i) {
  if (over || busy || board[i]) return;
  place(i, HUMAN);
  if (checkEnd()) return;
  busy = true;
  setStatus('電腦思考中', true);
  setTimeout(() => {
    nodes = 0;
    const move = bestMove(board);
    place(move, AI);
    infoEl.textContent = `電腦評估了 ${nodes} 種局面（Minimax + Alpha-Beta 剪枝）`;
    busy = false;
    if (!checkEnd()) setStatus('輪到你了。');
  }, 550);
}

function place(i, who) {
  board[i] = who;
  const cell = boardEl.children[i];
  cell.disabled = true;
  cell.setAttribute('aria-label', `第 ${i + 1} 格，${who === 'X' ? '你' : '電腦'}`);
  cell.appendChild(makeMark(who));
}

function checkEnd() {
  const w = winner(board);
  if (w) {
    over = true;
    lockAll();
    showStrike(w.line, w.who);
    w.line.forEach(i => boardEl.children[i].classList.add('win'));
    if (w.who === HUMAN) { stats.win++; setStatus('你贏了！（理論上不會發生）'); }
    else { stats.lose++; setStatus('電腦獲勝，再挑戰一次吧。'); wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake'); }
    saveStats(); renderStats();
    return true;
  }
  if (board.every(Boolean)) {
    over = true;
    stats.draw++; saveStats(); renderStats();
    setStatus('平手。對電腦來說這已是最好的結果。');
    return true;
  }
  return false;
}

/* ===== Minimax（電腦 = 最大化方）===== */
function winner(b) {
  for (const line of LINES) {
    const [a, c, d] = line;
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return { who: b[a], line };
  }
  return null;
}

function minimax(b, depth, isAI, alpha, beta) {
  nodes++;
  const w = winner(b);
  if (w) return w.who === AI ? 10 - depth : depth - 10;
  if (b.every(Boolean)) return 0;

  if (isAI) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) if (!b[i]) {
      b[i] = AI;
      best = Math.max(best, minimax(b, depth + 1, false, alpha, beta));
      b[i] = null;
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) if (!b[i]) {
      b[i] = HUMAN;
      best = Math.min(best, minimax(b, depth + 1, true, alpha, beta));
      b[i] = null;
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  }
}

function bestMove(b) {
  let bestScore = -Infinity, moves = [];
  for (let i = 0; i < 9; i++) if (!b[i]) {
    b[i] = AI;
    const s = minimax(b, 1, false, -Infinity, Infinity);
    b[i] = null;
    if (s > bestScore) { bestScore = s; moves = [i]; }
    else if (s === bestScore) moves.push(i);
  }
  // 同分的最佳解隨機挑一個，讓每局看起來不一樣（仍然不敗）
  return moves[Math.floor(Math.random() * moves.length)];
}

/* ===== 動畫與畫面 ===== */
function makeMark(who) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  if (who === 'X') {
    svg.append(seg('M14 14 L86 86', 'x'), seg('M86 14 L14 86', 'x'));
  } else {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', 50); c.setAttribute('cy', 50); c.setAttribute('r', 38);
    c.setAttribute('pathLength', 1);
    c.setAttribute('class', 'mark o');
    svg.append(c);
  }
  return svg;
}
function seg(d, cls) {
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', d); p.setAttribute('pathLength', 1);
  p.setAttribute('class', 'mark ' + cls);
  return p;
}

function showStrike(line, who) {
  const pt = i => [(i % 3) * 100 + 50, Math.floor(i / 3) * 100 + 50];
  let [x1, y1] = pt(line[0]), [x2, y2] = pt(line[2]);
  // 稍微延伸線條兩端
  const dx = Math.sign(x2 - x1) * 28, dy = Math.sign(y2 - y1) * 28;
  strikeLine.setAttribute('x1', x1 - dx); strikeLine.setAttribute('y1', y1 - dy);
  strikeLine.setAttribute('x2', x2 + dx); strikeLine.setAttribute('y2', y2 + dy);
  strikeEl.className = 'strike show ' + (who === 'X' ? 'x' : 'o');
}

function lockAll() { document.querySelectorAll('.cell').forEach(c => c.disabled = true); }
function setStatus(t, thinking = false) {
  statusEl.textContent = t;
  statusEl.classList.toggle('thinking', thinking);
}
function renderStats() {
  $('sWin').textContent = stats.win; $('sDraw').textContent = stats.draw; $('sLose').textContent = stats.lose;
}
function loadStats() {
  try { return JSON.parse(localStorage.getItem('hw06-ttt')) || {win:0, draw:0, lose:0}; }
  catch { return {win:0, draw:0, lose:0}; }
}
function saveStats() { try { localStorage.setItem('hw06-ttt', JSON.stringify(stats)); } catch {} }
