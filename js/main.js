function nextPage(page){
  window.location.href = page;
}

/* ================= FIREWORK SYSTEM ================= */

let fwCanvas, fwCtx;
let fwParticles = [];
let fwStarted = false;
let blastInterval;

function startFullFireworks(){
  if(fwStarted) return;
  fwStarted = true;

  fwCanvas = document.getElementById("fireworksCanvas");
  if(!fwCanvas){
    console.error("Fireworks canvas not found");
    return;
  }

  fwCtx = fwCanvas.getContext("2d");

  function resize(){
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function createBlast(){
    const x = Math.random() * fwCanvas.width;
    const y = Math.random() * fwCanvas.height * 0.6;

    for(let i=0;i<80;i++){
      fwParticles.push({
        x,
        y,
        vx:(Math.random()-0.5)*7,
        vy:(Math.random()-0.5)*7,
        life:70,
        color:`hsl(${Math.random()*360},100%,60%)`
      });
    }
  }

  function animate(){
    fwCtx.clearRect(0,0,fwCanvas.width,fwCanvas.height);

    fwParticles.forEach((p,i)=>{
      p.x += p.vx;
      p.y += p.vy;
      p.life--;

      fwCtx.beginPath();
      fwCtx.arc(p.x,p.y,2,0,Math.PI*2);
      fwCtx.fillStyle=p.color;
      fwCtx.fill();

      if(p.life<=0) fwParticles.splice(i,1);
    });

    requestAnimationFrame(animate);
  }

  // initial blasts
  for(let i=0;i<4;i++){
    setTimeout(createBlast, i*350);
  }

  blastInterval = setInterval(createBlast, 1000);

  animate();
}

/* ================= GIFT ================= */

function openGift(){
  const gift = document.querySelector(".gift-3d");
  const text = document.getElementById("giftText");
  const hint = document.querySelector(".tap-text");
  const sound = document.getElementById("openSound");

  gift.classList.add("open");
  hint.style.display="none";
  sound.play();

  startFullFireworks();

  text.innerText = "This gift is filled with love, memories & us 💖";

  setTimeout(()=>{
    clearInterval(blastInterval);
    window.location.href="memories.html";
  },3500);
}
