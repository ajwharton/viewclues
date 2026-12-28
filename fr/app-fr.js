(() => {
  "use strict";

  /* ========================================================================
     Hero Cover & Spread Switcher (French)
     ======================================================================== */
  const heroSpreads = [
    {
      src: "/zeno/assets/album/page-13.jpg",
      label: "Couverture · Zeno (Chat, où es-tu ?)",
      alt: "Couverture originale de Zeno (Cat, Where Are You?) par CJ Risley et Nip Rogers",
      isCover: true,
    },
    {
      src: "/zeno/assets/album/page-12.jpg",
      label: "Quatrième de couverture · Un album View Clue",
      alt: "Quatrième de couverture de l'album avec le sceau View Clue",
      isCover: true,
    },
    {
      src: "/zeno/assets/album/page-01.jpg",
      label: "Ouverture · Apprendre à se cacher dans les bois",
      alt: "Double-page de la forêt présentant Zeno au printemps, en été et en automne",
      isCover: false,
    },
    {
      src: "/zeno/assets/album/page-04.jpg",
      label: "Planche-énigme · L’Atelier d’art",
      alt: "Planche de l'atelier d'art où Maizie cherche Zeno avec ses trois indices visuels",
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
     Inside the Book: Opening Story Preview Flipbook (French)
     ======================================================================== */
  const storySpreads = [
    {
      src: "/zeno/assets/album/page-15.jpg",
      thumbLabel: "Épigraphe",
      tag: "Épigraphe & Dédicace",
      title: "« Les enfants et les chats sont un paradoxe. »",
      caption:
        "L’album s’ouvre sur une citation classique de 1955 tirée du <em>Book of Cats</em> de Walter Chandoha et une dédicace aux enfants et petits-enfants des créateurs.",
    },
    {
      src: "/zeno/assets/album/page-11.jpg",
      thumbLabel: "La forêt",
      tag: "Première double-page",
      title: "« Contre toute attente, Zeno vécut longtemps dans les bois. Seul. »",
      caption:
        "Sur les hauteurs de la vallée boisée se dresse une maison paisible — et tout en bas, un petit chat tigré arborant le classique « M » sur le front survit seul parmi les arbres.",
    },
    {
      src: "/zeno/assets/album/page-01.jpg",
      thumbLabel: "Indices visuels",
      tag: "Découvrir les « View Clues »",
      title: "« Pour survivre, il apprit à se cacher des prédateurs comme de ses proies. »",
      caption:
        "Au printemps, en été et en automne, le lecteur observe Zeno dans les bois en parallèle des trois vignettes de droite montrant ce que Zeno voit.",
    },
    {
      src: "/zeno/assets/album/page-02.jpg",
      thumbLabel: "L’hiver",
      tag: "Le tournant",
      title: "« Même Zeno ne pouvait se cacher de la fureur glacée de l’hiver. »",
      caption:
        "Lorsque la neige recouvre la forêt, Zeno marche longuement jusqu’à apercevoir une maison chaleureusement éclairée au crépuscule.",
    },
    {
      src: "/zeno/assets/album/page-03.jpg",
      thumbLabel: "Maizie",
      tag: "Un accueil plein de douceur",
      title: "« N’aie pas peur. Ici, tu seras au chaud et au sec. »",
      caption:
        "Maizie reste immobile et lui parle d’une voix rassurante, connaissant bien les habitudes des animaux — jusqu’à ce que Zeno la suive prudemment par la porte arrière.",
    },
    {
      src: "/zeno/assets/album/page-08.jpg",
      thumbLabel: "La cuisine",
      tag: "Dans la maison",
      title: "Une soucoupe de lait — et une caisse nommée ZENO",
      caption:
        "Maizie accroche son manteau, verse du lait à son visiteur et grimpe sur une chaise-escabeau pour attraper la caisse en bois ZENO Tomatoes afin de lui préparer un lit.",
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
    flipbookImg.alt = `${item.tag} : ${item.title}`;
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
     Interactive Spatial Puzzles Data (French)
     ======================================================================== */
  const puzzles = [
    {
      id: "art-room",
      group: "book",
      badge: "Planche originale de l’album",
      tabTitle: "L’Atelier d’art",
      title: "L’Atelier d’art",
      subtitle: "Maizie cherche derrière le piano, sur le tapis et par-dessus le fauteuil.",
      image: "/zeno/assets/album/page-04.jpg",
      clueStartX: 74.5,
      target: { xMin: 34.5, xMax: 44.5, yMin: 71, yMax: 95 },
      revealBox: { left: 34.8, top: 72.5, width: 9.2, height: 21.5 },
      nearMiss: {
        xMin: 25,
        xMax: 35,
        yMin: 66,
        yMax: 98,
        message: "Très proche ! Le fauteuil à bascule a aussi de l’osier — regardez juste à côté pour une cachette encore plus douillette !",
      },
      hints: [
        "Observez bien les croisillons sombres qui encadrent les trois indices de Zeno. Quel objet dans la pièce possède un treillis tressé ?",
        "Regardez au premier plan du volet central : il y a un petit pouf en osier sur lequel repose un livre avec un chat.",
      ],
      solvedHeading: "Bravo ! Vous avez trouvé Zeno — dans le pouf en osier !",
      solvedText:
        "Les trois vues de Zeno sont encadrées par les croisillons en osier, au ras du sol, tandis que Maizie s’agenouille près du piano, rampe sur le tapis et se penche par-dessus le fauteuil.",
    },
    {
      id: "bedroom",
      group: "book",
      badge: "Planche originale de l’album",
      tabTitle: "La Chambre",
      title: "La Chambre",
      subtitle: "Maizie grimpe vers les peluches, regarde sous le lit et ouvre l’armoire.",
      image: "/zeno/assets/album/page-10.jpg",
      clueStartX: 74.5,
      target: { xMin: 20.5, xMax: 56.5, yMin: 11, yMax: 42 },
      revealBox: { left: 48.5, top: 12, width: 8.5, height: 22 },
      nearMiss: {
        xMin: 25,
        xMax: 50,
        yMin: 43,
        yMax: 80,
        message: "C’est le bon meuble, mais trop bas ! Regardez le deuxième indice de Zeno : il regarde tout droit VERS LE BAS en direction de Maizie.",
      },
      hints: [
        "Dans l’indice 1, Zeno regarde à travers des barreaux en bois à hauteur du canard en peluche. Dans l’indice 2, il plonge son regard droit vers le bas !",
        "Regardez tout en haut du lit superposé, juste à côté de l’armoire et au-dessus de Maizie.",
      ],
      solvedHeading: "Bravo ! Vous avez trouvé Zeno — sur le lit superposé !",
      solvedText:
        "Depuis le lit du haut, Zeno guette entre les barreaux de bois le canard en peluche, puis observe Maizie d’en haut lorsqu’elle fouille sous le lit et ouvre l’armoire.",
    },
    {
      id: "living-room",
      group: "book",
      badge: "Planche originale · Difficile",
      tabTitle: "Le Salon",
      title: "Le Salon",
      subtitle: "Maizie regarde sous la table basse, grimpe sur le canapé et guette derrière le fauteuil.",
      image: "/zeno/assets/album/page-09.jpg",
      clueStartX: 74.5,
      target: { xMin: 0.5, xMax: 13.5, yMin: 1, yMax: 24 },
      revealBox: { left: 0.8, top: 1.5, width: 6.5, height: 15.5 },
      nearMiss: {
        xMin: 44,
        xMax: 59,
        yMin: 1,
        yMax: 28,
        message: "Bonne hauteur, mais mauvaise bibliothèque ! Dans l’indice 3, la grande bibliothèque et la lampe de table sont à GAUCHE du regard de Zeno, face au fauteuil.",
      },
      hints: [
        "Dans les indices 1 et 2, Zeno regarde fortement vers le BAS vers la table ronde et le dossier du canapé — il est donc perché très haut !",
        "Dans l’indice 3, Zeno regarde à travers toute la pièce depuis l’extrême gauche vers la bibliothèque de droite et le fauteuil. Regardez tout en haut de la bibliothèque dans le premier volet.",
      ],
      solvedHeading: "Bravo ! Vous avez trouvé Zeno — en haut de la bibliothèque de gauche !",
      solvedText:
        "Perché au sommet de la grande bibliothèque tout à gauche, Zeno domine la table basse et le canapé, puis regarde en face, au-delà de la lampe et de l’autre bibliothèque, jusqu’au fauteuil.",
    },
    {
      id: "kitchen",
      group: "bonus",
      badge: "Pièce concept (compagnon numérique)",
      tabTitle: "La Cuisine",
      title: "La Cuisine",
      subtitle: "Maizie rampe sous la table, ouvre un placard bas et inspecte le garde-manger.",
      image: "/zeno/assets/puzzle-kitchen.jpg",
      clueStartX: 74.5,
      target: { xMin: 41.5, xMax: 54.5, yMin: 15, yMax: 42 },
      revealBox: { left: 42.5, top: 17.5, width: 11.2, height: 19 },
      nearMiss: {
        xMin: 42,
        xMax: 54,
        yMin: 42,
        yMax: 65,
        message: "Bon appareil — mais cherchez plus haut ! Remarquez que Zeno regarde vers le bas derrière la boîte de céréales et le bocal à biscuits.",
      },
      hints: [
        "Observez les deux objets tout près du museau de Zeno dans les indices 1 et 2 : une boîte de céréales et un bocal à biscuits.",
        "Repérez la boîte de céréales et le bocal posés en hauteur dans les volets du milieu et de droite — Zeno est perché juste à côté !",
      ],
      solvedHeading: "Bravo ! Vous avez trouvé Zeno — sur le dessus du réfrigérateur !",
      solvedText:
        "Blotti derrière la boîte de céréales et le bocal à biscuits au sommet du réfrigérateur, Zeno a une vue plongeante sur Maizie sous la table, dans le placard et devant le garde-manger.",
    },
    {
      id: "hallway",
      group: "bonus",
      badge: "Pièce concept (compagnon numérique)",
      tabTitle: "L’Escalier",
      title: "L’Entrée & l’Escalier",
      subtitle: "Maizie fouille derrière les manteaux, sous le banc et près de l’horloge comtoise.",
      image: "/zeno/assets/puzzle-hallway.jpg",
      clueStartX: 74.5,
      target: { xMin: 29.5, xMax: 74.2, yMin: 3, yMax: 56 },
      revealBox: { left: 59.5, top: 6, width: 14, height: 22 },
      nearMiss: {
        xMin: 26,
        xMax: 47,
        yMin: 64,
        yMax: 90,
        message: "Trop bas ! Zeno regarde vers le bas à travers des barreaux verticaux en bois — remontez le long de la rampe d’escalier.",
      },
      hints: [
        "Chacun des trois indices de Zeno est découpé par de grands barreaux verticaux en bois — et son regard plonge vers Maizie.",
        "Suivez l’escalier en bois vers le palier supérieur et sa balustrade dans les volets central et droit.",
      ],
      solvedHeading: "Bravo ! Vous avez trouvé Zeno — derrière la balustrade de l’escalier !",
      solvedText:
        "Depuis le palier de l’escalier, Zeno épie entre les barreaux verticaux tandis que Maizie cherche derrière les manteaux, sous le banc et à côté de la grande horloge.",
    },
  ];

  // State
  const solvedIds = new Set();
  let activeIndex = 0;
  let hintLevel = 0;
  let clueZoomOpen = false;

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
        ? `<span class="solved-check" title="Résolu">✓</span>`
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
    badge.innerHTML = `${zenoBadgeSvg}<span>Zeno trouvé !</span>`;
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
    puzzleImgEl.alt = `${p.title} — Énigme spatiale Zeno Chat`;
    btnHintLabel.textContent = "Indice";

    updateClueCrops(p.image);
    clearMarkers();

    if (solvedIds.has(p.id)) {
      showRevealRing(p);
      setFeedback("solved", "✓", p.solvedHeading, p.solvedText, activeIndex < puzzles.length - 1);
    } else {
      setFeedback(
        "default",
        "?",
        "Cliquez dans les trois volets de la pièce à gauche pour deviner la cachette de Zeno.",
        "Astuce : comparez la position de Maizie dans chaque volet avec l’angle sous lequel Zeno la voit dans les trois vignettes à droite.",
        false
      );
    }

    renderTabs();
  }

  function addMissMarker(xPct, yPct) {
    const existing = roomHitOverlayEl.querySelectorAll(".guess-marker");
    if (existing.length >= 3) existing[0].remove();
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
        "Ce sont les indices de Zeno à droite !",
        "Servez-vous de ces trois vues pour deviner son point d’observation, puis cliquez dans les trois grands volets de la pièce à gauche.",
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
      setFeedback("hint", "!", "Vous brûlez !", p.nearMiss.message, false);
      return;
    }

    const targetCenterY = (t.yMin + t.yMax) / 2;
    let nudge = "Comparez la hauteur et l’angle des indices de Zeno avec l’endroit où se trouve Maizie.";
    if (yPct - targetCenterY > 24) {
      nudge = "Pas tout à fait — regardez l’angle plongeant dans les indices de Zeno. Cherchez plus haut !";
    } else if (targetCenterY - yPct > 24) {
      nudge = "Pas tout à fait — observez la hauteur du regard de Zeno dans ses indices. Cherchez plus bas !";
    }

    setFeedback("default", "×", "Il ne se cache pas là… essayez un autre endroit !", nudge, false);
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
    setFeedback("hint", "i", `Indice spatial ${shownNum} sur ${p.hints.length}`, hintText, false);
    if (hintLevel < p.hints.length - 1) {
      hintLevel += 1;
      btnHintLabel.textContent = "Autre indice";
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
    loadPuzzle((activeIndex + 1) % puzzles.length);
  });

  if (btnToggleOfficialReveal && officialRevealDrawer) {
    btnToggleOfficialReveal.addEventListener("click", () => {
      const willOpen = officialRevealDrawer.hidden;
      officialRevealDrawer.hidden = !willOpen;
      btnToggleOfficialReveal.setAttribute("aria-expanded", willOpen ? "true" : "false");
      btnToggleOfficialReveal.textContent = willOpen
        ? "Masquer la page de révélation"
        : "Voir la page de révélation";
    });
  }

  loadPuzzle(0);

  /* ========================================================================
     Waitlist Form (French)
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
      formStatus.textContent = "Veuillez saisir une adresse courriel valide afin que nous puissions vous avertir.";
      emailInput.focus();
      return;
    }

    const submitBtn = notifyForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : "M’avertir";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Enregistrement…";
    }
    formStatus.classList.remove("is-error");
    formStatus.textContent = "";

    try {
      const resp = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          locale: "fr",
          sourcePath: window.location.pathname,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "Impossible d’enregistrer pour le moment.");
      }

      formStatus.classList.remove("is-error");
      formStatus.textContent = data.alreadySubscribed
        ? `Vous êtes déjà inscrit(e) ! Nous écrirons à ${email} dès la sortie de Zeno.`
        : `Merci ! Nous avons bien ajouté ${email} à la liste de lancement de Zeno.`;
      emailInput.value = "";
    } catch (err) {
      formStatus.classList.add("is-error");
      formStatus.textContent =
        "Une erreur est survenue lors de l’enregistrement. Veuillez réessayer dans un instant.";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });
})();
