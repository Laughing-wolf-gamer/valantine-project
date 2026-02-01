let progress = 0;
let noClicks = 0;
let yesScale = 1;

const FINAL_STAGE = 100;

const progressBar = document.getElementById("progress");
const message = document.getElementById("message");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const card = document.getElementById("card");

const noMessages = [
	"Hmm… almost there 😉",
	"Are you sure? I’m persistent! 😏",
	"Love won’t give up 💌",
	"So close… but love won’t give up 💌"
];

// 🔒 YES does NOTHING until final stage
yesBtn.addEventListener("click", () => {
	// Instantly complete progress
	progress = 100;
	updateBar();

	message.innerHTML = "YAY!!! I knew it 😍💖";

	// Skip dominance logic and go straight to win
	confettiEffect();
});


// 💔 NO makes YES stronger
noBtn.addEventListener("click", () => {
	if (progress >= FINAL_STAGE) return;

	noClicks++;

	// Progress logic
	progress += 15;
	if (progress >= FINAL_STAGE) {
		progress = FINAL_STAGE;
		message.innerHTML = "You have no escape now 😈❤️";
		enterFinalStage();
	} else {
		message.innerHTML = noMessages[noClicks % noMessages.length];
	}

	// Grow YES button
	yesScale += 0.4;
	yesBtn.style.transform = `scale(${yesScale})`;
	yesBtn.style.zIndex = 50 + noClicks;

	// Push everything else behind YES
	[...card.children].forEach(el => {
		if (!el.contains(yesBtn)) {
		el.style.zIndex = -1;
		}
	});

	updateBar();
});

function updateBar() {
  progressBar.style.width = progress + "%";
  progressBar.textContent = progress + "%";
}

// 🔥 Final domination stage
function enterFinalStage() {
  noBtn.style.pointerEvents = "none";
  noBtn.style.opacity = "0";

  yesBtn.style.position = "fixed";
  yesBtn.style.top = "50%";
  yesBtn.style.left = "50%";
  yesBtn.style.transform = "translate(-50%, -50%) scale(20)";
  yesBtn.style.zIndex = "9999";

  card.style.pointerEvents = "none";
}

// 🎉 Final popup
function confettiEffect() {
  document.body.style.background =
    "linear-gradient(135deg, #fbc2eb, #a6c1ee)";
  showModal();
}

function showModal() {
  const modal = document.getElementById("videoModal");
  modal.style.display = "flex";
}

// Close modal
document.getElementById("closeModal").onclick = function () {
  document.getElementById("videoModal").style.display = "none";
};

window.onclick = function (event) {
  const modal = document.getElementById("videoModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};
