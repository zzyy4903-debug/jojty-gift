const CONFIG = {
  introTitle: "Happy New Year, My Love",
  introSub: "Every moment with you is my sweetest memory.",
  slides: [
    {
      text: "As long as you're smiling, I'm happy. Stay happy, my rose.",
      a: "assets/photo1.jpg",
      b: "assets/photo2.jpg"
    },
    {
      text: "Every day that passes with us together, my love and devotion for you grow even deeper.",
      a: "assets/photo3.jpg",
      b: "assets/photo4.jpg"
    },
    {
      text: "Your presence turns any ordinary moment into an unforgettable memory.",
      a: "assets/photo5.jpg",
      b: "assets/photo6.jpg"
    },
    {
      text: "Your elegance stops the moment, and your eyse hold my world",
      a: "assets/photo7.jpg",
      b: "assets/photo8.jpg"
    }
  ],
  heartPhotos: [
    "assets/photo1.jpg",
    "assets/photo2.jpg",
    "assets/photo3.jpg",
    "assets/photo4.jpg",
    "assets/photo5.jpg",
    "assets/photo6.jpg",
    "assets/photo7.jpg",
    "assets/photo8.jpg"
  ],
  matrixChars: "0123456789ABCDEF\u2665\u2605",
  matrixColor: "#ff4fa3",
  heartCount: 48
};
let currentSlide = 0;
let musicPlaying = false;
const scenes = {
  start: document.getElementById("scene-start"),
  intro: document.getElementById("scene-intro"),
  envelope: document.getElementById("scene-envelope"),
  slides: document.getElementById("scene-slides"),
  heart: document.getElementById("scene-heart")
};

const matrixCanvas = document.getElementById("matrixCanvas");
const starCanvas = document.getElementById("starCanvas");

function setSkyMode(mode) {
  if (!matrixCanvas || !starCanvas) return;
  if (mode === "stars") {
    starCanvas.classList.remove("hidden-canvas");
    matrixCanvas.classList.add("hidden-canvas");
  } else{
    matrixCanvas.classList.remove("hidden-canvas");
    starCanvas.classList.add("hidden-canvas");
  }
}

function syncSkyWithScene(sceneId) {
  const starScenes = ["envelope", "slides", "heart"];
  setSkyMode(starScenes.includes(sceneId) ? "stars" : "matrix");
}
function showScene(name) {
  Object.values(scenes).forEach(s => {
    if(s) s.classList.remove("active");
  });

  if (scenes[name]) {
    scenes[name].classList.add("active");
  }
  syncSkyWithScene(name);
}
function attachFallback(img) {
  img.onerror = () => {
    img.style.background = "linear-gradient(135deg, #ff4fa3, #5c1946)";
  };
}
function startMatrix() {
  const canvas = document.getElementById("matrixCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
 resize();
 window.addEventListener("resize", resize);

 const fontSize = 16;
 let columns = Math.floor(canvas.width / fontSize);
 let drops = Array(columns).fill(1);

 window.addEventListener("resize", () => {
  columns = Math.floor(canvas.width / fontSize);
  drops = Array(columns).fill(1);
 });

 setInterval(() => {
  ctx.fillStyle = "rgba(7, 5, 12, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = CONFIG.matrixColor;
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = CONFIG.matrixChars[Math.floor(Math.random() * CONFIG.matrixChars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
   drops[i]++;  
  }
 }, 45);
}

  function startStars() {
    if (!starCanvas) return;
    const ctx = starCanvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      starCanvas.width = Math.floor(width * dpr);
      starCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(180, Math.max(70, Math.floor((width * height) / 9000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() *  2.5 + 1.5,
        alpha: Math.random() * 0.75 + 0.2,
        twinkle: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? -1 : 1),
        speedY: Math.random() *  0.18 + 0.04
      }));
    }

    resize();
    window.addEventListener("resize", resize);
    draw();

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.alpha += s.twinkle;
        if (s.alpha <= 0.15 || s.alpha >= 0.95) s.twinkle *= -1;

        s.y -= s.speedY;
        if(s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, " + Math.max(0.6, s.alpha).toFixed(2) + ")";
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
  }
  startStars();

