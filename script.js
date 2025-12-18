document.getElementById("accessBtn").addEventListener("click", showLetter);

function showLetter() {
  const name = document.getElementById('name').value.trim();
  const roll = document.getElementById('roll').value.trim();

  if (!name || !roll) {
    alert('Name and Roll Number required');
    return;
  }

  document.getElementById('loginBox').style.display = 'none';
  document.getElementById('letterBox').style.display = 'block';

  const message =
`Dear ${name},

Welcome to the WYTU IT family.

You are officially invited to the IT Fresher Welcome Event.

Event Details:
- Date  : 22 December 2025 (Monday)
- Time  : 10:00 AM
- Venue : WYTU Campus

Come with your smiles, curiosity, and energy.
Don’t worry if you feel shy—everyone here started the same way.
We’re looking forward to welcoming you, sharing 
experiences, and making great memories together.
Once again, welcome to the IT department.
Your journey in technology starts here, and we’re happy to walk it with you.
See you there!

Best regards,

-- Senior IT Students, WYTU`;

  typeEffect(message);
}

function typeEffect(text) {
  const box = document.getElementById('typingText');
  let i = 0;
  box.innerHTML = '';

  const timer = setInterval(() => {
    box.innerHTML += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(timer);
  }, 35);
}

/* Matrix binary rain */
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const chars = '01';
const fontSize = 14;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#00ffcc';
  ctx.font = fontSize + 'px Consolas';

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(drawMatrix, 50);
