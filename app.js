// --- APP CONSTANTS & CONFIG ---
const BIRTHDAY_DATE = new Date("2026-06-20T00:00:00");

// --- STATE MANAGEMENT ---
const AppState = {
  isUnlocked: false,
  activeTab: "home-section",
  currentLetterIdx: 0,
  typewriterTimer: null,
  typewriterCharIdx: 0,
  isTypewriterPaused: false,
  customPolaroids: [],
  candlesExtinguished: [false, false, false, false],
  micStream: null,
  audioContext: null,
  analyser: null,
  isMicActive: false,
  quizStep: 0,
  quizAnswers: [],
  youtubePlayer: null,
  lyricsInterval: null
};

// --- DEFAULT POLAROIDS ---
const DEFAULT_POLAROIDS = [
  { src: "assets/milcahh1.jpeg", caption: "The Most Beautiful Girl 🌸" },
  { src: "assets/milcahh2.jpeg", caption: "Your Gorgeous Smile ✨" }
];

// --- LOVE LETTERS TEXTS ---
const LOVE_LETTERS = [
  {
    title: "💝 A Birthday Promise",
    text: `My Dearest Sahana,\n\nOn this very special day, I want to promise you my whole heart, today and for all the days to come. You are the most beautiful presence in my life, and watching you smile is my favorite thing in the world.\n\nI promise to stand by you, to celebrate your victories, to hold your hand through the storms, and to remind you every day of how gorgeous and precious you are.\n\nHappy Birthday, my queen. May all your dreams fly high today.\n\nWith all my love,\nAlways and Forever 💖`
  },
  {
    title: "✨ Why You're Special",
    text: `To My Sahana,\n\nHave you ever wondered what makes you so incredibly special? It's not just your beautiful eyes or the way your laugh lights up the entire room—though those are absolutely magical.\n\nIt is the kindness you radiate, the way you make everyone around you feel warm, and the effortless grace with which you live your life. You are a masterpiece, Sahana.\n\nThank you for choosing to share your beautiful journey with me. You make me a better person every single day.\n\nI love you more than words can express,\nYour Biggest Admirer ✨`
  },
  {
    title: "🌌 My Today and Tomorrows",
    text: `Sahana,\n\nLooking back at our moments, I realize that meeting you was the exact moment my life began to make sense. You aren't just my present—you are every hope, dream, and plan I have for the future.\n\nNo matter where life takes us, I want to spend it listening to your stories, laughing at your jokes, and making beautiful memories. You are my home, my comfort, and my absolute favorite adventure.\n\nHere is to celebrating you today, and to a lifetime of birthdays together.\n\nYours, in this lifetime and next,\n💖`
  }
];

// --- LOVE NOTES JAR LIST ---
const JAR_NOTES = [
  "I love the way your eyes sparkle when you laugh.",
  "You make even the most ordinary days feel like a grand adventure.",
  "You are my favorite person to talk to, and my favorite person to be silent with.",
  "Your kindness is the most beautiful thing about you (aside from your gorgeous face!).",
  "No song in the world is as sweet as the sound of your laughter.",
  "You are my home, my happy place, and my peace.",
  "I fall in love with you a little bit more every single day.",
  "You have the warmest heart, and I am so lucky to be loved by you.",
  "You look absolutely gorgeous in everything you wear, but especially in your smile.",
  "My favorite place in the universe is right next to you."
];

// --- QUIZ QUESTIONS ---
const QUIZ_QUESTIONS = [
  {
    question: "Where is Sahana's absolute favorite place to go when she wants to relax?",
    options: ["A quiet beach at sunset 🌊", "A cozy cafe with books ☕", "A beautiful park under green trees 🌳", "A movie theater with popcorn 🍿"],
    answerIdx: 0 // Let's default to beach, it's romantic!
  },
  {
    question: "What is Sahana's absolute superpower?",
    options: ["Making my heart skip a beat instantly 💓", "Looking gorgeous 24/7 ✨", "Being the sweetest girl on earth 🍭", "All of the above! (Obviously) 🏆"],
    answerIdx: 3 // All of the above!
  },
  {
    question: "If Sahana makes a wish today, who is ready to make sure it comes true?",
    options: ["The stars in the sky 🌟", "Me, with everything I have! 🙋‍♂️💖", "A magical genie 🧞", "The universe 🌌"],
    answerIdx: 1 // Me!
  }
];

