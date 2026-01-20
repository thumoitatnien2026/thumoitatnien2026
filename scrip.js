const envelope = document.getElementById("envelope");
const content = document.getElementById("content");
const music = document.getElementById("bgMusic");

/* ===== PHÁO HOA ===== */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let particles = [];
let fireworksActive = false;

function random(min, max){
  return Math.random() * (max - min) + min;
}

function createFirework(){
  const x = random(100, canvas.width - 100);
  const y = random(80, canvas.height / 2);

  const colors = ["#ffd700", "#ff4d4d", "#ffcc00", "#ff9933"];

  for(let i = 0; i < 40; i++){
    particles.push({
      x,
      y,
      radius: random(1.5, 3),
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: random(0, Math.PI * 2),
      speed: random(1, 4),
      life: 60
    });
  }
}

function updateFireworks(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.life--;
    p.radius *= 0.97;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    if(p.life <= 0){
      particles.splice(i, 1);
    }
  });

  if(fireworksActive){
    requestAnimationFrame(updateFireworks);
  }
}

/* ===== MỞ THƯ ===== */
document.querySelector(".env-center").onclick = () => {
  envelope.classList.add("open");

  // bật pháo hoa
  fireworksActive = true;
  updateFireworks();

  const fireInterval = setInterval(createFirework, 400);

  // sau khi hiệu ứng xong
  setTimeout(()=>{
    clearInterval(fireInterval);
    fireworksActive = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    envelope.style.display = "none";
    content.classList.remove("hidden");
  }, 500);
};

