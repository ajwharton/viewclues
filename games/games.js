(() => {
  "use strict";

  /* ========================================================================
     Tab Switcher Between the 4 Games
     ======================================================================== */
  const gameTabs = document.querySelectorAll("button.game-tab");
  const panels = {
    match: document.getElementById("panel-match"),
    blueprint: document.getElementById("panel-blueprint"),
    magnifier: document.getElementById("panel-magnifier"),
    trail: document.getElementById("panel-trail"),
  };

  gameTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.game;
      gameTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      Object.entries(panels).forEach(([key, el]) => {
        el.hidden = key !== target;
      });
    });
  });

  /* ========================================================================
     GAME 1: MATCH THE VANTAGE
     ======================================================================== */
  const matchRooms = [
    {
      name: "The Art Room",
      img: "/zeno/assets/album/page-04.jpg",
      // Pins positioned on the left 75% room panorama (scaled 1.333x so 0..100% covers panels 1-3)
      pins: [
        { id: "A", label: "A · Piano Bench", x: 16, y: 66 },
        { id: "B", label: "B · Wicker Ottoman", x: 52, y: 82 },
        { id: "C", label: "C · Top of Bookcase", x: 76, y: 20 },
      ],
      clues: [
        {
          id: "c1",
          answer: "B",
          quote: "“Dark criss-cross lattice bars frame my view at floor level.”",
          svg: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="150" fill="#c7c6bb"/>
            <circle cx="120" cy="84" r="24" fill="#9a988c" stroke="#22211e" stroke-width="2"/>
            <path d="M98 92 Q120 112 142 92" stroke="#22211e" stroke-width="2" fill="none"/>
            <path d="M-20 40 L180 170 M30 -20 L250 130 M-20 120 L180 -10 M60 170 L260 40" stroke="#282724" stroke-width="14"/>
          </svg>`,
        },
        {
          id: "c2",
          answer: "C",
          quote: "“I’m perched high beside birdhouses, looking steeply down at the armchair.”",
          svg: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="150" fill="#c7c6bb"/>
            <polygon points="10,150 38,60 66,150" fill="#8b8a7e" stroke="#22211e" stroke-width="2"/>
            <rect x="20" y="95" width="36" height="55" fill="#9c9b90" stroke="#22211e" stroke-width="2"/>
            <circle cx="38" cy="116" r="6" fill="#22211e"/>
            <rect x="135" y="75" width="66" height="52" rx="10" fill="#a5a498" stroke="#22211e" stroke-width="2"/>
            <circle cx="168" cy="95" r="14" fill="#dcdbd1" stroke="#22211e" stroke-width="2"/>
            <path d="M120 20 L230 140" stroke="#22211e" stroke-dasharray="4 4" opacity="0.35"/>
          </svg>`,
        },
        {
          id: "c3",
          answer: "A",
          quote: "“Right above my head is a row of black-and-white piano keys.”",
          svg: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="150" fill="#c7c6bb"/>
            <rect x="0" y="0" width="240" height="42" fill="#f8f7f2" stroke="#22211e" stroke-width="2"/>
            <rect x="22" y="0" width="16" height="26" fill="#22211e"/>
            <rect x="48" y="0" width="16" height="26" fill="#22211e"/>
            <rect x="92" y="0" width="16" height="26" fill="#22211e"/>
            <rect x="118" y="0" width="16" height="26" fill="#22211e"/>
            <rect x="144" y="0" width="16" height="26" fill="#22211e"/>
            <rect x="188" y="0" width="16" height="26" fill="#22211e"/>
            <rect x="214" y="0" width="16" height="26" fill="#22211e"/>
            <ellipse cx="120" cy="112" rx="48" ry="22" fill="#a8a79c" stroke="#22211e" stroke-width="2"/>
          </svg>`,
        },
      ],
    },
    {
      name: "The Living Room",
      img: "/zeno/assets/album/page-09.jpg",
      pins: [
        { id: "A", label: "A · Top of Left Bookcase", x: 5, y: 12 },
        { id: "B", label: "B · Under Coffee Table", x: 18, y: 77 },
        { id: "C", label: "C · Behind Armchair", x: 80, y: 80 },
      ],
      clues: [
        {
          id: "l1",
          answer: "B",
          quote: "“Four wooden table legs surround me—and Maizie’s face pops down at eye level.”",
          svg: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="150" fill="#c7c6bb"/>
            <rect x="0" y="0" width="240" height="24" fill="#6f6e66" stroke="#22211e" stroke-width="2"/>
            <rect x="18" y="24" width="14" height="126" fill="#5b5a52" stroke="#22211e" stroke-width="2"/>
            <rect x="208" y="24" width="14" height="126" fill="#5b5a52" stroke="#22211e" stroke-width="2"/>
            <circle cx="120" cy="96" r="24" fill="#e6e5dc" stroke="#22211e" stroke-width="2"/>
            <circle cx="112" cy="94" r="2.5" fill="#22211e"/>
            <circle cx="128" cy="94" r="2.5" fill="#22211e"/>
            <path d="M112 104 Q120 110 128 104" stroke="#22211e" stroke-width="2" fill="none"/>
          </svg>`,
        },
        {
          id: "l2",
          answer: "A",
          quote: "“Looking steeply down from ceiling height at the round coffee table and sofa.”",
          svg: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="150" fill="#c7c6bb"/>
            <rect x="0" y="35" width="60" height="115" fill="#8b8a7e" stroke="#22211e" stroke-width="2"/>
            <ellipse cx="148" cy="76" rx="54" ry="36" fill="#a8a79c" stroke="#22211e" stroke-width="2"/>
            <rect x="128" y="64" width="22" height="16" fill="#e8e7de" stroke="#22211e" stroke-width="1.5"/>
            <rect x="155" y="70" width="20" height="14" fill="#e8e7de" stroke="#22211e" stroke-width="1.5"/>
            <circle cx="204" cy="108" r="14" fill="#dcdbd1" stroke="#22211e" stroke-width="2"/>
          </svg>`,
        },
        {
          id: "l3",
          answer: "C",
          quote: "“A dark upholstered chair back fills my left side, facing the kitchen doorway.”",
          svg: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="150" fill="#c7c6bb"/>
            <path d="M0 15 L105 32 L92 150 L0 150 Z" fill="#5e5d55" stroke="#22211e" stroke-width="2"/>
            <rect x="148" y="18" width="68" height="115" fill="#b4b3a7" stroke="#22211e" stroke-width="2"/>
            <rect x="166" y="36" width="32" height="40" fill="#3a3934" stroke="#22211e" stroke-width="1.5"/>
          </svg>`,
        },
      ],
    },
    {
      name: "The Bedroom",
      img: "/zeno/assets/album/page-10.jpg",
      pins: [
        { id: "A", label: "A · Top Bunk", x: 52, y: 24 },
        { id: "B", label: "B · ZENO Crate", x: 11, y: 86 },
        { id: "C", label: "C · Inside Wardrobe", x: 84, y: 45 },
      ],
      clues: [
        {
          id: "b1",
          answer: "C",
          quote: "“Hanging coats brush my ears as I peek out through a crack in the wooden doors.”",
          svg: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="150" fill="#35342f"/>
            <rect x="92" y="0" width="56" height="150" fill="#c7c6bb"/>
            <rect x="0" y="0" width="92" height="150" fill="#474640" stroke="#1f1e1b" stroke-width="2"/>
            <rect x="148" y="0" width="92" height="150" fill="#474640" stroke="#1f1e1b" stroke-width="2"/>
            <circle cx="120" cy="90" r="16" fill="#e5e4db" stroke="#22211e" stroke-width="2"/>
          </svg>`,
        },
        {
          id: "b2",
          answer: "A",
          quote: "“Peeking through wooden bed railings right across from the stuffed duck!”",
          svg: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="150" fill="#c7c6bb"/>
            <circle cx="184" cy="48" r="18" fill="#a8a79c" stroke="#22211e" stroke-width="2"/>
            <ellipse cx="164" cy="52" rx="10" ry="5" fill="#8b8a7e" stroke="#22211e" stroke-width="1.5"/>
            <rect x="0" y="66" width="240" height="16" fill="#8b8a7e" stroke="#22211e" stroke-width="2"/>
            <rect x="28" y="82" width="12" height="68" fill="#8b8a7e" stroke="#22211e" stroke-width="2"/>
            <rect x="78" y="82" width="12" height="68" fill="#8b8a7e" stroke="#22211e" stroke-width="2"/>
            <rect x="128" y="82" width="12" height="68" fill="#8b8a7e" stroke="#22211e" stroke-width="2"/>
            <rect x="178" y="82" width="12" height="68" fill="#8b8a7e" stroke="#22211e" stroke-width="2"/>
          </svg>`,
        },
        {
          id: "b3",
          answer: "B",
          quote: "“Wooden box walls hug my sides on the floor beside Maizie’s cowboy boots.”",
          svg: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="150" fill="#c7c6bb"/>
            <rect x="0" y="102" width="240" height="48" fill="#77766c" stroke="#22211e" stroke-width="2"/>
            <path d="M90 102 L90 42 L114 42 L114 102 M130 102 L130 42 L154 42 L154 102" fill="#9a988c" stroke="#22211e" stroke-width="2"/>
            <rect x="0" y="0" width="26" height="150" fill="#5e5d55"/>
            <rect x="214" y="0" width="26" height="150" fill="#5e5d55"/>
          </svg>`,
        },
      ],
    },
  ];

  let matchIdx = 0;
  let selectedClueId = null;
  let matchedMap = {}; // clueId -> pinId

  const matchLevelPills = document.getElementById("matchLevelPills");
  const matchRoomImg = document.getElementById("matchRoomImg");
  const matchPinsLayer = document.getElementById("matchPinsLayer");
  const matchCluesGrid = document.getElementById("matchCluesGrid");
  const matchStatusBar = document.getElementById("matchStatusBar");
  const matchStatusText = document.getElementById("matchStatusText");
  const matchNextBtn = document.getElementById("matchNextBtn");

  function renderMatchGame() {
    const room = matchRooms[matchIdx];
    matchRoomImg.src = room.img;
    matchLevelPills.innerHTML = "";

    matchRooms.forEach((r, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-pill${idx === matchIdx ? " is-active" : ""}`;
      btn.textContent = r.name;
      btn.addEventListener("click", () => {
        matchIdx = idx;
        selectedClueId = null;
        matchedMap = {};
        renderMatchGame();
      });
      matchLevelPills.appendChild(btn);
    });

    // Pins on room
    matchPinsLayer.innerHTML = "";
    const matchedPinIds = new Set(Object.values(matchedMap));
    room.pins.forEach((pin) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isMatched = matchedPinIds.has(pin.id);
      btn.className = `match-pin${isMatched ? " is-matched" : selectedClueId ? " is-ready" : ""}`;
      btn.style.left = `${pin.x}%`;
      btn.style.top = `${pin.y}%`;
      btn.textContent = isMatched ? `${pin.id} ✓` : pin.id;
      btn.title = pin.label;

      btn.addEventListener("click", () => {
        if (isMatched) return;
        if (!selectedClueId) {
          matchStatusText.textContent = "First tap one of the 3 View Clue cards below, then tap spot A, B, or C!";
          return;
        }
        const clue = room.clues.find((c) => c.id === selectedClueId);
        if (clue.answer === pin.id) {
          matchedMap[clue.id] = pin.id;
          selectedClueId = null;
          const totalMatched = Object.keys(matchedMap).length;
          if (totalMatched === room.clues.length) {
            matchStatusBar.classList.add("is-solved");
            matchStatusText.textContent = `Eureka! You matched all 3 vantage points in ${room.name}!`;
            matchNextBtn.hidden = false;
          } else {
            matchStatusBar.classList.remove("is-solved");
            matchStatusText.textContent = `Spot on! That clue matches ${pin.label}. Pick another clue card!`;
          }
          renderMatchGame();
        } else {
          matchStatusBar.classList.remove("is-solved");
          matchStatusText.textContent = `Not quite ${pin.label}—re-read what’s right in front of Zeno’s eyes and try another spot!`;
        }
      });
      matchPinsLayer.appendChild(btn);
    });

    // Clue cards
    matchCluesGrid.innerHTML = "";
    room.clues.forEach((clue, i) => {
      const isSolved = Boolean(matchedMap[clue.id]);
      const isSelected = selectedClueId === clue.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `match-clue-card${isSolved ? " is-solved" : isSelected ? " is-selected" : ""}`;
      btn.innerHTML = `
        <div class="match-clue-art">${clue.svg}</div>
        <span class="match-clue-tag">${isSolved ? `Matched to Spot ${matchedMap[clue.id]} ✓` : `View Clue ${i + 1}`}</span>
        <span class="match-clue-quote">${clue.quote}</span>
      `;
      btn.addEventListener("click", () => {
        if (isSolved) return;
        selectedClueId = clue.id;
        matchStatusBar.classList.remove("is-solved");
        matchStatusText.textContent = `Now tap spot A, B, or C in the room that matches View Clue ${i + 1}!`;
        renderMatchGame();
      });
      matchCluesGrid.appendChild(btn);
    });

    if (Object.keys(matchedMap).length < room.clues.length) {
      matchStatusBar.classList.remove("is-solved");
      matchNextBtn.hidden = true;
    }
  }

  matchNextBtn.addEventListener("click", () => {
    matchIdx = (matchIdx + 1) % matchRooms.length;
    selectedClueId = null;
    matchedMap = {};
    matchStatusText.textContent = "Step 1: Tap any View Clue card below to select it.";
    renderMatchGame();
  });

  renderMatchGame();

  /* ========================================================================
     GAME 2: ZENO'S BLUEPRINT (2D Top-Down Floorplan + Live Sightline Cone)
     ======================================================================== */
  const blueprints = [
    {
      name: "Living Room",
      targetQuote:
        "“From my spot, the Starry Window is on my LEFT, the Coffee Table is straight AHEAD, and the Armchair is on my RIGHT.”",
      targetSee: { left: "Window", center: "Coffee Table", right: "Armchair" },
      furniture: [
        { name: "Window", x: 185, y: 55, w: 96, h: 24 },
        { name: "Sofa", x: 325, y: 65, w: 120, h: 48 },
        { name: "Coffee Table", x: 260, y: 195, w: 92, h: 66, round: true },
        { name: "Armchair", x: 430, y: 270, w: 72, h: 68 },
        { name: "Lamp", x: 470, y: 110, w: 36, h: 36, round: true },
      ],
      perches: [
        { id: "p1", label: "Left Bookcase", x: 78, y: 120 },
        { id: "p2", label: "Kitchen Door", x: 480, y: 205 },
        { id: "p3", label: "Bottom Rug", x: 210, y: 335 },
        { id: "p4", label: "Sofa Back", x: 385, y: 52 },
      ],
      startPerch: "p3",
      startAngle: 270, // degrees: 0=East, 90=South, 180=West, 270=North
    },
    {
      name: "Art Room",
      targetQuote:
        "“From my spot, the Piano is on my LEFT, Maizie’s Desk is straight AHEAD, and the Bookshelf is on my RIGHT.”",
      targetSee: { left: "Piano", center: "Desk", right: "Bookshelf" },
      furniture: [
        { name: "Piano", x: 85, y: 175, w: 54, h: 120 },
        { name: "Desk", x: 275, y: 72, w: 126, h: 52 },
        { name: "Bookshelf", x: 465, y: 175, w: 54, h: 120 },
        { name: "Armchair", x: 445, y: 315, w: 68, h: 58 },
      ],
      perches: [
        { id: "p1", label: "Wicker Ottoman", x: 275, y: 300 },
        { id: "p2", label: "Piano Top", x: 88, y: 95 },
        { id: "p3", label: "Doorway", x: 470, y: 75 },
        { id: "p4", label: "Desk Chair", x: 275, y: 155 },
      ],
      startPerch: "p2",
      startAngle: 0,
    },
    {
      name: "Bedroom",
      targetQuote:
        "“From my spot, the Toy Shelf is on my LEFT, the Rug is straight AHEAD, and the Wardrobe is on my RIGHT.”",
      targetSee: { left: "Toy Shelf", center: "Rug", right: "Wardrobe" },
      furniture: [
        { name: "Toy Shelf", x: 90, y: 195, w: 54, h: 110 },
        { name: "Rug", x: 275, y: 245, w: 130, h: 86 },
        { name: "Wardrobe", x: 465, y: 195, w: 58, h: 110 },
        { name: "ZENO Crate", x: 140, y: 335, w: 66, h: 36 },
      ],
      perches: [
        { id: "p1", label: "Top Bunk", x: 275, y: 78 },
        { id: "p2", label: "Window Sill", x: 88, y: 80 },
        { id: "p3", label: "Wardrobe Top", x: 465, y: 95 },
        { id: "p4", label: "Near Crate", x: 275, y: 345 },
      ],
      startPerch: "p4",
      startAngle: 270,
    },
  ];

  let bpIdx = 0;
  let bpPerchId = blueprints[0].startPerch;
  let bpAngle = blueprints[0].startAngle;

  const bpLevelPills = document.getElementById("bpLevelPills");
  const blueprintSvg = document.getElementById("blueprintSvg");
  const bpTargetQuote = document.getElementById("bpTargetQuote");
  const bpSeeLeft = document.getElementById("bpSeeLeft");
  const bpSeeCenter = document.getElementById("bpSeeCenter");
  const bpSeeRight = document.getElementById("bpSeeRight");
  const bpFacingLabel = document.getElementById("bpFacingLabel");
  const bpTurnLeft = document.getElementById("bpTurnLeft");
  const bpTurnRight = document.getElementById("bpTurnRight");
  const bpStatusBar = document.getElementById("bpStatusBar");
  const bpStatusText = document.getElementById("bpStatusText");
  const bpNextBtn = document.getElementById("bpNextBtn");

  function angleToCompass(deg) {
    const norm = ((deg % 360) + 360) % 360;
    const dirs = ["East", "South-East", "South", "South-West", "West", "North-West", "North", "North-East"];
    return dirs[Math.round(norm / 45) % 8];
  }

  function normalizeDelta(deg) {
    let d = ((deg + 180) % 360 + 360) % 360 - 180;
    return d;
  }

  function computeSightline(bp, perch, angleDeg) {
    // Classify visible furniture within +/- 75 deg of facing angle into Left (-75..-18), Center (-18..18), Right (18..75)
    let left = null, center = null, right = null;
    let bestL = Infinity, bestC = Infinity, bestR = Infinity;

    bp.furniture.forEach((f) => {
      const dx = f.x - perch.x;
      const dy = f.y - perch.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 25) return;
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      const delta = normalizeDelta(ang - angleDeg);

      if (delta >= -78 && delta < -18) {
        if (dist < bestL) { bestL = dist; left = f.name; }
      } else if (delta >= -18 && delta <= 18) {
        if (dist < bestC) { bestC = dist; center = f.name; }
      } else if (delta > 18 && delta <= 78) {
        if (dist < bestR) { bestR = dist; right = f.name; }
      }
    });

    return { left: left || "Wall", center: center || "Open Floor", right: right || "Wall" };
  }

  function renderBlueprint() {
    const bp = blueprints[bpIdx];
    const perch = bp.perches.find((p) => p.id === bpPerchId) || bp.perches[0];

    bpLevelPills.innerHTML = "";
    blueprints.forEach((b, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-pill${idx === bpIdx ? " is-active" : ""}`;
      btn.textContent = b.name;
      btn.addEventListener("click", () => {
        bpIdx = idx;
        bpPerchId = b.startPerch;
        bpAngle = b.startAngle;
        renderBlueprint();
      });
      bpLevelPills.appendChild(btn);
    });

    bpTargetQuote.textContent = bp.targetQuote;
    bpFacingLabel.textContent = `Facing: ${angleToCompass(bpAngle)}`;

    // Compute live sightline
    const seen = computeSightline(bp, perch, bpAngle);
    bpSeeLeft.textContent = seen.left;
    bpSeeCenter.textContent = seen.center;
    bpSeeRight.textContent = seen.right;

    const solved =
      seen.left === bp.targetSee.left &&
      seen.center === bp.targetSee.center &&
      seen.right === bp.targetSee.right;

    if (solved) {
      bpStatusBar.classList.add("is-solved");
      bpStatusText.textContent = `Eureka! From ${perch.label} facing ${angleToCompass(bpAngle)}, Zeno sees that exact view!`;
      bpNextBtn.hidden = false;
    } else {
      bpStatusBar.classList.remove("is-solved");
      bpStatusText.textContent = "Tap any perch dot on the floorplan and turn Zeno’s view until Left · Center · Right match!";
      bpNextBtn.hidden = true;
    }

    // Build SVG floorplan
    const coneLen = 230;
    const a1 = ((bpAngle - 52) * Math.PI) / 180;
    const a2 = ((bpAngle + 52) * Math.PI) / 180;
    const x1 = perch.x + Math.cos(a1) * coneLen;
    const y1 = perch.y + Math.sin(a1) * coneLen;
    const x2 = perch.x + Math.cos(a2) * coneLen;
    const y2 = perch.y + Math.sin(a2) * coneLen;

    let svg = `
      <rect x="18" y="18" width="524" height="364" rx="4" fill="#efeee8" stroke="#22211e" stroke-width="3"/>
      <text x="32" y="38" font-family="Inter, sans-serif" font-size="11" letter-spacing="1.5" fill="#69675e">TOP-DOWN FLOORPLAN · ${bp.name.toUpperCase()}</text>
      <!-- Sightline cone -->
      <path d="M ${perch.x} ${perch.y} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${coneLen} ${coneLen} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z"
            fill="${solved ? "rgba(47, 75, 60, 0.22)" : "rgba(181, 79, 42, 0.16)"}"
            stroke="${solved ? "#2f4b3c" : "#b54f2a"}" stroke-width="1.5" stroke-dasharray="5 4"/>
    `;

    // Furniture
    bp.furniture.forEach((f) => {
      if (f.round) {
        svg += `<ellipse cx="${f.x}" cy="${f.y}" rx="${f.w / 2}" ry="${f.h / 2}" fill="#d6d5ca" stroke="#22211e" stroke-width="2"/>`;
      } else {
        svg += `<rect x="${f.x - f.w / 2}" y="${f.y - f.h / 2}" width="${f.w}" height="${f.h}" rx="4" fill="#d6d5ca" stroke="#22211e" stroke-width="2"/>`;
      }
      svg += `<text x="${f.x}" y="${f.y + 4}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#1f1e1b">${f.name}</text>`;
    });

    // Clickable Perch Dots
    bp.perches.forEach((p) => {
      const isHere = p.id === perch.id;
      svg += `
        <g class="bp-perch-node" data-perch="${p.id}" style="cursor:pointer;">
          <circle cx="${p.x}" cy="${p.y}" r="${isHere ? 18 : 13}" fill="${isHere ? "#1f1e1b" : "#faf9f5"}" stroke="#1f1e1b" stroke-width="2"/>
          <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-family="Inter, sans-serif" font-size="${isHere ? 12 : 10}" font-weight="700" fill="${isHere ? "#ffffff" : "#1f1e1b"}">${isHere ? "Z" : "•"}</text>
          <text x="${p.x}" y="${p.y + 30}" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#46453e">${p.label}</text>
        </g>
      `;
    });

    blueprintSvg.innerHTML = svg;
    blueprintSvg.querySelectorAll(".bp-perch-node").forEach((node) => {
      node.addEventListener("click", () => {
        bpPerchId = node.dataset.perch;
        renderBlueprint();
      });
    });
  }

  bpTurnLeft.addEventListener("click", () => {
    bpAngle = (bpAngle - 45 + 360) % 360;
    renderBlueprint();
  });

  bpTurnRight.addEventListener("click", () => {
    bpAngle = (bpAngle + 45) % 360;
    renderBlueprint();
  });

  bpNextBtn.addEventListener("click", () => {
    bpIdx = (bpIdx + 1) % blueprints.length;
    bpPerchId = blueprints[bpIdx].startPerch;
    bpAngle = blueprints[bpIdx].startAngle;
    renderBlueprint();
  });

  renderBlueprint();

  /* ========================================================================
     GAME 3: THE CURIOSITY MAGNIFIER (Live Lens Scavenger Hunt)
     ======================================================================== */
  const magSpreads = [
    {
      name: "Living Room",
      img: "/zeno/assets/album/page-09.jpg",
      items: [
        {
          id: "achilles",
          title: "Achilles & the Tortoise",
          hint: "A small dark book on the lower foreground table.",
          fact: "Named after Zeno of Elea’s most famous paradox about a race that never seems to end!",
          x: 29, y: 90, r: 9,
        },
        {
          id: "lr-duck",
          title: "Grandfather’s Wooden Duck",
          hint: "Look high up on top of the tall bookcase next to the kitchen doorway.",
          fact: "Maizie’s grandfather loves ducks—there are 8 hidden throughout the book!",
          x: 55.5, y: 7.5, r: 7,
        },
        {
          id: "lr-window",
          title: "The Starry Night Window",
          hint: "Look past the curtains on the left wall.",
          fact: "Snowflakes and winter stars twinkle outside while Zeno stays warm indoors.",
          x: 11.5, y: 24, r: 9,
        },
      ],
    },
    {
      name: "Art Room",
      img: "/zeno/assets/album/page-04.jpg",
      items: [
        {
          id: "gallery",
          title: "Maizie’s Spirograph™ Gallery",
          hint: "Pinned high on the wall above the upright piano.",
          fact: "Maizie loves blending math and art with geometric rosette curves!",
          x: 19, y: 17, r: 9,
        },
        {
          id: "aprils",
          title: "April’s Kittens Book",
          hint: "Resting on top of the wicker ottoman in the middle panel.",
          fact: "A tribute to Clare Turlay Newberry’s beloved 1940 cat picture book.",
          x: 38.5, y: 77, r: 7,
        },
        {
          id: "frog",
          title: "Grandmother’s Frog Figurine",
          hint: "Sitting on the lower shelf of the bookcase in the third panel.",
          fact: "Maizie’s grandmother gave the family 5 frog treasures hidden in the house!",
          x: 60.5, y: 47, r: 7,
        },
        {
          id: "birdhouse",
          title: "Maizie’s Birdhouse",
          hint: "Perched high on top of the bookcase in the third panel.",
          fact: "Maizie loves birds—there are 3 wooden birdhouses tucked around the book!",
          x: 56, y: 13, r: 7,
        },
      ],
    },
    {
      name: "Bedroom",
      img: "/zeno/assets/album/page-10.jpg",
      items: [
        {
          id: "crate",
          title: "ZENO Tomatoes Crate",
          hint: "Sitting on the floorboards near the bottom-left corner.",
          fact: "Notice the mathematician’s crossbar on the Z—and the secret Zeno of Elea joke!",
          x: 8.5, y: 86, r: 9,
        },
        {
          id: "plucky",
          title: "Grandfather’s Duck on the Wardrobe",
          hint: "Sitting high on top of the tall wooden wardrobe.",
          fact: "One of the family’s 8 model ducks—and a nod to Byron’s favorite duck, Plucky!",
          x: 66, y: 11, r: 7,
        },
        {
          id: "globe",
          title: "Maizie’s Tilted Globe",
          hint: "Right next to the duck on top of the wardrobe.",
          fact: "Earth’s 23.5° axial tilt is what gives Maizie’s woods spring, summer, autumn, and winter!",
          x: 60.5, y: 9.5, r: 7,
        },
      ],
    },
  ];

  let magIdx = 0;
  const magFound = new Set();

  const magLevelPills = document.getElementById("magLevelPills");
  const magStage = document.getElementById("magStage");
  const magImg = document.getElementById("magImg");
  const magLens = document.getElementById("magLens");
  const magPinsLayer = document.getElementById("magPinsLayer");
  const magChecklist = document.getElementById("magChecklist");
  const magStatusBar = document.getElementById("magStatusBar");
  const magStatusText = document.getElementById("magStatusText");
  const magNextBtn = document.getElementById("magNextBtn");

  function renderMagnifier() {
    const spread = magSpreads[magIdx];
    magImg.src = spread.img;
    magLens.style.backgroundImage = `url("${spread.img}")`;

    magLevelPills.innerHTML = "";
    magSpreads.forEach((s, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-pill${idx === magIdx ? " is-active" : ""}`;
      btn.textContent = s.name;
      btn.addEventListener("click", () => {
        magIdx = idx;
        renderMagnifier();
      });
      magLevelPills.appendChild(btn);
    });

    magPinsLayer.innerHTML = "";
    magChecklist.innerHTML = "";
    let foundHere = 0;

    spread.items.forEach((item) => {
      const isFound = magFound.has(item.id);
      if (isFound) {
        foundHere += 1;
        const pin = document.createElement("div");
        pin.className = "mag-found-pin";
        pin.style.left = `${item.x}%`;
        pin.style.top = `${item.y}%`;
        pin.textContent = "✓";
        magPinsLayer.appendChild(pin);
      }

      const card = document.createElement("div");
      card.className = `mag-item${isFound ? " is-found" : ""}`;
      card.innerHTML = `
        <div class="mag-item-head">
          <span>${item.title}</span>
          <span>${isFound ? "Found ✓" : "Find"}</span>
        </div>
        <p class="mag-item-fact">${isFound ? item.fact : item.hint}</p>
      `;
      magChecklist.appendChild(card);
    });

    if (foundHere === spread.items.length) {
      magStatusBar.classList.add("is-solved");
      magStatusText.textContent = `All ${spread.items.length} heirlooms found in ${spread.name}!`;
      magNextBtn.hidden = false;
    } else {
      magStatusBar.classList.remove("is-solved");
      magStatusText.textContent = `Found ${foundHere} of ${spread.items.length} heirlooms in ${spread.name}. Slide to magnify and click!`;
      magNextBtn.hidden = true;
    }
  }

  function updateLensPosition(clientX, clientY) {
    const rect = magStage.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      magLens.style.display = "none";
      return;
    }
    const zoom = 2.4;
    magLens.style.display = "block";
    magLens.style.left = `${x}px`;
    magLens.style.top = `${y}px`;
    magLens.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
    magLens.style.backgroundPosition = `${-(x * zoom - 74)}px ${-(y * zoom - 74)}px`;
  }

  magStage.addEventListener("pointermove", (e) => updateLensPosition(e.clientX, e.clientY));
  magStage.addEventListener("pointerleave", () => { magLens.style.display = "none"; });

  magStage.addEventListener("click", (e) => {
    const rect = magStage.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const spread = magSpreads[magIdx];

    const hit = spread.items.find(
      (item) => !magFound.has(item.id) && Math.hypot(xPct - item.x, yPct - item.y) <= item.r
    );

    if (hit) {
      magFound.add(hit.id);
      renderMagnifier();
      magStatusText.textContent = `Discovered: ${hit.title}! — ${hit.fact}`;
    } else {
      magStatusText.textContent = "Keep scanning with the magnifier—check the hints on the right!";
    }
  });

  magNextBtn.addEventListener("click", () => {
    magIdx = (magIdx + 1) % magSpreads.length;
    renderMagnifier();
  });

  renderMagnifier();

  /* ========================================================================
     GAME 4: ZENO'S FOOTPRINT TRAIL (Spatial Logic Deduction Riddles)
     ======================================================================== */
  const trailSpots = [
    { id: "bookcase", title: "Top of Bookcase", room: "Living Room", meta: "High perch · Open view · Near starry window" },
    { id: "ottoman", title: "Wicker Ottoman", room: "Art Room", meta: "Floor level · Criss-cross lattice · Under a cat book" },
    { id: "bunk", title: "Top Bunk", room: "Bedroom", meta: "High perch · Wooden guard rail · Eye-level with toys" },
    { id: "fridge", title: "Top of Fridge", room: "Kitchen", meta: "High perch · Behind cereal box & cookie jar" },
    { id: "stairs", title: "Stair Landing", room: "Hallway", meta: "High perch · Vertical wooden banister bars" },
    { id: "table", title: "Under Coffee Table", room: "Living Room", meta: "Floor level · Four wooden legs · Cozy rug" },
  ];

  const trailRiddles = [
    {
      name: "Trail 1",
      answer: "ottoman",
      clues: [
        "1. I am down at floor level—I look straight across at Maizie’s socks.",
        "2. Dark criss-crossing bars frame my entire view.",
        "3. A beloved cat picture book is resting right on my roof.",
      ],
    },
    {
      name: "Trail 2",
      answer: "bunk",
      clues: [
        "1. I am perched high up, looking straight down at Maizie’s ponytail.",
        "2. Wooden railings stand right in front of my whiskers.",
        "3. A stuffed duck sits across from me at eye level.",
      ],
    },
    {
      name: "Trail 3",
      answer: "fridge",
      clues: [
        "1. I am perched high above the floor with a bird’s-eye view.",
        "2. There are no railings or lattice bars blocking my view.",
        "3. A cereal box and a glass cookie jar sit right beside my nose.",
      ],
    },
    {
      name: "Trail 4",
      answer: "bookcase",
      clues: [
        "1. I am high up near the ceiling in the Living Room.",
        "2. I look steeply down at both a round coffee table and a sofa.",
        "3. The starry winter window is right beside my perch.",
      ],
    },
    {
      name: "Trail 5",
      answer: "stairs",
      clues: [
        "1. I am looking down from an elevated landing.",
        "2. Tall vertical wooden spindles divide my view into stripes.",
        "3. Below me, Maizie checks behind coats and a grandfather clock.",
      ],
    },
  ];

  let trailIdx = 0;
  let eliminated = new Set();
  let trailSolved = false;

  const trailLevelPills = document.getElementById("trailLevelPills");
  const trailRiddleLabel = document.getElementById("trailRiddleLabel");
  const trailClueList = document.getElementById("trailClueList");
  const trailSpotsGrid = document.getElementById("trailSpotsGrid");
  const trailStatusBar = document.getElementById("trailStatusBar");
  const trailStatusText = document.getElementById("trailStatusText");
  const trailNextBtn = document.getElementById("trailNextBtn");

  function renderTrail() {
    const riddle = trailRiddles[trailIdx];

    trailLevelPills.innerHTML = "";
    trailRiddles.forEach((r, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-pill${idx === trailIdx ? " is-active" : ""}`;
      btn.textContent = r.name;
      btn.addEventListener("click", () => {
        trailIdx = idx;
        eliminated = new Set();
        trailSolved = false;
        renderTrail();
      });
      trailLevelPills.appendChild(btn);
    });

    trailRiddleLabel.textContent = `${riddle.name} of ${trailRiddles.length} · Zeno’s 3 Clues`;
    trailClueList.innerHTML = riddle.clues.map((c) => `<li>${c}</li>`).join("");

    trailSpotsGrid.innerHTML = "";
    trailSpots.forEach((spot) => {
      const isOut = eliminated.has(spot.id);
      const isWinner = trailSolved && spot.id === riddle.answer;

      const card = document.createElement("div");
      card.className = `trail-spot${isWinner ? " is-winner" : isOut ? " is-eliminated" : ""}`;
      card.innerHTML = `
        <div class="trail-spot-head">
          <span class="trail-spot-title">${spot.title}</span>
          <span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--ink-500);">${spot.room}</span>
        </div>
        <span class="trail-spot-meta">${spot.meta}</span>
        <div class="trail-spot-actions">
          <button type="button" class="trail-mini-btn" data-elim="${spot.id}">${isOut ? "Restore" : "Cross Out"}</button>
          <button type="button" class="trail-mini-btn is-primary" data-catch="${spot.id}">Catch Zeno!</button>
        </div>
      `;

      card.querySelector(`[data-elim="${spot.id}"]`).addEventListener("click", () => {
        if (trailSolved) return;
        if (eliminated.has(spot.id)) eliminated.delete(spot.id);
        else eliminated.add(spot.id);
        renderTrail();
      });

      card.querySelector(`[data-catch="${spot.id}"]`).addEventListener("click", () => {
        if (trailSolved) return;
        if (spot.id === riddle.answer) {
          trailSolved = true;
          trailStatusBar.classList.add("is-solved");
          trailStatusText.textContent = `Eureka! You tracked Zeno straight to ${spot.title} (${spot.room})!`;
          trailNextBtn.hidden = false;
          renderTrail();
        } else {
          eliminated.add(spot.id);
          trailStatusBar.classList.remove("is-solved");
          trailStatusText.textContent = `Not ${spot.title}—I crossed it out for you. Re-check all 3 clues!`;
          renderTrail();
        }
      });

      trailSpotsGrid.appendChild(card);
    });

    if (!trailSolved) {
      trailStatusBar.classList.remove("is-solved");
      trailNextBtn.hidden = true;
    }
  }

  trailNextBtn.addEventListener("click", () => {
    trailIdx = (trailIdx + 1) % trailRiddles.length;
    eliminated = new Set();
    trailSolved = false;
    trailStatusText.textContent = "Eliminate impossible spots or tap “Catch Zeno!” when you’re sure.";
    renderTrail();
  });

  renderTrail();
})();