// --- INITIALIZE PAGE ---
document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  initCursorSparkles();
  initCountdown();
  loadSavedPolaroids();
  setupEventListeners();
  setupQuiz();
  initAudioPlayer();
});

// --- CANVAS BACKGROUND PARTICLE SYSTEM ---
function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = (canvas.width = window.innerWidth);
    height = (canvas.height = window.innerHeight);
  });

  const particles = [];
  const maxParticles = 30;

  class HeartParticle {
    constructor() {
      this.reset();
      this.y = Math.random() * height; // Start at random height initially
    }
    reset() {
      this.x = Math.random() * width;
      this.y = height + 20;
      this.size = Math.random() * 12 + 6;
      this.speedY = -(Math.random() * 1.2 + 0.5);
      this.speedX = Math.sin(Math.random() * 2) * 0.4;
      this.opacity = Math.random() * 0.4 + 0.15;
      this.color = Math.random() > 0.5 ? "255, 92, 124" : "158, 94, 255"; // Rose or lavender
    }
    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      if (this.y < -20 || this.x < -20 || this.x > width + 20) {
        this.reset();
      }
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.beginPath();
      // Drawing simple heart shape
      const topCurveHeight = this.size * 0.3;
      ctx.moveTo(this.x, this.y + topCurveHeight);
      // Left side curve
      ctx.bezierCurveTo(
        this.x - this.size / 2, this.y - topCurveHeight,
        this.x - this.size, this.y + topCurveHeight,
        this.x, this.y + this.size
      );
      // Right side curve
      ctx.bezierCurveTo(
        this.x + this.size, this.y + topCurveHeight,
        this.x + this.size / 2, this.y - topCurveHeight,
        this.x, this.y + topCurveHeight
      );
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < maxParticles; i++) {
    particles.push(new HeartParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// --- CURSOR SPARKLES EFFECT ---
function initCursorSparkles() {
  const container = document.getElementById("sparkle-container");
  
  window.addEventListener("mousemove", (e) => {
    // Throttle sparkles slightly
    if (Math.random() > 0.15) return;
    
    createSparkle(e.clientX, e.clientY);
  });
}

function createSparkle(x, y) {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle-heart");
  sparkle.innerHTML = Math.random() > 0.4 ? "💖" : "✨";
  
  // Random directions
  const dx = (Math.random() - 0.5) * 80;
  const dy = (Math.random() - 0.5) * 80;
  
  sparkle.style.left = `${x}px`;
  sparkle.style.top = `${y}px`;
  sparkle.style.setProperty("--dx", `${dx}px`);
  sparkle.style.setProperty("--dy", `${dy}px`);
  
  document.getElementById("sparkle-container").appendChild(sparkle);
  
  setTimeout(() => {
    sparkle.remove();
  }, 800);
}

// --- COUNTDOWN SYSTEM ---
function initCountdown() {
  const timer = document.getElementById("countdown-timer");
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const statusText = document.querySelector(".birthday-status-text");

  function update() {
    const now = new Date();
    const timeDiff = BIRTHDAY_DATE - now;

    if (timeDiff <= 0) {
      // It's Birthday Time!
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      statusText.textContent = "HAPPY BIRTHDAY SAHANA! Click below to open your card 💖";
      document.getElementById("bypass-btn").textContent = "Open Surprise! 🎁";
      return;
    }

    const d = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const h = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((timeDiff % (1000 * 60)) / 1000);

    daysEl.textContent = d < 10 ? "0" + d : d;
    hoursEl.textContent = h < 10 ? "0" + h : h;
    minutesEl.textContent = m < 10 ? "0" + m : m;
    secondsEl.textContent = s < 10 ? "0" + s : s;
  }

  update();
  setInterval(update, 1000);
}

// --- POLAROID GALLERY LOADING & SAVING ---
function loadSavedPolaroids() {
  const saved = localStorage.getItem("sahana_photos");
  if (saved) {
    AppState.customPolaroids = JSON.parse(saved);
  }
  renderPolaroidGrid();
}

function renderPolaroidGrid() {
  const grid = document.getElementById("polaroid-grid");
  grid.innerHTML = "";

  const allPhotos = [...DEFAULT_POLAROIDS, ...AppState.customPolaroids];
  const clearBtn = document.getElementById("clear-gallery-btn");

  if (AppState.customPolaroids.length > 0) {
    clearBtn.style.display = "inline-block";
  } else {
    clearBtn.style.display = "none";
  }

  allPhotos.forEach((photo, idx) => {
    const polaroid = document.createElement("div");
    polaroid.classList.add("gallery-polaroid");
    
    // Apply random small rotation for visual whimsy
    const rot = (Math.random() - 0.5) * 8; // Between -4 and +4 degrees
    polaroid.style.transform = `rotate(${rot}deg)`;

    polaroid.innerHTML = `
      <div class="polaroid-photo">
        <img src="${photo.src}" alt="${photo.caption}">
      </div>
      <div class="polaroid-caption">
        <p class="handwritten">${photo.caption}</p>
      </div>
    `;

    // Click event for Lightbox zoom
    polaroid.addEventListener("click", () => {
      openLightbox(photo.src, photo.caption);
    });

    grid.appendChild(polaroid);
  });
}

function openLightbox(src, caption) {
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-caption");

  img.src = src;
  cap.textContent = caption;
  modal.classList.remove("hidden");
}

// --- TYPEWRITER LOVE LETTER EFFECT ---
function startTypewriter(index) {
  // Clear any existing timer
  clearInterval(AppState.typewriterTimer);
  AppState.currentLetterIdx = index;
  AppState.typewriterCharIdx = 0;
  AppState.isTypewriterPaused = false;
  
  const letter = LOVE_LETTERS[index];
  document.getElementById("rendered-letter-title").textContent = letter.title;
  const container = document.getElementById("typewriter-text");
  container.innerHTML = "";
  container.classList.add("typewriter-cursor");
  
  const toggleBtn = document.getElementById("typewriter-toggle");
  toggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause Writing';

  AppState.typewriterTimer = setInterval(() => {
    if (AppState.isTypewriterPaused) return;

    if (AppState.typewriterCharIdx < letter.text.length) {
      const char = letter.text[AppState.typewriterCharIdx];
      if (char === "\n") {
        container.innerHTML += "<br>";
      } else {
        container.innerHTML += char;
      }
      AppState.typewriterCharIdx++;
      
      // Auto scroll letter text if it overflows
      const scrollArea = document.querySelector(".letter-scroll-area");
      scrollArea.scrollTop = scrollArea.scrollHeight;
    } else {
      // Completed typing
      clearInterval(AppState.typewriterTimer);
      container.classList.remove("typewriter-cursor");
    }
  }, 45); // Typing speed: 45ms per char
}

// --- NATIVE AUDIO CONTROLS & LYRICS SYNC ---
function initAudioPlayer() {
  const audio = document.getElementById("bg-audio");
  const playBtn = document.getElementById("player-play-btn");
  const volumeSlider = document.getElementById("player-volume");
  const progressFill = document.getElementById("player-progress-fill");
  const timeDisplay = document.getElementById("player-time");
  const playerWidget = document.getElementById("music-player");

  // Set default volume
  audio.volume = volumeSlider.value / 100;

  // Play/Pause toggles
  playBtn.addEventListener("click", () => {
    toggleAudio();
  });

  audio.addEventListener("play", () => {
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    playerWidget.classList.add("music-playing");
    startLyricsSync();
  });

  audio.addEventListener("pause", () => {
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    playerWidget.classList.remove("music-playing");
  });

  // Update progress and time
  audio.addEventListener("timeupdate", () => {
    const current = audio.currentTime;
    const duration = audio.duration || 0;
    if (duration > 0) {
      const percent = (current / duration) * 100;
      progressFill.style.width = `${percent}%`;

      const format = (t) => {
        const min = Math.floor(t / 60);
        const sec = Math.floor(t % 60);
        return `${min}:${sec < 10 ? "0" + sec : sec}`;
      };
      timeDisplay.textContent = `${format(current)} / ${format(duration)}`;
    }
  });

  // Volume slider
  volumeSlider.addEventListener("input", (e) => {
    audio.volume = e.target.value / 100;
  });

  // Progress seeking click
  document.getElementById("player-progress-container").addEventListener("click", (e) => {
    const rect = e.target.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const duration = audio.duration || 0;
    if (duration > 0) {
      audio.currentTime = (clickX / width) * duration;
    }
  });

  // Lyrics panel toggles
  document.getElementById("toggle-lyrics-btn").addEventListener("click", () => {
    document.getElementById("lyrics-panel").classList.toggle("hidden");
  });
  document.getElementById("close-lyrics-btn").addEventListener("click", () => {
    document.getElementById("lyrics-panel").classList.add("hidden");
  });
  document.getElementById("music-disc-trigger").addEventListener("click", () => {
    document.getElementById("lyrics-panel").classList.toggle("hidden");
  });
}

function toggleAudio() {
  const audio = document.getElementById("bg-audio");
  if (audio.paused) {
    audio.play().catch(err => console.log("Audio play failed:", err));
  } else {
    audio.pause();
  }
}

function startLyricsSync() {
  const audio = document.getElementById("bg-audio");
  const lyricLines = document.querySelectorAll(".lyric-line");
  const lyricsBody = document.getElementById("lyrics-body-content");

  // Sync lyrics on native timeupdate event directly
  audio.removeEventListener("timeupdate", syncLyrics);
  audio.addEventListener("timeupdate", syncLyrics);

  function syncLyrics() {
    if (audio.paused) return;
    const time = audio.currentTime;
    let activeLine = null;

    lyricLines.forEach((line) => {
      const lineTime = parseFloat(line.getAttribute("data-time"));
      if (time >= lineTime) {
        activeLine = line;
      }
    });

    if (activeLine) {
      lyricLines.forEach((line) => line.classList.remove("active"));
      activeLine.classList.add("active");

      const activeOffset = activeLine.offsetTop;
      const containerHeight = lyricsBody.clientHeight;
      lyricsBody.scrollTop = activeOffset - containerHeight / 2 + activeLine.clientHeight / 2;
    }
  }
}

// --- MIC CANDLE BLOWING SYSTEM (WEB AUDIO API) ---
async function startMicBlowing() {
  const status = document.getElementById("mic-status");
  
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    AppState.micStream = stream;
    AppState.isMicActive = true;
    
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    AppState.audioContext = new AudioContextClass();
    const source = AppState.audioContext.createMediaStreamSource(stream);
    
    AppState.analyser = AppState.audioContext.createAnalyser();
    AppState.analyser.fftSize = 256;
    source.connect(AppState.analyser);
    
    status.textContent = "🎙️ Listening... Blow into your microphone!";
    document.getElementById("mic-toggle-btn").classList.add("glow-button");
    
    detectBlow();
  } catch (err) {
    console.error("Microphone access failed", err);
    status.textContent = "⚠️ Mic failed or denied. Tap the candles manually instead! 🎂";
  }
}

function stopMicBlowing() {
  if (AppState.micStream) {
    AppState.micStream.getTracks().forEach((track) => track.stop());
  }
  if (AppState.audioContext) {
    AppState.audioContext.close();
  }
  AppState.isMicActive = false;
  document.getElementById("mic-toggle-btn").classList.remove("glow-button");
  document.getElementById("mic-status").textContent = "";
}

function detectBlow() {
  if (!AppState.isMicActive) return;

  const dataArray = new Uint8Array(AppState.analyser.frequencyBinCount);
  AppState.analyser.getByteFrequencyData(dataArray);

  // Measure volume average in intermediate frequencies (typical for blow noise)
  let sum = 0;
  for (let i = 0; i < dataArray.length; i++) {
    sum += dataArray[i];
  }
  const average = sum / dataArray.length;

  // Blow Threshold
  if (average > 65) {
    extinguishRandomCandle();
  }

  requestAnimationFrame(detectBlow);
}

function extinguishRandomCandle() {
  const activeCandles = [];
  const candles = document.querySelectorAll(".candle");
  
  candles.forEach((c, idx) => {
    if (!c.classList.contains("extinguished")) {
      activeCandles.push({ element: c, index: idx });
    }
  });

  if (activeCandles.length > 0) {
    // Extinguish one candle
    const randomSelect = activeCandles[Math.floor(Math.random() * activeCandles.length)];
    randomSelect.element.classList.add("extinguished");
    AppState.candlesExtinguished[randomSelect.index] = true;
    
    // Tiny puff spark effect
    createSparkle(randomSelect.element.offsetLeft + 10, randomSelect.element.offsetTop + 100);

    // If all are extinguished
    const allExtinguished = AppState.candlesExtinguished.every((v) => v === true);
    if (allExtinguished) {
      stopMicBlowing();
      triggerConfettiCake();
      
      // Update Cake UI controls
      document.getElementById("relight-btn").classList.remove("hidden");
      document.getElementById("mic-toggle-btn").classList.add("hidden");
    }
  }
}

function triggerConfettiCake() {
  // Magical Birthday Confetti Burst!
  const duration = 2.5 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#ff5c7c", "#ff9eb3", "#ffd700", "#9e5eff"]
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#ff5c7c", "#ff9eb3", "#ffd700", "#9e5eff"]
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());

  // Show sweet alert
  setTimeout(() => {
    showNoteModal("🎂 Make a Wish, Sahana! 💖\n\nMay your year ahead be as beautiful and sweet as you are. May every candle you blow bring you closer to all your dreams!");
  }, 800);
}

