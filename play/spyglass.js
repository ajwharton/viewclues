(() => {
  "use strict";

  const CLUE_LINES = [
    "I’ll give you a clue –",
    "These are my views,",
    "when I look at you.",
  ];

  // State
  let activeSlot = 0;
  let capturedClues = [null, null, null]; // dataURL strings
  let stream = null;
  let facingMode = "environment";
  let rafId = null;

  // Offscreen processing canvases for fast mobile graphite filter
  const workCanvas = document.createElement("canvas");
  const workCtx = workCanvas.getContext("2d", { willReadFrequently: true });
  const blurCanvas = document.createElement("canvas");
  const blurCtx = blurCanvas.getContext("2d", { willReadFrequently: true });

  // DOM
  const hiderPanel = document.getElementById("hiderPanel");
  const seekerPanel = document.getElementById("seekerPanel");
  const activeSlotBadge = document.getElementById("activeSlotBadge");
  const sketchSlider = document.getElementById("sketchSlider");

  const rawVideo = document.getElementById("rawVideo");
  const sketchCanvas = document.getElementById("sketchCanvas");
  const sketchCtx = sketchCanvas.getContext("2d", { willReadFrequently: true });
  const cameraPlaceholder = document.getElementById("cameraPlaceholder");
  const viewfinderCaption = document.getElementById("viewfinderCaption");
  const viewfinderCat = document.getElementById("viewfinderCat");
  const viewfinderText = document.getElementById("viewfinderText");
  const liveControls = document.getElementById("liveControls");

  const btnStartCamera = document.getElementById("btnStartCamera");
  const btnUseNativeCamera = document.getElementById("btnUseNativeCamera");
  const btnSnapClue = document.getElementById("btnSnapClue");
  const btnFlipCamera = document.getElementById("btnFlipCamera");
  const btnNativeFallback = document.getElementById("btnNativeFallback");
  const btnStopCamera = document.getElementById("btnStopCamera");
  const nativeFileInput = document.getElementById("nativeFileInput");

  const clueSlotEls = document.querySelectorAll(".clue-slot");
  const handoffHint = document.getElementById("handoffHint");
  const btnStartHunt = document.getElementById("btnStartHunt");

  const seekerStrip = document.getElementById("seekerStrip");
  const eurekaBanner = document.getElementById("eurekaBanner");
  const btnBackToEdit = document.getElementById("btnBackToEdit");
  const btnFoundIt = document.getElementById("btnFoundIt");
  const btnDownloadCard = document.getElementById("btnDownloadCard");
  const btnNewGame = document.getElementById("btnNewGame");

  /* ========================================================================
     Graphite & Toned-Paper Sketch Filter (Color-Dodge Pencil Algorithm)
     Tuned to match Zeno Cat's sage-parchment paper (#d4d3c8) + charcoal ink (#22211e)
     ======================================================================== */
  function renderGraphiteSketch(source, targetCanvas, targetCtx, width, height) {
    if (workCanvas.width !== width || workCanvas.height !== height) {
      workCanvas.width = width;
      workCanvas.height = height;
      blurCanvas.width = width;
      blurCanvas.height = height;
    }

    // Center-crop source to match target aspect ratio
    const srcW = source.videoWidth || source.naturalWidth || source.width;
    const srcH = source.videoHeight || source.naturalHeight || source.height;
    if (!srcW || !srcH) return;

    const targetRatio = width / height;
    const srcRatio = srcW / srcH;
    let sx = 0, sy = 0, sw = srcW, sh = srcH;
    if (srcRatio > targetRatio) {
      sw = srcH * targetRatio;
      sx = (srcW - sw) / 2;
    } else {
      sh = srcW / targetRatio;
      sy = (srcH - sh) / 2;
    }

    // 1. Draw grayscale source
    workCtx.filter = "grayscale(100%) contrast(115%)";
    workCtx.drawImage(source, sx, sy, sw, sh, 0, 0, width, height);
    workCtx.filter = "none";

    // 2. Draw inverted + blurred copy for edge-preserving pencil dodge
    const intensity = Number(sketchSlider.value); // 1..10
    const blurRadius = Math.max(2, Math.round((width / 180) * (0.6 + intensity * 0.14)));
    blurCtx.filter = `grayscale(100%) invert(100%) blur(${blurRadius}px)`;
    blurCtx.drawImage(source, sx, sy, sw, sh, 0, 0, width, height);
    blurCtx.filter = "none";

    const baseData = workCtx.getImageData(0, 0, width, height);
    const invBlurData = blurCtx.getImageData(0, 0, width, height);
    const bd = baseData.data;
    const id = invBlurData.data;

    // Charcoal tone & warm sage-parchment paper endpoints
    // Dark ink: RGB(32, 31, 27), Light paper: RGB(214, 213, 201)
    const darkR = 32, darkG = 31, darkB = 27;
    const paperR = 214, paperG = 213, paperB = 201;
    const gamma = 0.72 + intensity * 0.11; // Higher intensity = darker, richer graphite strokes

    for (let i = 0; i < bd.length; i += 4) {
      const gray = bd[i];
      const invB = id[i];
      // Color Dodge formula: produces crisp pencil contours
      let dodged = invB >= 255 ? 255 : Math.min(255, (gray * 256) / (256 - invB));
      // Blend 22% of original tonal wash so rooms keep Zeno's soft shaded depth
      let mixed = dodged * 0.78 + gray * 0.22;
      // Apply graphite contrast curve
      let norm = Math.pow(mixed / 255, gamma);
      // Subtle deterministic paper grain
      const grain = (((i * 17) % 13) - 6) * 0.0055;
      norm = Math.max(0, Math.min(1, norm + grain));

      bd[i] = darkR + (paperR - darkR) * norm;
      bd[i + 1] = darkG + (paperG - darkG) * norm;
      bd[i + 2] = darkB + (paperB - darkB) * norm;
      bd[i + 3] = 255;
    }

    if (targetCanvas.width !== width || targetCanvas.height !== height) {
      targetCanvas.width = width;
      targetCanvas.height = height;
    }
    targetCtx.putImageData(baseData, 0, 0);
  }

  /* ========================================================================
     Draw Zeno's tiny white cat icon + hand-lettered clue line onto exported panel
     ======================================================================== */
  function stampClueOverlay(ctx, width, height, slotIndex) {
    const padX = Math.round(width * 0.032);
    const padY = Math.round(height * 0.048);
    let textX = padX;

    // Subtle dark gradient along top for crisp white storybook lettering
    const grad = ctx.createLinearGradient(0, 0, 0, height * 0.34);
    grad.addColorStop(0, "rgba(24, 23, 20, 0.52)");
    grad.addColorStop(1, "rgba(24, 23, 20, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height * 0.34);

    if (slotIndex === 0) {
      // Draw Zeno's little white striped cat face icon
      const s = Math.max(22, Math.round(height * 0.13));
      const cx = padX + s * 0.55;
      const cy = padY + s * 0.5;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s / 36, s / 36);
      ctx.translate(-18, -16);
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#24231F";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(7, 13);
      ctx.lineTo(5.5, 4);
      ctx.lineTo(13, 8.5);
      ctx.quadraticCurveTo(18, 7, 23, 8.5);
      ctx.lineTo(30.5, 4);
      ctx.lineTo(29, 13);
      ctx.quadraticCurveTo(32, 18, 30.8, 20.5);
      ctx.quadraticCurveTo(29.5, 29, 18, 29);
      ctx.quadraticCurveTo(6.5, 29, 5.2, 20.5);
      ctx.quadraticCurveTo(4, 18, 7, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Stripes & eyes
      ctx.fillStyle = "#24231F";
      ctx.beginPath();
      ctx.arc(13.5, 17.2, 1.8, 0, Math.PI * 2);
      ctx.arc(22.5, 17.2, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(16.5, 20.5);
      ctx.lineTo(19.5, 20.5);
      ctx.lineTo(18, 22.2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      textX = padX + s * 1.25;
    }

    const fontSize = Math.max(18, Math.round(height * 0.095));
    ctx.font = `400 ${fontSize}px "Patrick Hand", "Bradley Hand", cursive`;
    ctx.textBaseline = "top";
    ctx.fillStyle = "#FFFFFF";
    ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
    ctx.shadowBlur = 4;
    ctx.fillText(CLUE_LINES[slotIndex], textX, padY + 2);
    ctx.shadowBlur = 0;
  }

  /* ========================================================================
     Camera Lifecycle
     ======================================================================== */
  function startRenderLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    const loop = () => {
      if (stream && rawVideo.readyState >= 2) {
        // Keep live preview fast on mobile (480x300)
        renderGraphiteSketch(rawVideo, sketchCanvas, sketchCtx, 480, 300);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  }

  function stopCamera() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
    rawVideo.srcObject = null;
    sketchCanvas.hidden = true;
    viewfinderCaption.hidden = true;
    liveControls.hidden = true;
    cameraPlaceholder.hidden = false;
  }

  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      nativeFileInput.click();
      return;
    }
    stopCamera();
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1280 },
          height: { ideal: 800 },
        },
        audio: false,
      });
      rawVideo.srcObject = stream;
      await rawVideo.play();

      cameraPlaceholder.hidden = true;
      sketchCanvas.hidden = false;
      viewfinderCaption.hidden = false;
      liveControls.hidden = false;
      startRenderLoop();
    } catch (_) {
      // Fall back gracefully to native phone camera / photo picker
      nativeFileInput.click();
    }
  }

  /* ========================================================================
     Capturing & Managing the 3 Clue Slots
     ======================================================================== */
  function updateSlotUI() {
    activeSlotBadge.textContent = `Step 1 · Snap Clue ${activeSlot + 1} of 3`;
    btnSnapClue.textContent = `Snap Clue ${activeSlot + 1}`;
    viewfinderText.textContent = CLUE_LINES[activeSlot];
    viewfinderCat.style.display = activeSlot === 0 ? "block" : "none";

    let count = 0;
    clueSlotEls.forEach((el, idx) => {
      const preview = document.getElementById(`slotPreview${idx}`);
      const hasImg = Boolean(capturedClues[idx]);
      if (hasImg) count += 1;

      el.classList.toggle("is-active", idx === activeSlot);
      el.classList.toggle("is-filled", hasImg);

      if (hasImg) {
        preview.innerHTML = `<img src="${capturedClues[idx]}" alt="Sketched Clue ${idx + 1}" />`;
      } else {
        preview.textContent = `Clue ${idx + 1}`;
      }
    });

    btnStartHunt.disabled = count === 0;
    if (count === 0) {
      handoffHint.textContent = "Snap at least 1 clue (3 is best!) to start the hunt.";
    } else if (count < 3) {
      handoffHint.textContent = `${count} of 3 clues ready — snap more or start the hunt now!`;
    } else {
      handoffHint.textContent = "All 3 View Clues ready! Hand the phone to the seeker.";
    }
  }

  function captureFromSource(source) {
    const outCanvas = document.createElement("canvas");
    const outCtx = outCanvas.getContext("2d", { willReadFrequently: true });
    renderGraphiteSketch(source, outCanvas, outCtx, 960, 600);
    stampClueOverlay(outCtx, 960, 600, activeSlot);
    capturedClues[activeSlot] = outCanvas.toDataURL("image/jpeg", 0.9);

    // Auto-advance to next empty slot
    const nextEmpty = capturedClues.findIndex((c) => c === null);
    if (nextEmpty !== -1) {
      activeSlot = nextEmpty;
    }
    updateSlotUI();
  }

  btnStartCamera.addEventListener("click", startCamera);
  btnUseNativeCamera.addEventListener("click", () => nativeFileInput.click());
  btnNativeFallback.addEventListener("click", () => nativeFileInput.click());
  btnStopCamera.addEventListener("click", stopCamera);

  btnFlipCamera.addEventListener("click", () => {
    facingMode = facingMode === "environment" ? "user" : "environment";
    startCamera();
  });

  btnSnapClue.addEventListener("click", () => {
    if (stream && rawVideo.readyState >= 2) {
      captureFromSource(rawVideo);
    }
  });

  nativeFileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      captureFromSource(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
    nativeFileInput.value = "";
  });

  clueSlotEls.forEach((el) => {
    el.addEventListener("click", (e) => {
      const clearIdx = e.target?.dataset?.clear;
      if (clearIdx !== undefined) {
        e.stopPropagation();
        const i = Number(clearIdx);
        capturedClues[i] = null;
        activeSlot = i;
        updateSlotUI();
        return;
      }
      activeSlot = Number(el.dataset.slot);
      updateSlotUI();
    });
  });

  /* ========================================================================
     Seeker Mode & Exportable 3-Panel Clue Strip PNG
     ======================================================================== */
  btnStartHunt.addEventListener("click", () => {
    stopCamera();
    seekerStrip.innerHTML = "";
    eurekaBanner.hidden = true;

    capturedClues.forEach((dataUrl, idx) => {
      if (!dataUrl) return;
      const panel = document.createElement("div");
      panel.className = "seeker-panel";
      panel.innerHTML = `<img src="${dataUrl}" alt="Zeno View Clue ${idx + 1}" />`;
      seekerStrip.appendChild(panel);
    });

    hiderPanel.hidden = true;
    seekerPanel.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  btnBackToEdit.addEventListener("click", () => {
    seekerPanel.hidden = true;
    hiderPanel.hidden = false;
  });

  btnFoundIt.addEventListener("click", () => {
    eurekaBanner.hidden = false;
  });

  btnNewGame.addEventListener("click", () => {
    capturedClues = [null, null, null];
    activeSlot = 0;
    eurekaBanner.hidden = true;
    seekerPanel.hidden = true;
    hiderPanel.hidden = false;
    updateSlotUI();
  });

  btnDownloadCard.addEventListener("click", async () => {
    const validClues = capturedClues.filter(Boolean);
    if (!validClues.length) return;

    const panelW = 960;
    const panelH = 600;
    const gutter = 24;
    const headerH = 74;
    const totalW = panelW + gutter * 2;
    const totalH = headerH + validClues.length * panelH + (validClues.length + 1) * gutter;

    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = totalW;
    exportCanvas.height = totalH;
    const ctx = exportCanvas.getContext("2d");

    // Crisp white picture-book gutter background
    ctx.fillStyle = "#FAF9F5";
    ctx.fillRect(0, 0, totalW, totalH);

    // Top title
    ctx.fillStyle = "#1F1E1B";
    ctx.font = '600 34px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Zeno’s Spyglass — Can You Find Where I’m Hiding?", totalW / 2, headerH / 2 + 6);

    const loadImg = (src) =>
      new Promise((resolve) => {
        const i = new Image();
        i.onload = () => resolve(i);
        i.src = src;
      });

    const imgs = await Promise.all(validClues.map(loadImg));
    imgs.forEach((img, idx) => {
      const y = headerH + gutter + idx * (panelH + gutter);
      ctx.drawImage(img, gutter, y, panelW, panelH);
    });

    const link = document.createElement("a");
    link.download = "zeno-view-clues.png";
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  });

  updateSlotUI();
})();
