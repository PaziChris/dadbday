const btn = document.getElementById("goBtn");
const stage = document.getElementById("stage");
const bigText = document.getElementById("bigText");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");

let step = 0;

btn.addEventListener("click", () => {
  stage.classList.remove("hidden");

  if (step === 0) {
    title.textContent = "🎉🎉🎉";
    subtitle.textContent = "";
    bigText.textContent = "ALLES GUTEEEEEEEEEE";
    bigText.className = "bounce";
    btn.textContent = "😳 WEITER";
    step++;
    return;
  }

  if (step === 1) {
    bigText.textContent = "TAVALODET MOBARAK 🇮🇷";
    bigText.className = "shake";
    btn.textContent = "🔥 NOCH MEHR";
    step++;
    return;
  }

  if (step === 2) {
    bigText.textContent = "HEUTE WIRD GEFEIERT 💃🕺";
    bigText.className = "pulse";
    btn.textContent = "🦁 FINAL";
    step++;
    return;
  }

  // FINAL
  bigText.textContent = "BOSS LEVEL BIRTHDAY 🦁🔥";
  bigText.className = "pulse";
  btn.style.display = "none";
});