// --- JAR NOTES SYSTEM ---
function openJarNote() {
  const randomMsg = JAR_NOTES[Math.floor(Math.random() * JAR_NOTES.length)];
  showNoteModal(`💌 Note for Sahana:\n\n"${randomMsg}"`);
}

function showNoteModal(text) {
  const modal = document.getElementById("note-modal");
  const txt = document.getElementById("note-text");
  txt.textContent = text;
  modal.classList.remove("hidden");
  
  // Trigger light sparkles when modal reveals
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      createSparkle(window.innerWidth / 2 + (Math.random() - 0.5) * 200, window.innerHeight / 2 + (Math.random() - 0.5) * 200);
    }, i * 50);
  }
}

// --- LOVE QUIZ ENGINE ---
function setupQuiz() {
  const quizBox = document.getElementById("quiz-container");
  
  if (AppState.quizStep >= QUIZ_QUESTIONS.length) {
    // Render Success and unlock final page
    quizBox.innerHTML = `
      <div class="quiz-success">
        <span style="font-size: 3rem;">🏆</span>
        <h4>100% Love Match! 💍</h4>
        <p class="hero-paragraph" style="margin-bottom: 20px;">
          You answered all questions perfectly! Here is your final secret birthday message, Sahana:
        </p>
        <div class="letter-paper" style="min-height: auto; padding: 25px; margin-bottom: 15px; border-style: dashed; background: #fffdf5;">
          <p class="handwritten font-large" style="line-height: 1.5; color: var(--primary-dark);">
            "Sahana, you are my today and all of my tomorrows. My heart is completely yours. Will you keep making me the happiest person alive? Happy Birthday! 💖"
          </p>
        </div>
        <button class="glow-button mini-btn" id="restart-quiz-btn"><i class="fa-solid fa-rotate-left"></i> Play Again</button>
      </div>
    `;
    
    document.getElementById("restart-quiz-btn").addEventListener("click", () => {
      AppState.quizStep = 0;
      AppState.quizAnswers = [];
      setupQuiz();
    });
    return;
  }

  const q = QUIZ_QUESTIONS[AppState.quizStep];
  const progressPercent = (AppState.quizStep / QUIZ_QUESTIONS.length) * 100;

  quizBox.innerHTML = `
    <h4 class="quiz-question">${q.question}</h4>
    <div class="quiz-options">
      ${q.options
        .map(
          (opt, idx) => `
        <button class="quiz-option-btn" data-index="${idx}">${opt}</button>
      `
        )
        .join("")}
    </div>
    <div class="quiz-progress">
      <span>Question ${AppState.quizStep + 1} of ${QUIZ_QUESTIONS.length}</span>
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width: ${progressPercent}%"></div>
      </div>
      <span>${Math.round(progressPercent)}% Done</span>
    </div>
  `;

  // Option select triggers
  const btns = quizBox.querySelectorAll(".quiz-option-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const selectedIdx = parseInt(e.target.getAttribute("data-index"));
      
      // Visual Feedback
      if (selectedIdx === q.answerIdx) {
        e.target.classList.add("correct");
        confetti({ particleCount: 20, spread: 40, origin: { y: 0.8 } });
      } else {
        e.target.classList.add("wrong");
        // Highlight correct one anyway
        quizBox.querySelector(`[data-index="${q.answerIdx}"]`).classList.add("correct");
      }

      // Disable further clicks
      btns.forEach((b) => (b.disabled = true));

      // Go to next question after small delay
      setTimeout(() => {
        AppState.quizStep++;
        setupQuiz();
      }, 1500);
    });
  });
}

