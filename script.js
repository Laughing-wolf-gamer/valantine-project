let progress = 0;

const progressBar = document.getElementById("progress");
const message = document.getElementById("message");

const yesMessages = [
  "Aww, you’re making my day! 🥰",
  "My heart is filling fast ❤️",
  "You’re the sweetest! 🍬",
  "YAY!!! I knew it 😍💖"
];

const noMessages = [
  "Hmm… almost there 😉",
  "Are you sure? I’m persistent! 😏",
  "Love won’t give up 💌",
  "So close… but love won’t give up 💌"
];

let yesIndex = 0;
let noIndex = 0;

document.getElementById("yesBtn").addEventListener("click", () => {
  progress += 25;
  if (progress >= 100) {
    progress = 100;
    message.innerHTML = yesMessages[3];
    confettiEffect();
  } else {
    message.innerHTML = yesMessages[yesIndex % 3];
    yesIndex++;
  }
  updateBar();
});

document.getElementById("noBtn").addEventListener("click", () => {
  if (progress < 99) {
    progress += 10;
  }
  if (progress >= 99) {
    progress = 99;
    message.innerHTML = noMessages[3];
  } else {
    message.innerHTML = noMessages[noIndex % 3];
    noIndex++;
  }
  updateBar();
});

function updateBar() {
  progressBar.style.width = progress + "%";
  progressBar.textContent = progress + "%";
}

function confettiEffect() {
  document.body.style.background =
    "linear-gradient(135deg, #fbc2eb, #a6c1ee)";
  showModal();
}

function showModal() {
  const modal = document.getElementById("videoModal");
  modal.style.display = "flex";
}

document.getElementById("closeModal").onclick = function() {
  document.getElementById("videoModal").style.display = "none";
};

// Optional: Close modal when clicking outside content
window.onclick = function(event) {
  const modal = document.getElementById("videoModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};
