// === Script otimizado para Portfolio ===

document.addEventListener('DOMContentLoaded', () => {
  // === tsParticles ===
  tsParticles.load('tsparticules', {
    fpsLimit: 60,
    particles: {
      number: { value: 40 },
      color: { value: '#06b6d4' },
      shape: { type: 'circle' },
      opacity: { value: 0.12 },
      size: { value: { min: 1, max: 4 } },
      move: { enable: true, speed: 0.7, outModes: 'bounce' },
      links: { enable: true, distance: 120, color: '#0ea5a4', opacity: 0.6, width: 1 }
    },
    interactivity: {
      events: { onHover: { enable: true, mode: 'repulse' } }
    }
  });

  // === Estrelas e Parallax Hero ===
  const hero = document.querySelector('.hero');
  const heroContent = hero.querySelector('.hero-content');

  const starsContainer = document.createElement('div');
  starsContainer.className = 'stars';
  hero.appendChild(starsContainer);

  for (let i = 0; i < 60; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.animationDuration = 3 + Math.random() * 5 + 's';
    star.style.animationDelay = Math.random() * 5 + 's';
    starsContainer.appendChild(star);
  }

  window.addEventListener('scroll', () => {
    requestAnimationFrame(() => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      hero.style.backgroundPositionY = -(scrollTop * 0.3) + 'px';
      heroContent.style.transform = `translateY(${scrollTop * 0.2}px)`;
    });
  });

  // === Inicializar módulos ===
  initTicTacToe();
  window.showApp = showApp;
  window.BuscarCep = BuscarCep;
  loadGithubData('Onichan286');
});

// === Jogo da Velha ===
function initTicTacToe() {
  const boardElement = document.getElementById('board');
  const statusElement = document.getElementById('status');
  let board = [['', '', ''], ['', '', ''], ['', '', '']];
  let gameOver = false;

  boardElement.innerHTML = '';

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', onCellClick);
    boardElement.appendChild(cell);
  }

  function onCellClick(e) {
    if (gameOver) return;
    const index = e.target.dataset.index;
    const row = Math.floor(index / 3);
    const col = index % 3;
    if (board[row][col] !== '') return;

    board[row][col] = 'X';
    e.target.textContent = 'X';
    e.target.classList.add('taken');

    if (checkWinner('X')) return endGame('Você venceu!');
    if (getEmptyCells().length === 0) return endGame('Empate!');

    e.target.style.pointerEvents = 'none';
    setTimeout(machinePlay, 500);
  }

  function machinePlay() {
    const move = getBestMove();
    if (!move) return;
    const [row, col] = move;
    board[row][col] = 'O';
    const cellIndex = row * 3 + col;
    const cell = document.querySelector(`.cell[data-index='${cellIndex}']`);
    cell.textContent = 'O';
    cell.classList.add('taken');
    cell.style.pointerEvents = 'none';

    if (checkWinner('O')) return endGame('A máquina venceu!');
    if (getEmptyCells().length === 0) return endGame('Empate!');
  }

  function checkWinner(player) {
    for (let i = 0; i < 3; i++) {
      if (board[i][0] === player && board[i][1] === player && board[i][2] === player) return true;
      if (board[0][i] === player && board[1][i] === player && board[2][i] === player) return true;
    }
    if (board[0][0] === player && board[1][1] === player && board[2][2] === player) return true;
    if (board[0][2] === player && board[1][1] === player && board[2][0] === player) return true;
    return false;
  }

  function getEmptyCells() {
    const empty = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (board[r][c] === '') empty.push([r, c]);
      }
    }
    return empty;
  }

  function simulateMove(player, r, c) {
    board[r][c] = player;
    const win = checkWinner(player);
    board[r][c] = '';
    return win;
  }

  function getBestMove() {
    const empty = getEmptyCells();
    for (const [r, c] of empty) if (simulateMove('O', r, c)) return [r, c];
    for (const [r, c] of empty) if (simulateMove('X', r, c)) return [r, c];
    return empty.length > 0 ? empty[Math.floor(Math.random() * empty.length)] : null;
  }

  function endGame(msg) {
    statusElement.textContent = msg;
    gameOver = true;
  }

  document.getElementById('resetBtn').addEventListener('click', () => {
    board = [['', '', ''], ['', '', ''], ['', '', '']];
    gameOver = false;
    statusElement.textContent = '';
    document.querySelectorAll('.cell').forEach(c => { c.textContent = ''; c.classList.remove('taken'); c.style.pointerEvents = 'auto'; });
  });
}

