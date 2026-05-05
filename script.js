const heroText = "Happy Birthday Akka 💗";
const letter = `Happy Birthday akka 💗

I don’t even know where to start...
Typing this itself is making me emotional.

Niku telusu... nenu ninnu entha love chesthano.
Kani aa love nenu ela chupisthano kuda telusu...
angry ga, shouting tho, irritating ga 😅
But nijam ga... adhi naa way of loving you.

Andharikanna ekuva niku telusu nenu ento ani.
Evaraina nannu thittina... nuvvu first defend chesedhi.
Naa kosam fight chesedhi nuvve.
Naku eppudu oka safe place ante... adhi nuvve.

I miss you sooo much akka.
Nuvvu lekunda intlo undadam... honestly torture la undhi.
Okka 1 year ela untano teliyadhu.

Intlo andharu nannu chala pamper chesthunaru ippudu...
Naa kosam mummy snacks kuda techesthundi...
Kani nijam cheppali ante...
Nuvvu daggara nundi teesukoni tinte vachche aa happiness...
adhi ekkada raadhu.

Nuvvu daggara unte... everything feels complete.
Ippudu anni unna... nuvvu levu.

Ninnu chala miss avuthunna akka...
Manam kalisi navvukunna moments, fights, random talks... everything.

Nuvvu akkade abroad lo bagunnav ani naku telusu...
Kani ikkada okkadi miss avuthundi ante... adhi nenu.

Sometimes I act strong, but konni moments lo sudden ga ni gurthu osthe tears vachesthai.
Mana silly fights kuda ippudu cute memories la anipisthunnai.
Nuvvu pakkana unte nenu inka small kid laga feel avutha... protected, loved, and happy.

Distance ekkuva aina, mana bond matram same untundhi.
Nuvvu call chesina okka minute kuda naa whole day better aipothundhi.
I am so lucky to have you as my akka, my best friend, and my forever safe place.

No matter how far you go...
You will always be my person 💕

Happy Birthday once again akka 💕
Love you more than I ever show.

- Nee cute little sister 💫`;

const heroTitle = document.getElementById("heroTitle");
const letterEl = document.getElementById("typedLetter");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const replayBtn = document.getElementById("replayBtn");
const openNote = document.getElementById("openNote");
const voiceNote = document.getElementById("voiceNote");

let audioCtx;
let musicNodes = [];
let musicPlaying = false;
let letterStarted = false;

function typeText(element, text, speed = 48) {
  let index = 0;
  element.textContent = "";

  function tick() {
    element.textContent += text.charAt(index);
    index += 1;

    if (index < text.length) {
      window.setTimeout(tick, text.charAt(index) === "\n" ? speed * 5 : speed);
    }
  }

  tick();
}

function initHeroTyping() {
  heroTitle.textContent = "";
  typeText(heroTitle, heroText, 78);
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        if (entry.target.contains(letterEl) && !letterStarted) {
          letterStarted = true;
          typeText(letterEl, letter, 14);
        }
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

function startMusic() {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const master = audioCtx.createGain();
  master.gain.value = 0.045;
  master.connect(audioCtx.destination);

  const notes = [261.63, 329.63, 392.00, 493.88, 440.00, 392.00, 329.63, 293.66];
  const now = audioCtx.currentTime;

  notes.forEach((frequency, index) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0, now + index * .8);
    gain.gain.linearRampToValueAtTime(.7, now + index * .8 + .08);
    gain.gain.exponentialRampToValueAtTime(.001, now + index * .8 + .72);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now + index * .8);
    osc.stop(now + index * .8 + .8);
    musicNodes.push(osc);
  });

  const loop = window.setTimeout(() => {
    if (musicPlaying) {
      musicNodes = [];
      startMusic();
    }
  }, notes.length * 800);

  musicNodes.push({ stop: () => window.clearTimeout(loop) });
  musicPlaying = true;
  musicToggle.classList.add("playing");
  musicIcon.textContent = "♫";
}

function stopMusic() {
  musicNodes.forEach((node) => {
    try {
      node.stop();
    } catch {
      return null;
    }
  });
  musicNodes = [];
  musicPlaying = false;
  musicToggle.classList.remove("playing");
  musicIcon.textContent = "♪";
}

function toggleMusic() {
  if (musicPlaying) {
    stopMusic();
    return;
  }

  startMusic();
}

function initOpenWhenCards() {
  document.querySelectorAll(".open-card").forEach((card) => {
    card.addEventListener("click", () => {
      openNote.textContent = card.dataset.note;
    });
  });
}

function initVoiceNote() {
  voiceNote.addEventListener("error", () => {
    voiceNote.style.display = "none";
  });
}

musicToggle.addEventListener("click", toggleMusic);

replayBtn.addEventListener("click", () => {
  stopMusic();
  window.scrollTo({ top: 0, behavior: "smooth" });
  window.setTimeout(() => {
    initHeroTyping();
    toggleMusic();
  }, 700);
});

document.addEventListener("click", () => {
  if (!musicPlaying) {
    startMusic();
  }
}, { once: true });

initHeroTyping();
revealOnScroll();
initOpenWhenCards();
initVoiceNote();
