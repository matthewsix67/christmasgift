const audio = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const openBook = document.getElementById("openBook");

audio.volume = 0.8;

async function startMusic() {
  try {
    await audio.play();
    musicToggle.innerHTML = '♫ <span>Playing</span>';
  } catch (error) {
    console.log("Autoplay blocked. Waiting for interaction.");
  }
}

window.addEventListener("load", () => {
  startMusic();
});

document.addEventListener("click", () => {
  if (audio.paused) {
    startMusic();
  }
}, { once: true });

musicToggle.addEventListener("click", () => {
  if (audio.paused) {
    startMusic();
  } else {
    audio.pause();
    musicToggle.innerHTML = '♫ <span>Tap Me Pls!</span>';
  }
});

openBook.addEventListener("click", () => {
  document.getElementById("letter").scrollIntoView({
    behavior: "smooth"
  });
});