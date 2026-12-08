/* Veil — Stepped Scrollytelling Showcase & Live Visualizations */
(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function lang() {
    return (window.VeilSite && window.VeilSite.getLang()) || "en";
  }

  // 1. Header scroll-progress bar
  const progressBar = document.getElementById("scroll-progress");
  function updateScrollProgress() {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // 2. Stepped Scrollytelling Controller (skip-proof sequential stepping)
  const featuresSection = document.getElementById("features");
  const steps = Array.from(document.querySelectorAll(".story-step"));
  const panels = Array.from(document.querySelectorAll(".stage-panel"));
  const railBtns = Array.from(document.querySelectorAll(".story-rail-btn"));
  const railFill = document.getElementById("story-rail-fill");
  const prevStepBtn = document.getElementById("story-prev");
  const nextStepBtn = document.getElementById("story-next");
  const stageFrame = document.querySelector(".stage-frame");

  let activeIdx = 0;
  let desiredIdx = 0;
  let stepQueueTimer = null;
  let manualLockUntil = 0;
  let scrollRafPending = false;

  function applyStepVisuals(idx) {
    if (idx < 0 || idx >= steps.length) return;
    activeIdx = idx;

    steps.forEach((s, i) => s.classList.toggle("active", i === idx));
    panels.forEach((p, i) => p.classList.toggle("active", i === idx));
    railBtns.forEach((b, i) => {
      b.classList.toggle("active", i === idx);
      b.setAttribute("aria-selected", String(i === idx));
    });

    if (railFill) {
      railFill.style.width = `${((idx + 1) / steps.length) * 100}%`;
    }

    if (prevStepBtn) prevStepBtn.disabled = idx === 0;
    if (nextStepBtn) nextStepBtn.disabled = idx === steps.length - 1;

    if (idx === 4) {
      replayTerminal();
    }
  }

  function clearStepQueue() {
    if (stepQueueTimer) {
      clearTimeout(stepQueueTimer);
      stepQueueTimer = null;
    }
  }

  function setActiveStep(idx, scrollIntoView = false) {
    if (idx < 0 || idx >= steps.length) return;
    clearStepQueue();
    desiredIdx = idx;
    applyStepVisuals(idx);

    if (scrollIntoView) {
      manualLockUntil = Date.now() + 750;
      steps[idx].scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    }
  }

  function pumpStepQueue() {
    stepQueueTimer = null;
    if (activeIdx === desiredIdx) return;
    const next = activeIdx + Math.sign(desiredIdx - activeIdx);
    applyStepVisuals(next);
    if (activeIdx !== desiredIdx) {
      stepQueueTimer = setTimeout(pumpStepQueue, 135);
    }
  }

  function evaluateScrollStep() {
    scrollRafPending = false;
    if (!steps.length || window.matchMedia("(max-width: 899px)").matches) return;
    if (Date.now() < manualLockUntil) return;

    if (featuresSection) {
      const sRect = featuresSection.getBoundingClientRect();
      if (sRect.bottom < 0 || sRect.top > window.innerHeight) return;
    }

    const anchorY = window.innerHeight * 0.45;
    let bestIdx = activeIdx;
    let bestDist = Infinity;

    for (let i = 0; i < steps.length; i++) {
      const r = steps[i].getBoundingClientRect();
      const center = (r.top + r.bottom) * 0.5;
      const dist = Math.abs(center - anchorY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }

    if (bestIdx !== desiredIdx) {
      desiredIdx = bestIdx;
      if (reducedMotion) {
        clearStepQueue();
        applyStepVisuals(desiredIdx);
      } else if (!stepQueueTimer && activeIdx !== desiredIdx) {
        pumpStepQueue();
      }
    }
  }

  window.addEventListener("scroll", () => {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(evaluateScrollStep);
    }
  }, { passive: true });

  railBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      const isStacked = window.matchMedia("(max-width: 899px)").matches;
      setActiveStep(i, !isStacked);
    });
  });

  steps.forEach((step, i) => {
    step.addEventListener("click", () => {
      if (i !== activeIdx) setActiveStep(i, false);
    });
  });

  if (prevStepBtn) {
    prevStepBtn.addEventListener("click", () => {
      if (activeIdx > 0) setActiveStep(activeIdx - 1, false);
    });
  }

  if (nextStepBtn) {
    nextStepBtn.addEventListener("click", () => {
      if (activeIdx < steps.length - 1) setActiveStep(activeIdx + 1, false);
    });
  }

  // Horizontal touch swipe on stage-frame for mobile stepped deck (< 900px)
  if (stageFrame) {
    let sx = 0, sy = 0;
    stageFrame.addEventListener("touchstart", (e) => {
      if (!e.touches || !e.touches[0]) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });

    stageFrame.addEventListener("touchend", (e) => {
      if (!window.matchMedia("(max-width: 899px)").matches) return;
      if (!e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && activeIdx < steps.length - 1) setActiveStep(activeIdx + 1, false);
        else if (dx > 0 && activeIdx > 0) setActiveStep(activeIdx - 1, false);
      }
    }, { passive: true });
  }

  // 3. Step 01 Canvas Visualization: Live Multi-Transport Failover (#viz-failover)
  const failCanvas = document.getElementById("viz-failover");
  const failStatusEl = document.getElementById("viz-fail-status");
  if (failCanvas) {
    const fCtx = failCanvas.getContext("2d");
    let fw = 0, fh = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let failT = 0; // 0..1 cycle (8s)
    let lastF = performance.now();

    function resizeFailover() {
      const r = failCanvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      fw = r.width;
      fh = r.height;
      failCanvas.width = Math.round(fw * dpr);
      failCanvas.height = Math.round(fh * dpr);
      drawFailover();
    }

    function drawFailover() {
      if (!fCtx || !fw || !fh) return;
      fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fCtx.clearRect(0, 0, fw, fh);

      const l = lang();
      // Cycle phases: 0..0.34 Primary active, 0.34..0.72 Primary disruption -> Secondary active, 0.72..1.0 Primary restored
      const switched = failT >= 0.34 && failT <= 0.72;
      if (failStatusEl) {
        failStatusEl.textContent = switched
          ? (l === "ru" ? "Резервный путь активен · 0 потеряно" : "Backup path active · 0 dropped")
          : (l === "ru" ? "Основной путь активен · 0 потеряно" : "Primary path active · 0 dropped");
      }

      const padX = 28;
      const w = fw - padX * 2;
      const yWave = fh * 0.22;
      const yPrimary = fh * 0.56;
      const yBackup = fh * 0.80;

      // Top continuous session waveform (never drops)
      fCtx.strokeStyle = "rgba(89, 211, 194, 0.22)";
      fCtx.lineWidth = 1;
      fCtx.beginPath();
      fCtx.moveTo(padX, yWave);
      fCtx.lineTo(padX + w, yWave);
      fCtx.stroke();

      fCtx.strokeStyle = "#59D3C2";
      fCtx.lineWidth = 2;
      fCtx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const phase = (x / w) * Math.PI * 6 - failT * Math.PI * 16;
        const amp = Math.sin(phase) * 9 * Math.sin((x / w) * Math.PI);
        const px = padX + x;
        const py = yWave + amp;
        if (x === 0) fCtx.moveTo(px, py);
        else fCtx.lineTo(px, py);
      }
      fCtx.stroke();

      fCtx.font = '500 11px "IBM Plex Mono", monospace';
      fCtx.fillStyle = "#A6B1B4";
      fCtx.fillText(l === "ru" ? "СЕССИЯ · НЕПРЕРЫВНА" : "SESSION · CONTINUOUS", padX, yWave - 20);

      // Transport track helper
      function drawLane(y, label, active, degraded) {
        fCtx.fillStyle = active ? "#E7EDEE" : "#6F7C80";
        fCtx.fillText(label, padX, y - 12);

        fCtx.strokeStyle = degraded
          ? "rgba(239, 128, 92, 0.35)"
          : active
            ? "rgba(89, 211, 194, 0.45)"
            : "rgba(231, 237, 238, 0.1)";
        fCtx.lineWidth = active ? 2 : 1.2;
        fCtx.setLineDash(degraded ? [4, 5] : []);
        fCtx.beginPath();
        fCtx.moveTo(padX, y);
        fCtx.lineTo(padX + w, y);
        fCtx.stroke();
        fCtx.setLineDash([]);

        // Endpoints
        fCtx.fillStyle = active ? "#59D3C2" : "#324045";
        fCtx.beginPath();
        fCtx.arc(padX, y, 4, 0, Math.PI * 2);
        fCtx.arc(padX + w, y, 4, 0, Math.PI * 2);
        fCtx.fill();

        // Moving packets on active lane
        if (active) {
          const count = 5;
          for (let i = 0; i < count; i++) {
            const pt = (failT * 3.2 + i / count) % 1;
            const px = padX + pt * w;
            const g = fCtx.createRadialGradient(px, y, 0, px, y, 9);
            g.addColorStop(0, "rgba(231, 248, 246, 0.95)");
            g.addColorStop(0.5, "rgba(89, 211, 194, 0.5)");
            g.addColorStop(1, "rgba(89, 211, 194, 0)");
            fCtx.fillStyle = g;
            fCtx.beginPath();
            fCtx.arc(px, y, 9, 0, Math.PI * 2);
            fCtx.fill();
          }
        }
      }

      const pLabel = l === "ru"
        ? (switched ? "ОСНОВНОЙ ТРАНСПОРТ · СБОЙ СЕТИ" : "ОСНОВНОЙ ТРАНСПОРТ · АКТИВЕН")
        : (switched ? "PRIMARY TRANSPORT · LINK DROP" : "PRIMARY TRANSPORT · ACTIVE");
      const bLabel = l === "ru"
        ? (switched ? "РЕЗЕРВНЫЙ ТРАНСПОРТ · ПРИНЯЛ ПОТОК" : "РЕЗЕРВНЫЙ ТРАНСПОРТ · ГОТОВ")
        : (switched ? "BACKUP TRANSPORT · CARRYING FLOW" : "BACKUP TRANSPORT · STANDBY");

      drawLane(yPrimary, pLabel, !switched, switched);
      drawLane(yBackup, bLabel, switched, false);

      // Disruption marker
      if (switched) {
        fCtx.fillStyle = "rgba(239, 128, 92, 0.9)";
        fCtx.fillText("×", padX + w * 0.5 - 3, yPrimary + 4);
      }
    }

    function tickFailover(now) {
      requestAnimationFrame(tickFailover);
      const dt = Math.min(0.06, (now - lastF) / 1000);
      lastF = now;
      if (reducedMotion || activeIdx !== 0 || document.hidden) return;
      failT = (failT + dt / 7.5) % 1;
      drawFailover();
    }

    window.addEventListener("resize", resizeFailover);
    window.addEventListener("veil:langchange", drawFailover);
    resizeFailover();
    requestAnimationFrame(tickFailover);
  }

  // 4. Step 02: Native App Screenshot Switcher (Desktop / Mobile)
  const screenBtns = document.querySelectorAll("[data-screen-btn]");
  const screenImgs = document.querySelectorAll("[data-screen-img]");
  screenBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.screenBtn;
      screenBtns.forEach((b) => b.classList.toggle("active", b === btn));
      screenImgs.forEach((img) => img.classList.toggle("active", img.dataset.screenImg === target));
    });
  });

  // 5. Step 03: Interactive Rule | Global Live Packet Router
  const routeModeBtns = document.querySelectorAll("[data-route-mode]");
  const routeFlows = document.getElementById("viz-routing-flows");
  let routeMode = "rule";

  const PACKETS = [
    { label: "youtube.com", rule: "tunnel", global: "tunnel" },
    { label: "bank.local", rule: "direct", global: "tunnel" },
    { label: "steam-cdn", rule: "tunnel", global: "tunnel" },
    { label: "192.168.1.1", rule: "direct", global: "direct" },
    { label: "ads.tracker", rule: "block", global: "block" }
  ];

  function renderRoutingFlows() {
    if (!routeFlows) return;
    const l = lang();
    const targets = {
      tunnel: { ru: "В туннель Veil", en: "Veil Tunnel", cls: "tunnel" },
      direct: { ru: "Напрямую (Direct)", en: "Direct bypass", cls: "direct" },
      block: { ru: "Заблокировано", en: "Blocked", cls: "block" }
    };

    routeFlows.innerHTML = PACKETS.map((p, idx) => {
      const destKey = p[routeMode];
      const dest = targets[destKey];
      return `
        <div class="rf-row" style="--delay:${idx * 180}ms">
          <span class="rf-src mono">${p.label}</span>
          <span class="rf-track ${dest.cls}"><i class="rf-pulse"></i></span>
          <span class="rf-dst ${dest.cls}">${dest[l]}</span>
        </div>
      `;
    }).join("");
  }

  routeModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      routeMode = btn.dataset.routeMode;
      routeModeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderRoutingFlows();
    });
  });

  window.addEventListener("veil:langchange", renderRoutingFlows);
  renderRoutingFlows();

  // 6. Step 05: Animated Server Terminal Reveal
  const termLines = Array.from(document.querySelectorAll("#viz-server .term-line"));
  function replayTerminal() {
    if (!termLines.length || reducedMotion) {
      termLines.forEach((l) => l.classList.add("shown"));
      return;
    }
    termLines.forEach((l) => l.classList.remove("shown"));
    termLines.forEach((l, idx) => {
      setTimeout(() => l.classList.add("shown"), 110 * idx);
    });
  }

  const termReplayBtn = document.getElementById("viz-server-replay");
  if (termReplayBtn) termReplayBtn.addEventListener("click", replayTerminal);

  setActiveStep(0, false);
})();
