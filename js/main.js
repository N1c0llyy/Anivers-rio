// ====================
// CONTAGEM REGRESSIVA
// ====================
const BIRTHDAY = new Date(2025, 4, 10, 20, 0, 0);

function updateCountdown() {
  const now = new Date();
  const diff = BIRTHDAY - now;
  
  if (diff <= 0) {
    document.getElementById('days').innerText = '00';
    document.getElementById('hours').innerText = '00';
    document.getElementById('minutes').innerText = '00';
    document.getElementById('seconds').innerText = '00';
    return;
  }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  
  document.getElementById('days').innerText = days < 10 ? '0' + days : days;
  document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
  document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
  document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ====================
// GALERIA - ADICIONAR FOTOS DINAMICAMENTE
// ====================
let fotoCount = 4; // já temos 4 fotos iniciais

const galeriaGrid = document.getElementById('galeriaGrid');
const addFotoBtn = document.getElementById('addFotoBtn');

const legendasSugeridas = [
  '"momento especial"', '"só os amigos"', '"aquele clique"', '"memória boa"',
  '"felicidade pura"', '"pra recordar"', '"sorriso sincero"', '"dia perfeito"'
];

function adicionarNovaFoto() {
  const novaFoto = document.createElement('div');
  novaFoto.className = 'foto-card';
  
  const legendaIndex = fotoCount % legendasSugeridas.length;
  const legenda = legendasSugeridas[legendaIndex];
  
  novaFoto.innerHTML = `
    <div class="foto-placeholder">
      <i class="fas fa-plus-circle"></i>
      <span>nova memória ✨</span>
    </div>
    <div class="foto-legenda">${legenda}</div>
  `;
  
  // efeito de clique para "simular" troca de foto
  const placeholder = novaFoto.querySelector('.foto-placeholder');
  placeholder.style.cursor = 'pointer';
  placeholder.addEventListener('click', () => {
    const novaLegenda = prompt('escreve uma legenda pra essa foto:', legenda);
    if (novaLegenda) {
      novaFoto.querySelector('.foto-legenda').innerText = novaLegenda;
    }
    placeholder.innerHTML = '<i class="fas fa-camera"></i><span>foto sua aqui 💜</span>';
  });
  
  galeriaGrid.appendChild(novaFoto);
  fotoCount++;
  
  // feedback suave
  const msg = document.createElement('div');
  msg.style.position = 'fixed';
  msg.style.bottom = '20px';
  msg.style.right = '20px';
  msg.style.background = 'var(--roxo-medio)';
  msg.style.color = 'white';
  msg.style.padding = '8px 16px';
  msg.style.borderRadius = '40px';
  msg.style.fontSize = '0.8rem';
  msg.style.zIndex = '1000';
  msg.innerText = '✨ nova memória adicionada!';
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 2000);
}

if (addFotoBtn) {
  addFotoBtn.addEventListener('click', adicionarNovaFoto);
}

// Inicializa com clique nos placeholders existentes
document.querySelectorAll('.foto-placeholder').forEach(placeholder => {
  placeholder.addEventListener('click', function() {
    const legendaElement = this.closest('.foto-card')?.querySelector('.foto-legenda');
    const nova = prompt('escreve uma legenda pra essa foto:', legendaElement?.innerText || 'momento especial');
    if (nova && legendaElement) {
      legendaElement.innerText = nova;
    }
    this.innerHTML = '<i class="fas fa-camera"></i><span>foto sua aqui 💜</span>';
  });
});

// ====================
// FORMULÁRIO RSVP
// ====================
const form = document.getElementById('rsvpForm');
const feedback = document.getElementById('formFeedback');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    
    if (!nome || !email) {
      feedback.style.color = '#b8738a';
      feedback.innerHTML = '💜 ah, coloca teu nome e email pra eu saber quem é você!';
      return;
    }
    
    const acompanhantes = document.getElementById('acompanhantes')?.options[document.getElementById('acompanhantes').selectedIndex]?.text;
    
    feedback.style.color = '#7c3a5c';
    feedback.innerHTML = `✨ obrigado, ${nome}! já tô feliz sabendo que você vem ${acompanhantes ? `(${acompanhantes})` : ''}. te aguardo com um abraço! ✨`;
    
    // limpa alguns campos
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    if (document.getElementById('obs')) document.getElementById('obs').value = '';
    
    setTimeout(() => {
      if (feedback.innerHTML.includes('obrigado')) feedback.innerHTML = '';
    }, 5000);
  });
}

// ====================
// SCROLL SUAVE
// ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ====================
// MAPA RESPONSIVO
// ====================
function ajustarMapa() {
  const mapa = document.querySelector('.mapa-placeholder iframe');
  if (mapa && window.innerWidth < 768) {
    mapa.style.height = '250px';
  } else if (mapa) {
    mapa.style.height = '100%';
  }
}
window.addEventListener('resize', ajustarMapa);
ajustarMapa();

console.log('🎉 página carregada com carinho!');