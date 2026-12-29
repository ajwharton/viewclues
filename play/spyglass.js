(() => {
  "use strict";

  const CLUE_LINES = [
    "I’ll give you a clue –",
    "These are my views,",
    "when I look at you.",
  ];

  // State
  let activeSlot = 0;
  let capturedClues = [null, null, null];
  let sketchStyle = "crosshatch"; // "crosshatch" | "pencil" | "inkwash"
  let stream = null;
  let facingMode = "environment";
  let rafId = null;

  // Offscreen canvas for pixel reading (no ctx.filter dependency — works identically on iOS & Android)
  const workCanvas = document.createElement("canvas");
  const workCtx = workCanvas.getContext("2d", { willReadFrequently: true });

  // DOM
  const hiderPanel = document.getElementById("hiderPanel");
  const seekerPanel = document.getElementById("seekerPanel");
  const activeSlotBadge = document.getElementById("activeSlotBadge");
  const sketchSlider = document.getElementById("sketchSlider");
  const stylePillEls = document.querySelectorAll(".style-pill");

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
     Fast Pure-JS Separable Box Blur (works on every iOS Safari & Android browser)
     ======================================================================== */
  function boxBlurGray(src, w, h, radius) {
    const tmp = new Float32Array(w * h);
    const dst = new Float32Array(w * h);
    const win = radius * 2 + 1;

    // Horizontal pass
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      for (let i = -radius; i <= radius; i++) {
        sum += src[row + Math.max(0, Math.min(w - 1, i))];
      }
      for (let x = 0; x < w; x++) {
        tmp[row + x] = sum / win;
        const left = Math.max(0, x - radius);
        const right = Math.min(w - 1, x + radius + 1);
        sum += src[row + right] - src[row + left];
      }
    }

    // Vertical pass
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let i = -radius; i <= radius; i++) {
        sum += tmp[Math.max(0, Math.min(h - 1, i)) * w + x];
      }
      for (let y = 0; y < h; y++) {
        dst[y * w + x] = sum / win;
        const top = Math.max(0, y - radius);
        const bot = Math.min(h - 1, y + radius + 1);
        sum += tmp[bot * w + x] - tmp[top * w + x];
      }
    }

    return dst;
  }

  /* ========================================================================
     True Hand-Drawn Sketch Engine (Cross-Hatch / Pencil / Ink Wash)
     Uses Sobel contours + Difference-of-Gaussians + directional pencil hatching
     ======================================================================== */
  function renderGraphiteSketch(source, targetCanvas, targetCtx, width, height) {
    const srcW = source.videoWidth || source.naturalWidth || source.width;
    const srcH = source.videoHeight || source.naturalHeight || source.height;
    if (!srcW || !srcH) return;

    if (workCanvas.width !== width || workCanvas.height !== height) {
      workCanvas.width = width;
      workCanvas.height = height;
    }

    // Center-crop source to target aspect ratio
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

    workCtx.drawImage(source, sx, sy, sw, sh, 0, 0, width, height);
    const imgData = workCtx.getImageData(0, 0, width, height);
    const data = imgData.data;
    const n = width * height;

    // 1. Extract luminance
    const gray = new Float32Array(n);
    for (let i = 0, p = 0; i < n; i++, p += 4) {
      gray[i] = data[p] * 0.299 + data[p + 1] * 0.587 + data[p + 2] * 0.114;
    }

    // Slight pre-smooth to reduce camera sensor noise before edge detection
    const smooth = boxBlurGray(gray, width, height, 1);

    const intensity = Number(sketchSlider.value); // 1..10
    const edgeGain = 1.15 + intensity * 0.24;

    // Toned sage-parchment paper & deep charcoal ink palette (matching Zeno Cat)
    const darkR = 26, darkG = 25, darkB = 22;
    const paperR = 220, paperG = 219, paperB = 207;

    if (sketchStyle === "pencil") {
      // True pure-JS Color-Dodge Pencil Drawing (works on iOS Safari!)
      const blurR = Math.max(4, Math.round((width / 95) * (0.7 + intensity * 0.1)));
      const inv = new Float32Array(n);
      for (let i = 0; i < n; i++) inv[i] = 255 - smooth[i];
      const invBlur = boxBlurGray(inv, width, height, blurR);

      for (let y = 0; y < height; y++) {
        const row = y * width;
        for (let x = 0; x < width; x++) {
          const i = row + x;
          const g = smooth[i];
          const ib = invBlur[i];
          let dodge = ib >= 254 ? 255 : Math.min(255, (g * 256) / (256 - ib));
          // Crisp pencil contour boost
          let norm = Math.pow(dodge / 255, 1.35 + intensity * 0.16);
          const grain = (((x * 13 + y * 29) & 15) - 7) * 0.004;
          norm = Math.max(0, Math.min(1, norm + grain));

          const p = i * 4;
          data[p] = darkR + (paperR - darkR) * norm;
          data[p + 1] = darkG + (paperG - darkG) * norm;
          data[p + 2] = darkB + (paperB - darkB) * norm;
          data[p + 3] = 255;
        }
      }
    } else {
      // Sobel gradient magnitude for crisp hand-drawn ink/charcoal outlines
      const edges = new Float32Array(n);
      for (let y = 1; y < height - 1; y++) {
        const r0 = (y - 1) * width;
        const r1 = y * width;
        const r2 = (y + 1) * width;
        for (let x = 1; x < width - 1; x++) {
          const gx =
            -smooth[r0 + x - 1] + smooth[r0 + x + 1] -
            2 * smooth[r1 + x - 1] + 2 * smooth[r1 + x + 1] -
            smooth[r2 + x - 1] + smooth[r2 + x + 1];
          const gy =
            -smooth[r0 + x - 1] - 2 * smooth[r0 + x] - smooth[r0 + x + 1] +
            smooth[r2 + x - 1] + 2 * smooth[r2 + x] + smooth[r2 + x + 1];
          edges[r1 + x] = Math.min(255, Math.sqrt(gx * gx + gy * gy) * 0.42 * edgeGain);
        }
      }

      // Scale hatch spacing nicely between live preview (480px) and capture (960px)
      const step = Math.max(4, Math.round(width / 82));

      for (let y = 0; y < height; y++) {
        const row = y * width;
        for (let x = 0; x < width; x++) {
          const i = row + x;
          const lum = smooth[i] / 255; // 0 (dark) .. 1 (light)
          const edge = edges[i] / 255; // 0 .. 1

          let tone;
          if (sketchStyle === "crosshatch") {
            // Start from clean warm paper, then layer directional pencil strokes!
            tone = 0.96;

            // Organic hand-drawn wobble along stroke coordinates
            const wobble = Math.sin(x * 0.08 + y * 0.05) * 1.1;

            // Layer 1: Light diagonal hatching (/) in mid-lights
            if (lum < 0.72) {
              const d1 = Math.abs(((x + y + wobble) % step + step) % step);
              if (d1 < 1.35) tone -= 0.24;
            }
            // Layer 2: Crossed diagonal hatching (\) in midtones
            if (lum < 0.50) {
              const d2 = Math.abs(((x - y + wobble) % step + step) % step);
              if (d2 < 1.45) tone -= 0.26;
            }
            // Layer 3: Tighter secondary hatching in shadows
            if (lum < 0.30) {
              const halfStep = Math.max(3, Math.round(step * 0.6));
              const d3 = Math.abs(((x + y * 2) % halfStep + halfStep) % halfStep);
              if (d3 < 1.4) tone -= 0.28;
            }
            // Layer 4: Deep charcoal shadow fill
            if (lum < 0.14) {
              tone -= 0.25;
            }

            // Soft tonal wash underneath so forms stay readable in 3D
            tone = tone * 0.84 + lum * 0.16;

            // Bold charcoal contour lines from Sobel edges
            if (edge > 0.16) {
              tone -= Math.min(0.88, (edge - 0.12) * 1.35);
            }
          } else {
            // "inkwash": 4-level posterized graphite wash + crisp comic ink outlines
            let wash;
            if (lum > 0.76) wash = 0.96;
            else if (lum > 0.52) wash = 0.78;
            else if (lum > 0.28) wash = 0.54;
            else wash = 0.28;

            tone = wash;
            if (edge > 0.14) {
              tone -= Math.min(0.92, (edge - 0.1) * 1.5);
            }
          }

          // Subtle paper tooth
          const grain = (((x * 19 + y * 37) & 15) - 7) * 0.0045;
          tone = Math.max(0, Math.min(1, tone + grain));

          const p = i * 4;
          data[p] = darkR + (paperR - darkR) * tone;
          data[p + 1] = darkG + (paperG - darkG) * tone;
          data[p + 2] = darkB + (paperB - darkB) * tone;
          data[p + 3] = 255;
        }
      }
    }

    if (targetCanvas.width !== width || targetCanvas.height !== height) {
      targetCanvas.width = width;
      targetCanvas.height = height;
    }
    targetCtx.putImageData(imgData, 0, 0);
  }

  /* ========================================================================
     Draw Zeno's tiny white cat icon + hand-lettered clue line onto exported panel
     ======================================================================== */
  function stampClueOverlay(ctx, width, height, slotIndex) {
    const padX = Math.round(width * 0.032);
    const padY = Math.round(height * 0.048);
    let textX = padX;

    const grad = ctx.createLinearGradient(0, 0, 0, height * 0.34);
    grad.addColorStop(0, "rgba(24, 23, 20, 0.54)");
    grad.addColorStop(1, "rgba(24, 23, 20, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height * 0.34);

    if (slotIndex === 0) {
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
        // Keep live viewfinder super smooth on mobile phones (420x262)
        renderGraphiteSketch(rawVideo, sketchCanvas, sketchCtx, 420, 262);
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
      nativeFileInput.click();
    }
  }

  /* ========================================================================
     Style Switcher & Clue Slots
     ======================================================================== */
  stylePillEls.forEach((btn) => {
    btn.addEventListener("click", () => {
      sketchStyle = btn.dataset.style || "crosshatch";
      stylePillEls.forEach((p) => {
        const active = p === btn;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-selected", active ? "true" : "false");
      });
    });
  });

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

    ctx.fillStyle = "#FAF9F5";
    ctx.fillRect(0, 0, totalW, totalH);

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
