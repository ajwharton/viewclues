(() => {
  "use strict";

  /* ========================================================================
     Hero Cover & Spread Switcher
     ======================================================================== */
  const heroSpreads = [
    {
      src: "assets/album/page-13.jpg",
      label: "Front Cover · Zeno (Cat, Where Are You?)",
      alt: "Front cover of Zeno (Cat, Where Are You?) by CJ Risley and Nip Rogers",
      isCover: true,
    },
    {
      src: "assets/album/page-12.jpg",
      label: "Back Cover · A View Clue Puzzle Book",
      alt: "Back cover of Zeno (Cat, Where Are You?) showing preview vignettes and View Clue seal",
      isCover: true,
    },
    {
      src: "assets/album/page-01.jpg",
      label: "Opening Spread · Learning to Hide in the Woods",
      alt: "Hand-drawn forest spread introducing Zeno hiding from predators and prey in spring, summer, and autumn",
      isCover: false,
    },
    {
      src: "assets/album/page-04.jpg",
      label: "Puzzle Spread · The Art Room",
      alt: "Hand-drawn spread showing Maizie searching the art room and Zeno's three view clues",
      isCover: false,
    },
  ];

  const heroSpreadPlate = document.getElementById("heroSpreadPlate");
  const heroSpreadImg = document.getElementById("heroSpreadImg");
  const heroSpreadLabel = document.getElementById("heroSpreadLabel");
  const heroTabs = document.querySelectorAll("[data-hero-spread]");

  heroTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.heroSpread);
      const item = heroSpreads[idx];
      if (!item) return;

      heroTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      heroSpreadImg.style.opacity = "0.25";
      setTimeout(() => {
        heroSpreadImg.src = item.src;
        heroSpreadImg.alt = item.alt;
        heroSpreadLabel.textContent = item.label;
        heroSpreadPlate.classList.toggle("spread-plate-cover", item.isCover);
        heroSpreadImg.style.opacity = "1";
      }, 150);
    });
  });

  /* ========================================================================
     Inside the Book: Opening Story Preview Flipbook
     ======================================================================== */
  const storySpreads = [
    {
      src: "assets/album/page-15.jpg",
      thumbLabel: "Epigraph",
      tag: "Epigraph & Dedication",
      title: "“Kids and cats are a paradox.”",
      caption:
        "Opening with a classic 1955 quote from Walter Chandoha’s <em>Book of Cats</em> and a dedication to the creators’ children and grandchildren.",
    },
    {
      src: "assets/album/page-11.jpg",
      thumbLabel: "The Woods",
      tag: "Opening Spread",
      title: "“Against all odds, Zeno lived long amongst the woods. Alone.”",
      caption:
        "High above the forested valley sits a quiet house—and deep in the woods below, a small tabby cat with the classic letter “M” on his forehead survives on his own.",
    },
    {
      src: "assets/album/page-01.jpg",
      thumbLabel: "View Clues",
      tag: "Introducing “View Clues”",
      title: "“To survive, he learned to hide, from predators and prey alike.”",
      caption:
        "Through spring, summer, and autumn, readers first see Zeno in the woods alongside the three right-hand “view clues” showing what Zeno sees.",
    },
    {
      src: "assets/album/page-02.jpg",
      thumbLabel: "Winter Storm",
      tag: "The Turning Point",
      title: "“Not even Zeno could hide from Nature’s cold, wet fury.”",
      caption:
        "When snow blankets the forest, Zeno walks a good, long way until he spots a warmly lit house at twilight.",
    },
    {
      src: "assets/album/page-03.jpg",
      thumbLabel: "Maizie",
      tag: "A Kind Welcome",
      title: "“It’s okay; don’t be afraid. Here you can be warm and dry.”",
      caption:
        "Maizie stands still and speaks reassuringly—wise to animals’ ways—until Zeno cautiously follows her through the back door.",
    },
    {
      src: "assets/album/page-08.jpg",
      thumbLabel: "The Kitchen",
      tag: "Inside the House",
      title: "A saucer of milk—and a crate named ZENO",
      caption:
        "Maizie hangs up her coat, pours milk for her visitor, and climbs up onto a step-stool chair to pull down the wooden ZENO Tomatoes crate to make him a bed.",
    },
  ];

  const flipbookImg = document.getElementById("flipbookImg");
  const flipbookTag = document.getElementById("flipbookTag");
  const flipbookTitle = document.getElementById("flipbookTitle");
  const flipbookCaption = document.getElementById("flipbookCaption");
  const flipbookThumbs = document.getElementById("flipbookThumbs");
  const previewCounter = document.getElementById("previewCounter");
  const btnPrevSpread = document.getElementById("btnPrevSpread");
  const btnNextSpread = document.getElementById("btnNextSpread");

  let currentStoryIdx = 0;

  function renderStorySpread(idx) {
    currentStoryIdx = (idx + storySpreads.length) % storySpreads.length;
    const item = storySpreads[currentStoryIdx];

    flipbookImg.src = item.src;
    flipbookImg.alt = `${item.tag}: ${item.title}`;
    flipbookTag.textContent = item.tag;
    flipbookTitle.textContent = item.title;
    flipbookCaption.innerHTML = item.caption;
    previewCounter.textContent = `${currentStoryIdx + 1} / ${storySpreads.length}`;

    flipbookThumbs.querySelectorAll(".flipbook-thumb").forEach((el, i) => {
      el.classList.toggle("is-active", i === currentStoryIdx);
      el.setAttribute("aria-selected", i === currentStoryIdx ? "true" : "false");
    });
  }

  if (flipbookThumbs) {
    storySpreads.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `flipbook-thumb${idx === 0 ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      btn.innerHTML = `
        <img src="${item.src}" alt="${item.thumbLabel}" loading="lazy" />
        <span>${item.thumbLabel}</span>
      `;
      btn.addEventListener("click", () => renderStorySpread(idx));
      flipbookThumbs.appendChild(btn);
    });

    btnPrevSpread.addEventListener("click", () => renderStorySpread(currentStoryIdx - 1));
    btnNextSpread.addEventListener("click", () => renderStorySpread(currentStoryIdx + 1));
    renderStorySpread(0);
  }

  /* ========================================================================
     Interactive Spatial Puzzles Data
     Coordinates are percentages [0..100] of the spread image dimensions.
     ======================================================================== */
  const puzzles = [
    {
      id: "art-room",
      group: "book",
      badge: "Original Book Spread",
      tabTitle: "The Art Room",
      title: "The Art Room",
      subtitle: "Maizie checks behind the piano, across the rug, and over the armchair.",
      image: "assets/album/page-04.jpg",
      clueStartX: 74.5,
      target: { xMin: 34.5, xMax: 44.5, yMin: 71, yMax: 95 },
      revealBox: { left: 34.8, top: 72.5, width: 9.2, height: 21.5 },
      nearMiss: {
        xMin: 25,
        xMax: 35,
        yMin: 66,
        yMax: 98,
        message: "So close! The rocking chair has wicker sides too—look right next to it for an even cozier hiding spot!",
      },
      hints: [
        "Look closely at the dark criss-crossing bars in all three of Zeno’s clues. What in the room has a woven lattice pattern?",
        "Check the lower foreground of the middle panel—there’s a low, round wicker ottoman with a cat book resting right on top of it.",
      ],
      solvedHeading: "You found Zeno — inside the wicker ottoman!",
      solvedText:
        "All three of Zeno’s views are framed by the criss-cross wicker lattice, looking out at floor level as Maizie kneels by the piano, crawls on the rug, and leans over the armchair.",
    },
    {
      id: "bedroom",
      group: "book",
      badge: "Original Book Spread",
      tabTitle: "The Bedroom",
      title: "The Bedroom",
      subtitle: "Maizie climbs up to the stuffed animals, peers under the bed, and opens the wardrobe.",
      image: "assets/album/page-10.jpg",
      clueStartX: 74.5,
      target: { xMin: 20.5, xMax: 56.5, yMin: 11, yMax: 42 },
      revealBox: { left: 48.5, top: 12, width: 8.5, height: 22 },
      nearMiss: {
        xMin: 25,
        xMax: 50,
        yMin: 43,
        yMax: 80,
        message: "You’re at the right piece of furniture, just too low! Look at Zeno’s second clue—he’s looking straight DOWN at Maizie.",
      },
      hints: [
        "In Clue 1, Zeno is peeking through wooden railings at eye level with the stuffed duck. In Clue 2, he’s looking straight down at Maizie!",
        "Look high up on the top bunk, right beside the wardrobe and above where Maizie is crawling.",
      ],
      solvedHeading: "You found Zeno — up on the top bunk!",
      solvedText:
        "From the top bunk, Zeno peeks through the wooden guard rail at the stuffed duck on the shelf, then peers straight down over the edge as Maizie searches underneath and opens the wardrobe.",
    },
    {
      id: "living-room",
      group: "book",
      badge: "Original Book Spread · Tricky",
      tabTitle: "The Living Room",
      title: "The Living Room",
      subtitle: "Maizie looks under the coffee table, climbs the sofa, and peeks behind the armchair.",
      image: "assets/album/page-09.jpg",
      clueStartX: 74.5,
      // Verified against official Reveal Page (page-18.jpg): top of the far-left bookcase!
      target: { xMin: 0.5, xMax: 13.5, yMin: 1, yMax: 24 },
      revealBox: { left: 0.8, top: 1.5, width: 6.5, height: 15.5 },
      nearMiss: {
        xMin: 44,
        xMax: 59,
        yMin: 1,
        yMax: 28,
        message: "Right height, opposite bookcase! Look at Clue 3: the tall bookcase and table lamp are on the LEFT of Zeno’s view, facing toward the armchair.",
      },
      hints: [
        "In Clues 1 and 2, Zeno is looking steeply DOWN at both the round coffee table and the back of the sofa—so he must be perched very high up!",
        "In Clue 3, Zeno looks across the room from the far left side toward the right bookcase and armchair. Check the very top of the tall bookcase in the first panel.",
      ],
      solvedHeading: "You found Zeno — on top of the far-left bookcase!",
      solvedText:
        "Perched right on top of the tall bookcase in the upper-left corner, Zeno looks steeply down at Maizie by the coffee table and sofa, then straight across past the table lamp and bookcase toward the armchair.",
    },
    {
      id: "kitchen",
      group: "bonus",
      badge: "Digital Companion Concept",
      tabTitle: "The Kitchen",
      title: "The Kitchen",
      subtitle: "Maizie crawls under the kitchen table, opens a lower cupboard, and checks the pantry.",
      image: "assets/puzzle-kitchen.jpg",
      clueStartX: 74.5,
      target: { xMin: 41.5, xMax: 54.5, yMin: 15, yMax: 42 },
      revealBox: { left: 42.5, top: 17.5, width: 11.2, height: 19 },
      nearMiss: {
        xMin: 42,
        xMax: 54,
        yMin: 42,
        yMax: 65,
        message: "Right appliance—now look higher! Notice how Zeno is looking down past the cereal box and cookie jar.",
      },
      hints: [
        "Look at the two objects right in front of Zeno’s nose in Clues 1 and 2: a box of cereal and a glass cookie jar.",
        "Spot the cereal box and cookie jar sitting high up in the middle and right panels—Zeno is perched right beside them!",
      ],
      solvedHeading: "You found Zeno — on top of the refrigerator!",
      solvedText:
        "Tucked behind the cereal box and cookie jar on top of the tall fridge, Zeno has a bird’s-eye view of Maizie under the table, peeking into the cupboard, and checking the open pantry.",
    },
    {
      id: "hallway",
      group: "bonus",
      badge: "Digital Companion Concept",
      tabTitle: "The Hallway",
      title: "The Hallway & Stairs",
      subtitle: "Maizie checks behind the coats, looks under the bench, and peeks by the grandfather clock.",
      image: "assets/puzzle-hallway.jpg",
      clueStartX: 74.5,
      target: { xMin: 29.5, xMax: 74.2, yMin: 3, yMax: 56 },
      revealBox: { left: 59.5, top: 6, width: 14, height: 22 },
      nearMiss: {
        xMin: 26,
        xMax: 47,
        yMin: 64,
        yMax: 90,
        message: "Too low! Zeno is looking down through vertical wooden bars—look up along the staircase railing above the bench.",
      },
      hints: [
        "Every one of Zeno’s clues is framed by strong vertical wooden bars—and he’s looking downward at Maizie.",
        "Follow the wooden staircase upward to the landing and banister spindles in the middle and right panels.",
      ],
      solvedHeading: "You found Zeno — peeking through the stair banister!",
      solvedText:
        "From the staircase landing, Zeno peers down between the vertical wooden spindles as Maizie searches the coat rack, crawls under the hallway bench, and checks beside the grandfather clock.",
    },
  ];

  // State
  const solvedIds = new Set();
  let activeIndex = 0;
  let hintLevel = 0;
  let clueZoomOpen = false;

  // DOM Elements
  const bookTabsEl = document.getElementById("bookTabs");
  const bonusTabsEl = document.getElementById("bonusTabs");
  const solvedCountEl = document.getElementById("solvedCount");
  const puzzleBadgeEl = document.getElementById("puzzleBadge");
  const puzzleTitleEl = document.getElementById("puzzleTitle");
  const puzzleSubtitleEl = document.getElementById("puzzleSubtitle");
  const puzzleImgEl = document.getElementById("puzzleImg");
  const roomHitOverlayEl = document.getElementById("roomHitOverlay");

  const btnZoomClues = document.getElementById("btnZoomClues");
  const btnCloseClues = document.getElementById("btnCloseClues");
  const clueDrawer = document.getElementById("clueDrawer");
  const clueCrop1 = document.getElementById("clueCrop1");
  const clueCrop2 = document.getElementById("clueCrop2");
  const clueCrop3 = document.getElementById("clueCrop3");

  const btnHint = document.getElementById("btnHint");
  const btnHintLabel = document.getElementById("btnHintLabel");
  const btnReveal = document.getElementById("btnReveal");
  const btnNextPuzzle = document.getElementById("btnNextPuzzle");

  const feedbackBox = document.getElementById("puzzleFeedback");
  const feedbackIcon = document.getElementById("feedbackIcon");
  const feedbackHeading = document.getElementById("feedbackHeading");
  const feedbackText = document.getElementById("feedbackText");

  const btnToggleOfficialReveal = document.getElementById("btnToggleOfficialReveal");
  const officialRevealDrawer = document.getElementById("officialRevealDrawer");

  const zenoBadgeSvg = `
    <svg viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M7 13L5.5 4L13 8.5C15 7.8 16.5 7.5 18 7.5C19.5 7.5 21 7.8 23 8.5L30.5 4L29 13C30.5 15.2 31.2 17.8 30.8 20.5C30 25.8 24.8 29 18 29C11.2 29 6 25.8 5.2 20.5C4.8 17.8 5.5 15.2 7 13Z" fill="#FFFFFF" stroke="#24231F" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M16 8.2L16.3 12M18 7.8L18 12.2M20 8.2L19.7 12" stroke="#24231F" stroke-width="1.3" stroke-linecap="round"/>
      <circle cx="13.5" cy="17.2" r="1.6" fill="#24231F"/>
      <circle cx="22.5" cy="17.2" r="1.6" fill="#24231F"/>
      <path d="M16.8 20.2H19.2L18 21.6L16.8 20.2Z" fill="#24231F"/>
    </svg>
  `;

  function renderTabs() {
    bookTabsEl.innerHTML = "";
    bonusTabsEl.innerHTML = "";

    puzzles.forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `room-tab${idx === activeIndex ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === activeIndex ? "true" : "false");

      const solvedMark = solvedIds.has(p.id)
        ? `<span class="solved-check" title="Solved">✓</span>`
        : "";
      btn.innerHTML = `<span>${p.tabTitle}</span>${solvedMark}`;

      btn.addEventListener("click", () => loadPuzzle(idx));

      if (p.group === "book") {
        bookTabsEl.appendChild(btn);
      } else {
        bonusTabsEl.appendChild(btn);
      }
    });

    solvedCountEl.textContent = `${solvedIds.size} / ${puzzles.length}`;
  }

  function updateClueCrops(imageUrl) {
    const crops = [
      { el: clueCrop1, posY: "2%" },
      { el: clueCrop2, posY: "48.5%" },
      { el: clueCrop3, posY: "96.5%" },
    ];
    crops.forEach(({ el, posY }) => {
      el.style.backgroundImage = `url("${imageUrl}")`;
      el.style.backgroundSize = "408% auto";
      el.style.backgroundPosition = `98.5% ${posY}`;
    });
  }

  function clearMarkers() {
    roomHitOverlayEl.innerHTML = "";
  }

  function setFeedback(mode, icon, heading, text, showNext = false) {
    feedbackBox.classList.remove("is-solved", "is-hint");
    if (mode === "solved") feedbackBox.classList.add("is-solved");
    if (mode === "hint") feedbackBox.classList.add("is-hint");

    feedbackIcon.textContent = icon;
    feedbackHeading.textContent = heading;
    feedbackText.textContent = text;
    btnNextPuzzle.hidden = !showNext;
  }

  function showRevealRing(puzzle) {
    clearMarkers();
    const ring = document.createElement("div");
    ring.className = "guess-hit-ring";
    ring.style.left = `${puzzle.revealBox.left}%`;
    ring.style.top = `${puzzle.revealBox.top}%`;
    ring.style.width = `${puzzle.revealBox.width}%`;
    ring.style.height = `${puzzle.revealBox.height}%`;

    const badge = document.createElement("div");
    badge.className = "zeno-found-badge";
    badge.innerHTML = `${zenoBadgeSvg}<span>Found Zeno!</span>`;
    ring.appendChild(badge);

    roomHitOverlayEl.appendChild(ring);
  }

  function loadPuzzle(index) {
    activeIndex = index;
    hintLevel = 0;
    const p = puzzles[activeIndex];

    puzzleBadgeEl.textContent = p.badge;
    puzzleTitleEl.textContent = p.title;
    puzzleSubtitleEl.textContent = p.subtitle;
    puzzleImgEl.src = p.image;
    puzzleImgEl.alt = `${p.title} — Zeno Cat spatial puzzle spread`;
    btnHintLabel.textContent = "Hint";

    updateClueCrops(p.image);
    clearMarkers();

    if (solvedIds.has(p.id)) {
      showRevealRing(p);
      setFeedback(
        "solved",
        "✓",
        p.solvedHeading,
        p.solvedText,
        activeIndex < puzzles.length - 1
      );
    } else {
      setFeedback(
        "default",
        "?",
        "Click anywhere in the three room panels on the left to guess Zeno’s hiding spot.",
        "Tip: Compare where Maizie is standing in each panel with how Zeno sees her in the three small panels on the right.",
        false
      );
    }

    renderTabs();
  }

  function addMissMarker(xPct, yPct) {
    const existing = roomHitOverlayEl.querySelectorAll(".guess-marker");
    if (existing.length >= 3) {
      existing[0].remove();
    }
    const marker = document.createElement("div");
    marker.className = "guess-marker guess-miss";
    marker.style.left = `${xPct}%`;
    marker.style.top = `${yPct}%`;
    marker.textContent = "×";
    roomHitOverlayEl.appendChild(marker);
  }

  function handleRoomClick(event) {
    const p = puzzles[activeIndex];
    const rect = roomHitOverlayEl.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;

    if (xPct >= p.clueStartX) {
      setFeedback(
        "hint",
        "→",
        "Those are Zeno’s clues on the right!",
        "Use those three views to figure out his vantage point, then click inside the three tall room panels on the left.",
        false
      );
      return;
    }

    const t = p.target;
    if (xPct >= t.xMin && xPct <= t.xMax && yPct >= t.yMin && yPct <= t.yMax) {
      solvedIds.add(p.id);
      showRevealRing(p);
      setFeedback("solved", "✓", p.solvedHeading, p.solvedText, true);
      renderTabs();
      return;
    }

    addMissMarker(xPct, yPct);
    if (
      p.nearMiss &&
      xPct >= p.nearMiss.xMin &&
      xPct <= p.nearMiss.xMax &&
      yPct >= p.nearMiss.yMin &&
      yPct <= p.nearMiss.yMax
    ) {
      setFeedback("hint", "!", "Getting very warm!", p.nearMiss.message, false);
      return;
    }

    const targetCenterY = (t.yMin + t.yMax) / 2;
    let nudge = "Try comparing the height and angle of Zeno’s clues with where Maizie is standing.";
    if (yPct - targetCenterY > 24) {
      nudge = "Not quite there—look at the downward angle in Zeno’s clues. Try searching higher up!";
    } else if (targetCenterY - yPct > 24) {
      nudge = "Not quite there—check Zeno’s eye level in the clues. Try searching lower down!";
    }

    setFeedback("default", "×", "Not hiding there… try another spot!", nudge, false);
  }

  roomHitOverlayEl.addEventListener("click", handleRoomClick);

  function setClueZoom(open) {
    clueZoomOpen = open;
    clueDrawer.hidden = !open;
    btnZoomClues.setAttribute("aria-expanded", open ? "true" : "false");
  }

  btnZoomClues.addEventListener("click", () => setClueZoom(!clueZoomOpen));
  btnCloseClues.addEventListener("click", () => setClueZoom(false));

  btnHint.addEventListener("click", () => {
    const p = puzzles[activeIndex];
    const hintText = p.hints[Math.min(hintLevel, p.hints.length - 1)];
    const shownNum = Math.min(hintLevel + 1, p.hints.length);
    setFeedback("hint", "i", `Spatial Hint ${shownNum} of ${p.hints.length}`, hintText, false);
    if (hintLevel < p.hints.length - 1) {
      hintLevel += 1;
      btnHintLabel.textContent = "Another Hint";
    }
  });

  btnReveal.addEventListener("click", () => {
    const p = puzzles[activeIndex];
    solvedIds.add(p.id);
    showRevealRing(p);
    setFeedback("solved", "✓", p.solvedHeading, p.solvedText, true);
    renderTabs();
  });

  btnNextPuzzle.addEventListener("click", () => {
    const nextIdx = (activeIndex + 1) % puzzles.length;
    loadPuzzle(nextIdx);
  });

  // Official Reveal Page toggle
  if (btnToggleOfficialReveal && officialRevealDrawer) {
    btnToggleOfficialReveal.addEventListener("click", () => {
      const willOpen = officialRevealDrawer.hidden;
      officialRevealDrawer.hidden = !willOpen;
      btnToggleOfficialReveal.setAttribute("aria-expanded", willOpen ? "true" : "false");
      btnToggleOfficialReveal.textContent = willOpen
        ? "Hide Official Reveal Page"
        : "Show Official Reveal Page";
    });
  }

  loadPuzzle(0);

  /* ========================================================================
     Waitlist / Launch Notification Form
     ======================================================================== */
  const notifyForm = document.getElementById("notifyForm");
  const emailInput = document.getElementById("emailInput");
  const formStatus = document.getElementById("formStatus");

  notifyForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      formStatus.classList.add("is-error");
      formStatus.textContent = "Please enter a valid email address so we can send you a launch note.";
      emailInput.focus();
      return;
    }

    const submitBtn = notifyForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : "Notify Me";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Saving…";
    }
    formStatus.classList.remove("is-error");
    formStatus.textContent = "";

    try {
      const resp = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          locale: "en",
          sourcePath: window.location.pathname,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "Unable to save right now.");
      }

      formStatus.classList.remove("is-error");
      formStatus.textContent = data.alreadySubscribed
        ? `You’re already on the list! We’ll email ${email} as soon as Zeno launches.`
        : `Thank you! We’ve added ${email} to the Zeno Cat launch list.`;
      emailInput.value = "";
    } catch (err) {
      formStatus.classList.add("is-error");
      formStatus.textContent =
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong saving your email. Please try again in a moment.";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });
})();