// --- APP EVENT LISTENERS ---
function setupEventListeners() {
  
  // A. Seal Clicking (Envelope Reveal)
  const seal = document.getElementById("wax-seal");
  seal.addEventListener("click", () => {
    openEnvelopeFlow();
  });

  const physicalEnv = document.getElementById("physical-envelope");
  physicalEnv.addEventListener("click", (e) => {
    // Click seal or letter pulls up letter
    if (!physicalEnv.classList.contains("open")) {
      openEnvelopeFlow();
    }
  });

  // Bypass lock
  document.getElementById("bypass-btn").addEventListener("click", () => {
    openEnvelopeFlow();
  });

  // B. Navigation System Tabs
  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-target");
      switchTab(target);
    });
  });

  // C. Explorer Button on Home
  document.querySelector(".start-surprises-btn").addEventListener("click", () => {
    switchTab("surprises-section");
  });

  // D. Love Letters select
  const letterBtns = document.querySelectorAll(".letter-select-btn");
  letterBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      letterBtns.forEach((b) => b.classList.remove("active"));
      e.target.classList.add("active");
      const letterIdx = parseInt(e.target.getAttribute("data-letter"));
      startTypewriter(letterIdx);
    });
  });

  // Typewriter controls
  document.getElementById("typewriter-toggle").addEventListener("click", (e) => {
    AppState.isTypewriterPaused = !AppState.isTypewriterPaused;
    e.target.innerHTML = AppState.isTypewriterPaused
      ? '<i class="fa-solid fa-play"></i> Resume Writing'
      : '<i class="fa-solid fa-pause"></i> Pause Writing';
  });

  document.getElementById("typewriter-restart").addEventListener("click", () => {
    startTypewriter(AppState.currentLetterIdx);
  });

  // E. Image Upload
  document.getElementById("photo-upload").addEventListener("change", (e) => {
    const files = e.target.files;
    if (!files.length) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const base64 = evt.target.result;
        AppState.customPolaroids.push({
          src: base64,
          caption: file.name.substring(0, file.name.lastIndexOf(".")) || "A beautiful memory 💖"
        });
        localStorage.setItem("sahana_photos", JSON.stringify(AppState.customPolaroids));
        renderPolaroidGrid();
      };
      reader.readAsDataURL(file);
    });
  });

  // Reset Gallery custom uploads
  document.getElementById("clear-gallery-btn").addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your uploaded photos? This resets the gallery to defaults.")) {
      AppState.customPolaroids = [];
      localStorage.removeItem("sahana_photos");
      renderPolaroidGrid();
    }
  });

  // Lightbox close
  document.getElementById("lightbox-close").addEventListener("click", () => {
    document.getElementById("lightbox-modal").classList.add("hidden");
  });
  document.getElementById("lightbox-modal").addEventListener("click", (e) => {
    if (e.target.id === "lightbox-modal" || e.target.id === "lightbox-close") {
      document.getElementById("lightbox-modal").classList.add("hidden");
    }
  });

  // F. Candle interactions (Cake)
  const candles = document.querySelectorAll(".candle");
  candles.forEach((candle, idx) => {
    candle.addEventListener("click", () => {
      if (!candle.classList.contains("extinguished")) {
        candle.classList.add("extinguished");
        AppState.candlesExtinguished[idx] = true;
        createSparkle(candle.offsetLeft + 10, candle.offsetTop + 100);

        const allExtinguished = AppState.candlesExtinguished.every((v) => v === true);
        if (allExtinguished) {
          stopMicBlowing();
          triggerConfettiCake();
          document.getElementById("relight-btn").classList.remove("hidden");
          document.getElementById("mic-toggle-btn").classList.add("hidden");
        }
      }
    });
  });

  // Relight candles
  document.getElementById("relight-btn").addEventListener("click", (e) => {
    candles.forEach((c) => c.classList.remove("extinguished"));
    AppState.candlesExtinguished = [false, false, false, false];
    e.target.classList.add("hidden");
    document.getElementById("mic-toggle-btn").classList.remove("hidden");
  });

  // Mic blowing toggle
  document.getElementById("mic-toggle-btn").addEventListener("click", () => {
    if (AppState.isMicActive) {
      stopMicBlowing();
      document.getElementById("mic-status").textContent = "Mic stopped.";
    } else {
      startMicBlowing();
    }
  });

  // G. Love Jar notes opening
  document.getElementById("love-jar-btn").addEventListener("click", () => {
    openJarNote();
  });
  document.getElementById("pull-note-btn").addEventListener("click", () => {
    openJarNote();
  });

  document.getElementById("close-note-btn").addEventListener("click", () => {
    document.getElementById("note-modal").classList.add("hidden");
  });

  // Music player setup handled inside initAudioPlayer()
}