// === Buscar CEP ===
async function BuscarCep() {
  const cep = document.getElementById('cep').value.trim();
  if (!/^[0-9]{8}$/.test(cep)) return alert('Digite um CEP válido de 8 números');
  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await res.json();
    if (data.erro) return alert('CEP não encontrado');
    ['logradouro', 'bairro', 'cidade', 'estado'].forEach(field => {
      document.getElementById(field).value = data[field === 'estado' ? 'uf' : field] || '';
    });
  } catch (err) { console.error(err); alert('Erro ao buscar CEP'); }
}

// === Apps ===
function showApp(app) {
  document.querySelectorAll('.app-content').forEach(div => { div.classList.remove('active'); div.style.display = 'none'; });
  const selected = document.getElementById(`app-${app}`);
  selected.classList.add('active');
  selected.style.display = 'block';
}

async function loadGithubData(username) {
  // Mostrar mensagem de carregando
  const canvas = document.getElementById("myChart");
  let loading = document.getElementById("loadingMsg");
  if (!loading) {
    loading = document.createElement("p");
    loading.id = "loadingMsg";
    loading.textContent = "Carregando dados do GitHub...";
    loading.style.color = "#0ff";
    loading.style.textAlign = "center";
    loading.style.margin = "20px 0";
    canvas.parentNode.insertBefore(loading, canvas);
  }
  loading.style.display = "block";

  // Labels e contributions fictícios para manter o gráfico original
  const labels = ['JavaScript', 'HTML', 'CSS', 'Python', 'C++'];
  const contributions = {
    'JavaScript': { lines: 1500, contributions: 50, bestResult: 200 },
    'HTML': { lines: 1200, contributions: 40, bestResult: 150 },
    'CSS': { lines: 800, contributions: 30, bestResult: 100 },
    'Python': { lines: 600, contributions: 20, bestResult: 80 },
    'C++': { lines: 400, contributions: 10, bestResult: 60 }
  };

  loading.style.display = "none";

  const ctx = canvas.getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        { label: 'Linhas de Código', data: labels.map(l=>contributions[l].lines), backgroundColor:'rgba(0,255,234,0.8)', borderRadius:6 },
        { label: 'Contribuições', data: labels.map(l=>contributions[l].contributions), backgroundColor:'rgba(255,99,132,0.8)', borderRadius:6 },
        { label: 'Melhor Resultado', data: labels.map(l=>contributions[l].bestResult), backgroundColor:'rgba(54,162,235,0.8)', borderRadius:6 }
      ]
    },
    options:{
      responsive:true,
      maintainAspectRatio:true,
      plugins:{tooltip:{backgroundColor:'rgba(0,0,0,0.7)',titleColor:'#fff',bodyColor:'#fff'},legend:{labels:{color:'#fff'}}},
      scales:{
        y:{ticks:{color:'#fff'},grid:{color:'#444'}},
        x:{ticks:{color:'#fff'},grid:{color:'#444'}}
      }
    }
  });
}

// Carregar gráfico com dados fictícios
loadGithubData('Onichan286');

  AOS.init({
  duration: 1500,
  once: false,
  mirror: true,
  easing: 'ease-in-out-cubic' // suaviza a animação
});


// === Script de validação com Toastify ===

function Enviado(e) {
  // Previne envio imediato do formulário
  if (e) e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("orcamento").value.trim();
  const mensagem = document.querySelector("textarea").value.trim();

  // Validação
  if (!nome || !email || !mensagem) {
    Toastify({
      text: "⚠️ Preencha todos os campos antes de enviar!",
      duration: 4000,
      gravity: "top",
      position: "right",
      backgroundColor: "linear-gradient(to right, #ef4444, #dc2626)",
      close: true,
    }).showToast();
    return false;
  }

  // Validação simples de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    Toastify({
      text: "📧 Digite um email válido!",
      duration: 4000,
      gravity: "top",
      position: "right",
      backgroundColor: "linear-gradient(to right, #f59e0b, #d97706)",
      close: true,
    }).showToast();
    return false;
  }

  // Se passou na validação
  Toastify({
    text: "📩 Mensagem enviada com sucesso!",
    duration: 4000,
    gravity: "top",
    position: "right",
    backgroundColor: "linear-gradient(to right, #06b6d4, #0ea5e9)",
    close: true,
  }).showToast();

  // Envia formulário após validar
  e.target.closest("form").submit();
}

