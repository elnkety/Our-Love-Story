
const starsContainer = document.getElementById("stars");
let heartsContainer = document.getElementById("floatingHearts");
const introMusic = document.getElementById("introMusic");
const musicNotice = document.getElementById("musicNotice");

const INTRO_START = 110;
const INTRO_END = 155;

// إنشاء حاوية القلوب تلقائيًا لو مش موجودة في الصفحة
if (!heartsContainer) {
  heartsContainer = document.createElement("div");
  heartsContainer.id = "floatingHearts";
  document.body.appendChild(heartsContainer);
}

function createStars() {
  if (!starsContainer) return;

  starsContainer.innerHTML = "";

  const count = window.innerWidth < 600 ? 45 : 85;

  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.setProperty("--duration", (2 + Math.random() * 4) + "s");
    star.style.animationDelay = Math.random() * 4 + "s";

    starsContainer.appendChild(star);
  }
}

// إنشاء قلوب طائرة
function createFloatingHeart() {
  if (!heartsContainer) return;

  const mobile = window.innerWidth < 600;
  const maxHearts = mobile ? 5 : 9;

  if (heartsContainer.children.length >= maxHearts) return;

  const heart = document.createElement("span");
  heart.className = "floating-heart";

  const symbols = ["♥", "♡", "❤", "✧"];
  heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.setProperty(
    "--float-duration",
    (9 + Math.random() * 5) + "s"
  );

  heart.style.fontSize = (12 + Math.random() * 13) + "px";

  heartsContainer.appendChild(heart);

  heart.addEventListener("animationend", () => {
    heart.remove();
  });
}

createFloatingHeart();
setInterval(createFloatingHeart, 1700);

function playIntro() {
  if (!introMusic) return;

  if (
    introMusic.currentTime < INTRO_START ||
    introMusic.currentTime >= INTRO_END
  ) {
    introMusic.currentTime = INTRO_START;
  }

  introMusic.play()
    .then(() => {
      if (musicNotice) musicNotice.style.display = "none";
    })
    .catch(() => {
      if (musicNotice) musicNotice.style.display = "flex";
    });
}

if (musicNotice) {
  musicNotice.addEventListener("click", playIntro);
}

if (introMusic) {
  introMusic.volume = 0.55;
  introMusic.loop = false;

  introMusic.addEventListener("timeupdate", () => {
    if (introMusic.currentTime >= INTRO_END) {
      introMusic.pause();
      introMusic.currentTime = INTRO_END;
    }
  });

  playIntro();

  document.querySelector(".enter-button")?.addEventListener("click", () => {
    introMusic.pause();
    introMusic.currentTime = 0;
  });
}

createStars();

window.addEventListener("resize", createStars);