function typeIntro() {
  const titleEl = document.getElementById("introTitle");
  const subEl = document.getElementById("introSub");
  const btn = document.getElementById("openCardBtn");
  titleEl.textContent = CONFIG.introTitle;
  subEl.textContent = "";
  btn.classList.add("hidden");
  let i = 0;
  const timer = setInterval(() => {
    subEl.textContent += CONFIG.introSub[i];
    i++;
    if (i >= CONFIG.introSub.length) {
      clearInterval(timer);
      btn.classList.remove("hidden");
    }
  }, 45);
}
function renderSlide() {
  const slide = CONFIG.slides[currentSlide];
  const imgA = document.getElementById("photoA");
  const imgB = document.getElementById("photoB");
  document.getElementById("slideText").textContent = slide.text;
  imgA.src = slide.a;
  imgB.src = slide.b;
  attachFallback(imgA);
  attachFallback(imgB);
  document.getElementById("slideCounter").textContent = `${currentSlide + 1} / ${CONFIG.slides.length}`;
  document.getElementById("nextBtn").textContent =
    currentSlide === CONFIG.slides.length - 1 ? "See Heart \u2665" : "Next";
}
function buildHeartCollage() {
  const stage = document.getElementById("heartStage");
  stage.innerHTML = "";
  const outline = document.createElement("div");
  outline.className = "heart-outline";
  stage.appendChild(outline);
  const photos = CONFIG.heartPhotos.length ? CONFIG.heartPhotos : ["assets/photo1.jpg"];
  const total = Math.max(CONFIG.heartCount, photos.length);
  const w = stage.clientWidth || 360;
  const h = stage.clientHeight || 340;
  const cx = w / 2;
  const cy = h * 0.48;
  const baseScale = Math.min(w, h) / 36;
    const outerCount = Math.max(12, Math.round(total * 0.8));
  const innerCount = Math.max(0, total - outerCount);
  let photoIndex = 0;
  for (let i = 0; i < outerCount; i++) {
    const t = (i / outerCount) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    const img = document.createElement("img");
    img.className = "heart-photo";
    img.alt = "Heart memory";
    img.src = photos[photoIndex % photos.length];
    photoIndex++;
    attachFallback(img);
    img.style.left = `${cx}px`;
    img.style.top = `${cy - 18}px`;
    stage.appendChild(img);
    requestAnimationFrame(() => {
      setTimeout(() => {
        img.style.left = `${cx + hx * baseScale}px`;
        img.style.top = `${cy + hy * baseScale}px`;
        img.classList.add("placed");
      }, i *100);
    });
  }
 
  const floatingSpots = [
    { x: 0.14, y: 0.22, delay: "0s" },
    { x: 0.86, y: 0.24, delay: "0.6s" },
    { x: 0.5, y: 0.92, delay: "1.1s" },
    { x: 0.2, y: 0.78, delay: "1.5s" },
    { x: 0.82, y: 0.76, delay: "0.9s" }
  ];
  floatingSpots.forEach((spot) => {
    const hEl = document.createElement("div");
    hEl.className = "floating-heart";
    hEl.textContent = "\u2665";
    hEl.style.left = `${w * spot.x}px`;
    hEl.style.top = `${h * spot.y}px`;
    hEl.style.animationDelay = spot.delay;
    stage.appendChild(hEl);
  });
  }
const bgMusic = document.getElementById("bgMusic");
const audioBtn = document.getElementById("audioBtn");
audioBtn.addEventListener("click", () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicPlaying = false;
    audioBtn.style.opacity = "0.55";
  } else {
    bgMusic.play().catch(() => {});
    musicPlaying = true;
    audioBtn.style.opacity = "1";
  }
});
document.getElementById("startBtn").addEventListener("click", () => {
  bgMusic.play().then(() => {
    musicPlaying = true;
  }).catch(() => {});
  showScene("intro");
  typeIntro();
});
document.getElementById("openCardBtn").addEventListener("click", () => {
  showScene("envelope");
});
document.getElementById("envelope").addEventListener("click", () => {
  const env = document.getElementById("envelope");
  env.classList.add("open");
  setTimeout(() => {
    currentSlide = 0;
    renderSlide();
    showScene("slides");
    env.classList.remove("open");
  }, 650);
});
document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentSlide > 0) {
    currentSlide--;
    renderSlide();
  }
});
document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentSlide < CONFIG.slides.length - 1) {
    currentSlide++;
    renderSlide();
  } else {
    showScene("heart");
    setTimeout(buildHeartCollage, 120);
  }
});
document.getElementById("restartBtn").addEventListener("click", () => {
  showScene("start");
});
startMatrix();