// --- UTILITY: OPEN ENVELOPE FLOW ---
function openEnvelopeFlow() {
  if (AppState.isUnlocked) return;
  AppState.isUnlocked = true;

  const env = document.getElementById("physical-envelope");
  env.classList.add("open");

  // Trigger double confetti explosion
  setTimeout(() => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.65 }
    });
  }, 600);

  // Transition envelope overlay out & reveal core website
  setTimeout(() => {
    const overlay = document.getElementById("envelope-overlay");
    overlay.classList.remove("overlay-active");
    overlay.classList.add("hidden");

    const appContainer = document.getElementById("app-container");
    appContainer.classList.remove("hidden");

    // Automatically trigger romantic music playback
    const audio = document.getElementById("bg-audio");
    audio.play().catch(err => console.log("Autoplay blocked:", err));

    // Set typewriter running for first letter
    startTypewriter(0);
  }, 1800);
}

// --- UTILITY: TAB SWITCHING ---
function switchTab(targetSectionId) {
  const contents = document.querySelectorAll(".tab-content");
  const tabs = document.querySelectorAll(".nav-tab");
  
  contents.forEach((section) => {
    section.classList.remove("active");
  });
  tabs.forEach((tab) => {
    tab.classList.remove("active");
    if (tab.getAttribute("data-target") === targetSectionId) {
      tab.classList.add("active");
    }
  });

  const activeSection = document.getElementById(targetSectionId);
  activeSection.classList.add("active");
  AppState.activeTab = targetSectionId;

  // Special triggers per tab activation
  if (targetSectionId === "letter-section") {
    // If opening love letter, restart/start typing the active letter
    startTypewriter(AppState.currentLetterIdx);
  } else {
    // Pause typewriter if leaving letter section to conserve resources
    clearInterval(AppState.typewriterTimer);
  }

  if (targetSectionId === "surprises-section") {
    setupQuiz();
  }
}