function sansSpinAnimation() {
  const hero = document.querySelector('.hero');

  const sans = document.createElement('img');
  sans.src = 'sansss.png'; // Coloque seu PNG do Sans AQUI
  sans.className = 'sans-spin';
  sans.style.position = 'absolute';
  sans.style.width = '80px';
  sans.style.top = '50%';
  sans.style.left = '50%';
  sans.style.transform = 'translate(-50%, -50%) rotate(0deg)';
  hero.appendChild(sans);

  let angle = 0;
  const speed = 10;       // intervalo menor = animação mais suave e rápida
  const moveSpeed = 25;   // movimento mais rápido
  let directionX = Math.random() > 0.5 ? 1 : -1;
  let directionY = Math.random() > 0.5 ? 1 : -1;

  const interval = setInterval(() => {
    // Rotação mais rápida
    angle += 30; 
    sans.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

    // Movimento mais rápido
    let top = parseFloat(sans.style.top);
    let left = parseFloat(sans.style.left);

    top += moveSpeed * directionY;
    left += moveSpeed * directionX;

    // Rebote nas bordas
    if (top < 0 || top > hero.offsetHeight - 80) directionY *= -1;
    if (left < 0 || left > hero.offsetWidth - 80) directionX *= -1;

    sans.style.top = top + 'px';
    sans.style.left = left + 'px';
  }, speed);

  // Remove a animação após 5 segundos
  setTimeout(() => {
    clearInterval(interval);
    sans.remove();
  }, 5000);
}

// Conectar ao botão Explorar
const explorarBtn = document.querySelector('.hero-content .btn');
explorarBtn.addEventListener('click', () => {
  sansSpinAnimation();
  window.location.href = '#about'; // mantém a âncora normal
});

// Detecta tentativa de fechar a aba
window.addEventListener('beforeunload', (e) => {
  e.preventDefault(); // necessário em alguns navegadores
  e.returnValue = ''; // padrão para mostrar aviso

  // Mostra o Game Over visual
  showGameOver();

  // Bloqueia saída imediata
  return '';
});

function showGameOver() {
  // Checa se já existe
  if (document.getElementById('gameOverOverlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'gameOverOverlay';
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'black';
  overlay.style.display = 'flex';
  overlay.style.flexDirection = 'column';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = '9999';

  // Imagem Game Over
  const img = document.createElement('img');
  img.src = 'https://static.wikia.nocookie.net/undertale/images/4/4d/Gameover.png/revision/latest?cb=20180405014136&path-prefix=pt-br';
  img.style.width = '50%';
  img.style.maxWidth = '400px';
  img.style.animation = 'gameOverBlink 1s infinite';
  overlay.appendChild(img);

  // Botão para realmente sair
  const btn = document.createElement('button');
  btn.textContent = 'Sair mesmo assim';
  btn.style.marginTop = '20px';
  btn.style.padding = '12px 30px';
  btn.style.fontSize = '16px';
  btn.style.fontWeight = 'bold';
  btn.style.cursor = 'pointer';
  btn.style.border = '2px solid #fff';
  btn.style.backgroundColor = 'red';
  btn.style.color = '#fff';
  btn.style.borderRadius = '8px';
  btn.addEventListener('click', () => {
    overlay.remove();
    window.removeEventListener('beforeunload', beforeUnloadHandler);
    window.close(); // Tenta fechar a aba
  });
  overlay.appendChild(btn);

  document.body.appendChild(overlay);

  // Animação piscar
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes gameOverBlink {
      0%, 50%, 100% { opacity: 1; }
      25%, 75% { opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// Guarda handler pra poder remover depois
function beforeUnloadHandler(e) {
  e.preventDefault();
  e.returnValue = '';
}
window.addEventListener('beforeunload', beforeUnloadHandler);