// ===== Floating Hearts Canvas (#heartsCanvas) =====
let heartsLoopId = null;
let heartsRunning = false;
let heartsResizeBound = false;
function resizeHeartsCanvas() {
  const canvas = document.getElementById("heartsCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function startFloatingHearts() {
  if (heartsRunning) return;
  let canvas = document.getElementById("heartsCanvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "heartsCanvas";
    document.body.appendChild(canvas);
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  heartsRunning = true;
  canvas.classList.remove("hidden-canvas");
  canvas.classList.add("active-hearts");
  resizeHeartsCanvas();
  if (!heartsResizeBound) {
    window.addEventListener("resize", resizeHeartsCanvas);
    heartsResizeBound = true;
  }
  function createHeart(initial = false) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    return {
      x: Math.random() * width,
      y: initial ? Math.random() * height : height + Math.random() * 60 + 20,
      size: Math.random() * 9 + 7,
      speedY: Math.random() * 1.1 + 0.7,
      swayAmp: Math.random() * 18 + 8,
      swaySpeed: Math.random() * 0.025 + 0.015,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.45 + 0.35,
      hue: Math.random() < 0.5 ? "255, 130, 210" : "255, 190, 235"
    };
  }
    const hearts = Array.from({ length: 15 }, () => createHeart(true));
  function drawHeartShape(x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = `rgb(${color})`;
    ctx.beginPath();
    const s = size * 0.5;
    ctx.moveTo(0, s * 0.6);
    ctx.bezierCurveTo(-s * 1.4, -s * 0.6, -s * 1.8, -s * 1.9, -s * 0.7, -s * 2.1);
    ctx.bezierCurveTo(-s * 0.2, -s * 2.2, 0, -s * 1.6, 0, -s * 1.3);
    ctx.bezierCurveTo(0, -s * 1.6, s * 0.2, -s * 2.2, s * 0.7, -s * 2.1);
    ctx.bezierCurveTo(s * 1.8, -s * 1.9, s * 1.4, -s * 0.6, 0, s * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function loop() {
    if (!heartsRunning) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    ctx.clearRect(0, 0, width, height);
    for (const h of hearts) {
      h.y -= h.speedY;
      h.phase += h.swaySpeed;
      const swayX = Math.sin(h.phase) * h.swayAmp;
      const fadeTop = h.y < 120 ? Math.max(0, h.y / 120) : 1;
      drawHeartShape(h.x + swayX, h.y, h.size, h.hue, h.alpha * fadeTop);
      if (h.y < -30) {
        Object.assign(h, createHeart(false));
      }
    }
    heartsLoopId = requestAnimationFrame(loop);
  }
  loop();
}
function stopFloatingHearts() {
  heartsRunning = false;
  if (heartsLoopId) {
    cancelAnimationFrame(heartsLoopId);
    heartsLoopId = null;
  }
  const canvas = document.getElementById("heartsCanvas");
  if (canvas) {
    canvas.classList.remove("active-hearts");
    canvas.classList.add("hidden-canvas");
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
// ===== Intro Sequence (3 -> 2 -> 1 -> HAPPY NEW YEAR TO GOGTY -> Heart -> Slides) =====
const startBtnEl = document.getElementById("startBtn");
const introStageEl = document.getElementById("introStage");
let introTimerId = null;
let introPlaying = false;
const introSteps = [
  { type: "text", content: "3", duration: 1350 },
  { type: "text", content: "2", duration: 1350},
  { type: "text", content: "1", duration: 1350},
  { type: "text", content: "HAPPY", duration: 1250 },
  { type: "text", content: "NEW", duration: 1250 },
  { type: "text", content: "YEAR", duration: 1250 },
  { type: "text", content: "TO", duration: 1150 },
  { type: "text", content: "GOGTY", duration: 1650 },
  { type: "heart", content: "❤", duration: 1850 }
];
function activateScene(sceneId) {
  document.querySelectorAll(".scene").forEach((sec) => {
    sec.classList.toggle("active", sec.id === sceneId);
  });
  if (typeof syncSkyWithScene === "function") {
    syncSkyWithScene(sceneId);
  } else if (typeof setSkyMode === "function") {
    setSkyMode(sceneId === "scene-slides" || sceneId === "scene-heart" ? "stars" : "matrix");
  }
  if (sceneId === "scene-heart") {
    startFloatingHearts();
  } else {
    stopFloatingHearts();
  }
}
function playIntroSequence() {
  if (introPlaying || !introStageEl) return;
  introPlaying = true;
  if (introTimerId) {
    clearTimeout(introTimerId);
    introTimerId = null;
  }
  activateScene("scene-intro");
  introStageEl.classList.remove("hidden");
  introStageEl.innerHTML = "";
  let index = 0;
  function nextStep() {
    if (index >= introSteps.length) {
      introStageEl.classList.add("hidden");
      introStageEl.innerHTML = "";
      introPlaying = false;
      activateScene("scene-slides");
      return;
    }
       const step = introSteps[index];
    introStageEl.innerHTML =
      step.type === "heart"
        ? `<div class="intro-heart">${step.content}</div>`
        : `<div class="intro-text">${step.content}</div>`;
    index++;
    introTimerId = setTimeout(nextStep, step.duration);
  }
  nextStep();
}
if (startBtnEl) {
  startBtnEl.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    playIntroSequence();
  }, true);
}
// ===== Mobile Touch Swipe for #scene-slides =====
const slidesSceneEl = document.getElementById("scene-slides");
let touchStartX = 0;
let touchStartY = 0;
if (slidesSceneEl) {
  slidesSceneEl.addEventListener("touchstart", (e) => {
    const t = e.changedTouches[0];
    touchStartX = t.screenX;
    touchStartY = t.screenY;
  }, { passive: true });
  slidesSceneEl.addEventListener("touchend", (e) => {
    const t = e.changedTouches[0];
    const diffX = touchStartX - t.screenX;
    const diffY = touchStartY - t.screenY;
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        if (typeof nextSlide === "function") nextSlide();
        else document.getElementById("nextBtn")?.click();
      } else {
        if (typeof prevSlide === "function") prevSlide();
        else document.getElementById("prevBtn")?.click();
      }
    }
  }, { passive: true });
}