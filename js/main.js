
const BIRTHDAY = new Date(2026, 9, 3, 20, 0, 0);

function updateCountdown() {
  const now = new Date();
  const diff = BIRTHDAY - now;
  
  if (diff <= 0) {
    document.getElementById('days').innerText = '00';
    document.getElementById('hours').innerText = '00';
    document.getElementById('minutes').innerText = '00';
    document.getElementById('seconds').innerText = '00';
    
   
    const countdownSection = document.querySelector('.countdown-section');
    if (countdownSection) {
      const msg = document.createElement('div');
      msg.style.textAlign = 'center';
      msg.style.marginTop = '20px';
      msg.style.fontSize = '1.2rem';
      msg.style.fontWeight = 'bold';
      msg.style.color = 'var(--roxo-destaque)';
      msg.innerHTML = '🎉 HOJE É O DIA! FESTA COMEÇA AGORA! 🎉';
      if (!document.querySelector('.hoje-msg')) {
        msg.className = 'hoje-msg';
        countdownSection.parentNode.insertBefore(msg, countdownSection.nextSibling);
      }
    }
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