(function () {
  const introScreen = document.getElementById('introScreen');
  const messageScreen = document.getElementById('messageScreen');
  const reasonsScreen = document.getElementById('reasonsScreen');
  const askScreen = document.getElementById('askScreen');
  const result = document.getElementById('result');
  const btnNextMessage = document.getElementById('btnNextMessage');
  const btnNextReasons = document.getElementById('btnNextReasons');
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');
  const typingLine = document.getElementById('typingLine');
  const typingCursor = document.getElementById('typingCursor');
  const reasonsList = document.getElementById('reasonsList');
  const heartsCelebration = document.getElementById('heartsCelebration');
  const confettiCanvas = document.getElementById('confetti');
  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  const clickHearts = document.getElementById('clickHearts');

  let noClicks = 0;
  let musicStarted = false;

  // Current Valentine's Week day (7–14) or null. Test with ?day=7 ... ?day=14
  function getCurrentDay() {
    var params = new URLSearchParams(window.location.search);
    var testDay = params.get("day") || params.get("test");
    if (testDay !== null) {
      var n = parseInt(testDay, 10);
      return (n >= 7 && n <= 14) ? n : null;
    }
    var d = new Date();
    if (d.getMonth() !== 1) return null;
    var date = d.getDate();
    return (date >= 7 && date <= 14) ? date : null;
  }
  var currentDay = getCurrentDay();

  // Banner: "Today is Rose Day 💐" etc.
  var valentineWeekNames = {
    7: { name: "Rose Day", emoji: "💐" },
    8: { name: "Propose Day", emoji: "💍" },
    9: { name: "Chocolate Day", emoji: "🍫" },
    10: { name: "Teddy Day", emoji: "🧸" },
    11: { name: "Promise Day", emoji: "🤝" },
    12: { name: "Hug Day", emoji: "🤗" },
    13: { name: "Kiss Day", emoji: "💋" },
    14: { name: "Valentine's Day", emoji: "💕" },
  };
  (function initValentineBanner() {
    if (currentDay === null) return;
    var banner = document.getElementById("valentineDayBanner");
    var info = valentineWeekNames[currentDay];
    if (banner && info) {
      banner.textContent = "Today is " + info.name + " " + info.emoji;
      banner.classList.remove("hidden");
      banner.style.display = "block";
    }
  })();

  // Per-day content: intro, typing, reasons, ask (proposal vs day card), result, floating emojis
  var defaultContent = {
    intro1: "Something for you this Valentine's",
    intro2: "Tumhare liye, Aliya 💕",
    typingLines: ["Happy Valentine's, Aliya!", "Made something small just for today.", "One question for you... 💕"],
    reasonsTitle: "This Valentine's...",
    reasons: ["Just wanted to ask you something. 💕", "Valentine's is more fun with you.", "So... one question. 😊"],
    showProposal: true,
    dayGreeting: "Hey Aliya 💕",
    dayMessage: "",
    dayButtonText: "💕",
    resultText: "Yay! Can't wait to celebrate Valentine's with you, Aliya. 💖 — Shubham",
    floatingEmojis: ["💕", "💖", "💗", "❤️", "💕", "💖", "💗", "❤️", "💕"],
  };
  var dayContent = {
    7: {
      intro1: "Happy Rose Day",
      intro2: "A rose for you, Aliya 💐",
      typingLines: ["Today's for roses and for you.", "Something small for Rose Day. 💐"],
      reasonsTitle: "On Rose Day...",
      reasons: ["Just wanted to say — you're special. 💐", "Happy Rose Day!"],
      showProposal: false,
      dayGreeting: "Hey Aliya 💐",
      dayMessage: "Happy Rose Day! Hope your day is as lovely as you are. 💐",
      dayButtonText: "💐",
      resultText: "Hope your day is as lovely as you are. Happy Rose Day! 💐 — Shubham",
      floatingEmojis: ["💐", "🌸", "🌹", "💐", "🌸", "🌹", "💐", "🌸", "🌹"],
    },
    8: {
      intro1: "Happy Propose Day",
      intro2: "Tumhare liye, Aliya 💍",
      typingLines: ["Happy Propose Day, Aliya!", "Made something just for today.", "One question for you... 💍"],
      reasonsTitle: "This Propose Day...",
      reasons: ["Just wanted to ask you something. 💍", "So... one question. 😊"],
      showProposal: true,
      proposalGreeting: "Hey Aliya 💍",
      proposalMessage: "So this Propose Day...",
      proposalAsk: "Will you be my Valentine?",
      proposalAskHinglish: "Please say yes na! 🙏",
      resultText: "Yay! Can't wait to celebrate with you, Aliya. 💖 — Shubham",
      floatingEmojis: ["💍", "💕", "💖", "💗", "❤️", "💍", "💕", "💖", "💗"],
    },
    9: {
      intro1: "Happy Chocolate Day",
      intro2: "Sweetness for you, Aliya 🍫",
      typingLines: ["Today's all about sweetness.", "And you're the sweetest. 🍫"],
      reasonsTitle: "On Chocolate Day...",
      reasons: ["You make everything sweeter. 🍫", "Happy Chocolate Day!"],
      showProposal: false,
      dayGreeting: "Hey Aliya 🍫",
      dayMessage: "Happy Chocolate Day! Stay sweet. 🍫",
      dayButtonText: "🍫",
      resultText: "Stay sweet! Happy Chocolate Day. 🍫 — Shubham",
      floatingEmojis: ["🍫", "💕", "🍫", "❤️", "🍫", "💕", "🍫", "❤️", "🍫"],
    },
    10: {
      intro1: "Happy Teddy Day",
      intro2: "For you, Aliya 🧸",
      typingLines: ["Today's for comfort and cuddles.", "You make every day cosy. 🧸"],
      reasonsTitle: "On Teddy Day...",
      reasons: ["Sending you a virtual teddy hug. 🧸", "Happy Teddy Day!"],
      showProposal: false,
      dayGreeting: "Hey Aliya 🧸",
      dayMessage: "Happy Teddy Day! You're the best. 🧸",
      dayButtonText: "🧸",
      resultText: "Happy Teddy Day! 🧸 — Shubham",
      floatingEmojis: ["🧸", "💕", "🧸", "❤️", "🧸", "💕", "🧸", "❤️", "🧸"],
    },
    11: {
      intro1: "Happy Promise Day",
      intro2: "Tumhare liye, Aliya 🤝",
      typingLines: ["Today's for promises.", "One small promise: I'll always be there. 🤝"],
      reasonsTitle: "On Promise Day...",
      reasons: ["Here's to more happy days together. 🤝", "Happy Promise Day!"],
      showProposal: false,
      dayGreeting: "Hey Aliya 🤝",
      dayMessage: "Happy Promise Day! 🤝",
      dayButtonText: "🤝",
      resultText: "Happy Promise Day! 🤝 — Shubham",
      floatingEmojis: ["🤝", "💕", "🤝", "❤️", "🤝", "💕", "🤝", "❤️", "🤝"],
    },
    12: {
      intro1: "Happy Hug Day",
      intro2: "A hug for you, Aliya 🤗",
      typingLines: ["Today's for hugs.", "Sending you a big hug. 🤗"],
      reasonsTitle: "On Hug Day...",
      reasons: ["You deserve all the hugs. 🤗", "Happy Hug Day!"],
      showProposal: false,
      dayGreeting: "Hey Aliya 🤗",
      dayMessage: "Happy Hug Day! *virtual hug* 🤗",
      dayButtonText: "🤗",
      resultText: "Happy Hug Day! 🤗 — Shubham",
      floatingEmojis: ["🤗", "💕", "🤗", "❤️", "🤗", "💕", "🤗", "❤️", "🤗"],
    },
    13: {
      intro1: "Happy Kiss Day",
      intro2: "For you, Aliya 💋",
      typingLines: ["Today's Kiss Day.", "Sending love your way. 💋"],
      reasonsTitle: "On Kiss Day...",
      reasons: ["Happy Kiss Day! 💋", "You're amazing."],
      showProposal: false,
      dayGreeting: "Hey Aliya 💋",
      dayMessage: "Happy Kiss Day! 💋",
      dayButtonText: "💋",
      resultText: "Happy Kiss Day! 💋 — Shubham",
      floatingEmojis: ["💋", "💕", "💋", "❤️", "💋", "💕", "💋", "❤️", "💋"],
    },
    14: {
      intro1: "Happy Valentine's Day",
      intro2: "Tumhare liye, Aliya 💕",
      typingLines: ["Happy Valentine's, Aliya!", "Made something just for you.", "One question... 💕"],
      reasonsTitle: "This Valentine's...",
      reasons: ["Just wanted to ask you something. 💕", "Valentine's is more fun with you.", "So... one question. 😊"],
      showProposal: true,
      proposalGreeting: "Hey Aliya 💕",
      proposalMessage: "So this Valentine's...",
      proposalAsk: "Will you be my Valentine?",
      proposalAskHinglish: "Please say yes na! 🙏",
      resultText: "Yay! Can't wait to celebrate Valentine's with you, Aliya. 💖 — Shubham",
      floatingEmojis: ["💕", "💖", "💗", "❤️", "💕", "💖", "💗", "❤️", "💕"],
    },
  };

  function getContent() {
    return (currentDay && dayContent[currentDay]) ? dayContent[currentDay] : defaultContent;
  }

  // Apply day-specific intro and floating emojis on load
  (function applyDayTheme() {
    var content = getContent();
    var intro1 = document.getElementById("introLine1");
    var intro2 = document.getElementById("introLine2");
    if (intro1) intro1.textContent = content.intro1;
    if (intro2) intro2.textContent = content.intro2;
    // Background floating emojis over the red background
    var container = document.getElementById("floatingHearts");
    if (container && content.floatingEmojis) {
      // Throw many emojis and randomize their positions/timing so they rise visibly from the bottom
      var symbols = content.floatingEmojis;
      var total = 80; // visible background emojis at once
      container.innerHTML = '';
      for (var i = 0; i < total; i++) {
        var el = document.createElement('span');
        el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        el.style.left = Math.random() * 100 + '%';
        // Stagger start times so they keep coming from the bottom
        el.style.animationDelay = (Math.random() * -20) + 's'; // negative delay = already mid-animation
        el.style.animationDuration = (12 + Math.random() * 8) + 's';
        container.appendChild(el);
      }
    }
    if (currentDay) document.body.classList.add("day-" + currentDay);
  })();

  var typingLines = getContent().typingLines;

  function show(el) {
    el.classList.remove('hidden');
    el.style.display = '';
  }
  function hide(el) {
    el.classList.add('hidden');
    el.style.display = 'none';
  }

  function startMusic() {
    if (musicStarted && !bgMusic.paused) return; // Already playing
    bgMusic.volume = 0.5;
    bgMusic.play().then(function () {
      musicStarted = true;
      musicToggle.classList.add("playing");
      var label = musicToggle.querySelector(".music-label");
      if (label) label.textContent = "Music on";
    }).catch(function (err) {
      // Autoplay blocked or error - will retry on next user interaction
      console.log("Music autoplay blocked, will start on user interaction");
    });
  }

  function spawnClickHeart(x, y) {
    const symbols = ['💕', '💖', '💗', '❤️'];
    const el = document.createElement('span');
    el.className = 'click-heart';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    clickHearts.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 2000);
  }

  document.body.addEventListener('click', function (e) {
    if (e.target.closest('button') || e.target.closest('.music-toggle')) return;
    spawnClickHeart(e.clientX, e.clientY);
    // If music hasn't started yet (autoplay blocked), try to start it on first click
    if (!musicStarted) {
      startMusic();
    }
  });

  musicToggle.addEventListener('click', function () {
    if (bgMusic.paused) {
      musicStarted = true; // Mark as started so it doesn't get reset
      bgMusic.volume = 0.5;
      bgMusic.play().then(function () {
        musicToggle.classList.add('playing');
        musicToggle.querySelector('.music-label').textContent = 'Music on';
      }).catch(function () {
        // If play fails, user might need to interact more
      });
    } else {
      bgMusic.pause();
      musicToggle.classList.remove('playing');
      musicToggle.querySelector('.music-label').textContent = 'Music off';
    }
  });

  introScreen.addEventListener('click', function () {
    hide(introScreen);
    show(messageScreen);
    startTyping();
    // Start music on intro click (user interaction unlocks autoplay)
    if (!musicStarted) {
      startMusic();
    }
  });

  function startTyping() {
    let lineIndex = 0;
    let charIndex = 0;
    const speed = 42;
    const pauseBetweenLines = 1400;

    function getDisplayHtml() {
      let text = '';
      for (let i = 0; i < lineIndex; i++) text += typingLines[i] + '\n\n';
      if (lineIndex < typingLines.length) text += typingLines[lineIndex].slice(0, charIndex);
      return text.replace(/\n\n/g, '<br /><br />');
    }

    function type() {
      if (lineIndex >= typingLines.length) {
        typingCursor.style.opacity = '0';
        btnNextMessage.classList.add('visible');
        return;
      }
      const line = typingLines[lineIndex];
      if (charIndex <= line.length) {
        typingLine.innerHTML = getDisplayHtml();
        charIndex++;
        setTimeout(type, speed);
      } else {
        lineIndex++;
        charIndex = 0;
        setTimeout(type, pauseBetweenLines);
      }
    }
    type();
  }

  btnNextMessage.addEventListener('click', function () {
    // Try to start music if it hasn't started yet (user interaction unlocks autoplay)
    if (!musicStarted) {
      startMusic();
    }
    hide(messageScreen);
    var content = getContent();
    var titleEl = document.getElementById("reasonsTitle");
    if (titleEl) titleEl.textContent = content.reasonsTitle;
    reasonsList.innerHTML = (content.reasons || []).map(function (r) { return "<li>" + r + "</li>"; }).join("");
    show(reasonsScreen);
    staggerReasons();
    // Make sure Next button is visible with pulsing arrow
    btnNextReasons.classList.add("visible");
    btnNextReasons.style.opacity = "1";
  });

  function staggerReasons() {
    var items = reasonsList.querySelectorAll('li');
    items.forEach(function (li, i) {
      li.style.opacity = '0';
      li.style.transform = 'translateY(15px)';
      setTimeout(function () {
        li.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        li.style.opacity = '1';
        li.style.transform = 'translateY(0)';
      }, 200 + i * 280);
    });
  }

  var proposalContent = document.getElementById("proposalContent");
  var dayContentEl = document.getElementById("dayContent");
  var dayGreetingEl = document.getElementById("dayGreeting");
  var dayMessageEl = document.getElementById("dayMessage");
  var btnDayOk = document.getElementById("btnDayOk");
  var proposalGreetingEl = document.getElementById("proposalGreeting");
  var proposalMessageEl = document.getElementById("proposalMessage");
  var proposalAskEl = document.getElementById("proposalAsk");
  var proposalAskHinglishEl = document.getElementById("proposalAskHinglish");

  btnNextReasons.addEventListener('click', function () {
    // Try to start music if it hasn't started yet (user interaction unlocks autoplay)
    if (!musicStarted) {
      startMusic();
    }
    hide(reasonsScreen);
    var content = getContent();
    if (content.showProposal) {
      if (proposalContent) proposalContent.style.display = "";
      if (dayContentEl) { dayContentEl.classList.add("hidden"); dayContentEl.style.display = "none"; }
      if (proposalGreetingEl) proposalGreetingEl.textContent = content.proposalGreeting || "Hey Aliya 💕";
      if (proposalMessageEl) proposalMessageEl.textContent = content.proposalMessage || "So this Valentine's...";
      if (proposalAskEl) proposalAskEl.innerHTML = content.proposalAsk || "Will you be my Valentine?";
      if (proposalAskHinglishEl && content.proposalAskHinglish) {
        proposalAskHinglishEl.textContent = content.proposalAskHinglish;
        proposalAskHinglishEl.style.display = "block";
      } else if (proposalAskHinglishEl) {
        proposalAskHinglishEl.style.display = "none";
      }
    } else {
      if (proposalContent) proposalContent.style.display = "none";
      if (dayContentEl) {
        dayContentEl.classList.remove("hidden");
        dayContentEl.style.display = "";
      }
      if (dayGreetingEl) dayGreetingEl.textContent = content.dayGreeting || "Hey Aliya";
      if (dayMessageEl) dayMessageEl.textContent = content.dayMessage || "";
      if (btnDayOk) {
        btnDayOk.textContent = content.dayButtonText || "💕";
        btnDayOk.onclick = showResult;
      }
    }
    // When entering the ask screen, make sure bottom reactions are fully hidden/reset
    show(askScreen);
    if (noReactions) {
      noReactions.classList.add('hidden');
      noReactions.style.display = 'none';
    }
    if (noImage) {
      noImage.style.display = 'none';
    }
    noClicks = 0;
  });

  function runConfetti() {
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    const colors = ['#c41e5a', '#e8a0b8', '#b8860b', '#fff', '#ffb6c1'];
    const pieces = [];
    const count = 120;

    for (let i = 0; i < count; i++) {
      pieces.push({
        x: Math.random() * confettiCanvas.width,
        y: Math.random() * confettiCanvas.height,
        w: 6 + Math.random() * 8,
        h: 6 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 6,
        vy: -4 - Math.random() * 8,
        rotation: Math.random() * 360,
        spin: (Math.random() - 0.5) * 10,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      let anyAlive = false;
      pieces.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
        p.rotation += p.spin;
        if (p.y < confettiCanvas.height + 20) anyAlive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (anyAlive) requestAnimationFrame(draw);
    }
    draw();
  }

  function spawnHearts() {
    const symbols = ['💕', '💖', '💗', '❤️', '🌸'];
    for (let i = 0; i < 25; i++) {
      const el = document.createElement('span');
      el.className = 'heart-float';
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.animationDelay = Math.random() * 2 + 's';
      el.style.animationDuration = 3 + Math.random() * 2 + 's';
      heartsCelebration.appendChild(el);
    }
  }

  var resultTextEl = document.getElementById("resultText");
  var teddyKissEl = null;
  function showResult() {
    if (resultTextEl) resultTextEl.textContent = getContent().resultText;
    askScreen.querySelector('.card').style.display = 'none';
    hide(askScreen);
    show(result);
    runConfetti();
    spawnHearts();
    // TODO: you can create a teddy kiss animation here similar to askforvalentines
    if (!teddyKissEl) {
      teddyKissEl = document.createElement('div');
      teddyKissEl.className = 'teddy-kiss';
      teddyKissEl.innerHTML = '<span class="teddy-left">🧸</span><span class="teddy-heart">💋</span><span class="teddy-right">🧸</span>';
      var rc = document.querySelector('.result-content');
      if (rc) {
        rc.appendChild(teddyKissEl);
      }
    }
  }

  btnYes.addEventListener('click', function () {
    if (!canClickYes) {
      // Nudge her to play with the No button first
      if (noReactions) {
        noReactions.innerHTML = '<div class="no-text big">Pehle thoda sa tang kar lo mujhe, \"No\" dabao na 😜</div>';
      }
      if (noImage) {
        noImage.style.display = 'block';
      }
      return;
    }
    showResult();
  });

  var noReactions = document.getElementById("noReactions");
  var noImage = document.getElementById("noImage");
  // On initial load, force-hide the bottom reaction bar and image
  if (noReactions) {
    noReactions.classList.add('hidden');
    noReactions.style.display = 'none';
  }
  if (noImage) {
    noImage.style.display = 'none';
  }
  var noStates = [
    {
      buttonText: 'No 😢',
      faces: ['😢', '🥺'],
      message: 'Arre sach mein no? 🥺'
    },
    {
      buttonText: 'Are you sure? 😰',
      faces: ['🥲', '😔', '😢'],
      message: 'Thoda sa toh yes wala feel aa raha hai na?'
    },
    {
      buttonText: 'Last chance 😳',
      faces: ['😭', '😖', '🥺'],
      message: 'Please na Aliya, ek chhota sa yes? 💕'
    }
  ];

  // Require going through the No teasing before allowing a real Yes on proposal days
  var requireTease = getContent().showProposal;
  var canClickYes = !requireTease;
  if (requireTease) {
    btnYes.classList.add('btn-yes-locked');
  }

  btnNo.addEventListener('click', function () {
    noClicks += 1;
    var stateIndex = Math.min(noClicks, noStates.length) - 1;
    if (stateIndex >= 0 && stateIndex < noStates.length) {
      var state = noStates[stateIndex];
      btnNo.textContent = state.buttonText;
      // Make the No button run anywhere on the screen (good on phones too)
      var btnRect = btnNo.getBoundingClientRect();
      var maxX = window.innerWidth - btnRect.width - 16;
      var maxY = window.innerHeight - btnRect.height - 16;
      var moveX = Math.random() * maxX;
      var moveY = Math.random() * maxY;
      btnNo.style.position = 'fixed';
      btnNo.style.left = moveX + 'px';
      btnNo.style.top = moveY + 'px';
      btnNo.style.transform = 'none';
      btnNo.style.zIndex = '50';
      // Slightly grow the Yes button to make it more tempting
      var scale = 1 + stateIndex * 0.08;
      btnYes.style.transform = 'scale(' + scale + ')';
      if (noReactions) {
        // First time she clicks "Hmm...", reveal the bottom reactions bar
        noReactions.classList.remove('hidden');
        noReactions.style.display = 'block';
        var facesHtml = state.faces.map(function (f) {
          return '<span class="no-face">' + f + '</span>';
        }).join('');
        noReactions.innerHTML = '<div class="no-text big">' + state.message + '</div><div class="no-faces">' + facesHtml + '</div>';
        if (noImage) {
          noImage.style.display = 'block';
        }
      }
      // After the last No state, unlock the Yes button and hide No
      if (requireTease && noClicks >= noStates.length) {
        // All tease states completed: keep No visible on the last message,
        // but unlock Yes so she can finally accept.
        canClickYes = true;
        btnYes.classList.remove('btn-yes-locked');
        btnYes.classList.add('btn-yes-unlocked');
        if (noReactions) {
          noReactions.innerHTML = '<div class="no-text big">Ab bas ek chhota sa YES, Aliya 😘</div>';
        }
      }
    } else {
      // Safety: if somehow more clicks happen, keep Yes unlocked, but don't hide No
      if (requireTease) {
        canClickYes = true;
        btnYes.classList.remove('btn-yes-locked');
        btnYes.classList.add('btn-yes-unlocked');
      }
    }
  });

  window.addEventListener('resize', function () {
    if (confettiCanvas.width) {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }
  });

  // When it's Valentine's week (Feb 7–14 or ?day=7–14), skip intro and open straight to the first screen
  if (currentDay !== null) {
    hide(introScreen);
    show(messageScreen);
    startTyping();
    // Try to start music automatically (may be blocked by browser, will retry on first click)
    startMusic();
  }

  // Ensure audio element is ready and can play
  bgMusic.addEventListener('canplaythrough', function () {
    // Audio is ready, but we still need user interaction to play
  });
  bgMusic.addEventListener('error', function (e) {
    console.error('Music file error:', e);
    var label = musicToggle.querySelector(".music-label");
    if (label) label.textContent = "Music error";
  });
})();
