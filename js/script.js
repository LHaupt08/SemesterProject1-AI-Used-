(() => {
  "use strict";

  const cabinetState = {
    power: true,
    mode: "Gameplay",
    randomize: false,
    consoleIndex: 0,
    gameIndex: 0,
    clipIndex: 0
  };

  const consoles = [
    "Nintendo Switch",
    "Wii U",
    "Wii",
    "Nintendo DS",
    "Web Games"
  ];

  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const drawer = document.getElementById("sideMenu");
  const toast = document.getElementById("cabinetToast");
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1400);
  }

  function setMenu(open) {
    drawer.classList.toggle("open", open);
    menuToggle.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuToggle.addEventListener("click", () => setMenu(!drawer.classList.contains("open")));
  menuClose.addEventListener("click", () => setMenu(false));

  const tabButtons = [...document.querySelectorAll(".tab-button")];
  const tabPanels = [...document.querySelectorAll(".tab-panel")];
  let activeTabIndex = 0;

  function switchTab(nextIndex) {
    if (nextIndex === activeTabIndex) return;
    const forward = nextIndex > activeTabIndex;
    const currentPanel = tabPanels[activeTabIndex];
    const nextPanel = tabPanels[nextIndex];

    tabPanels.forEach(panel => panel.classList.remove("enter-right", "exit-left"));
    currentPanel.classList.add(forward ? "exit-left" : "enter-right");
    nextPanel.classList.add("active");
    nextPanel.style.transform = forward ? "translateX(100%)" : "translateX(-100%)";

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        currentPanel.classList.remove("active");
        nextPanel.style.transform = "";
      });
    });

    tabButtons.forEach((button, index) => {
      const active = index === nextIndex;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
    activeTabIndex = nextIndex;
  }

  tabButtons.forEach((button, index) => button.addEventListener("click", () => switchTab(index)));

  function updateStatus() {
    document.getElementById("powerStatus").textContent = cabinetState.power ? "ON" : "OFF";
    document.getElementById("modeStatus").textContent = cabinetState.mode;
    document.getElementById("randomStatus").textContent = cabinetState.randomize ? "ON" : "OFF";
  }

  function animateControl(element, duration = 170) {
    if (!element) return;
    element.classList.add("pressed");
    window.setTimeout(() => element.classList.remove("pressed"), duration);
  }

  function animateJoystick(direction) {
    const joystick = document.getElementById("joystick");
    joystick.classList.remove("up", "down", "left", "right");
    void joystick.offsetWidth;
    joystick.classList.add("pressed", direction);
    window.setTimeout(() => joystick.classList.remove("pressed", direction), 180);
  }

  function setActiveConsole(index) {
    cabinetState.consoleIndex = (index + consoles.length) % consoles.length;
    const name = consoles[cabinetState.consoleIndex];
    document.querySelectorAll(".platform-badge").forEach(badge => {
      badge.classList.toggle("active", badge.dataset.platform === name);
    });
    // Add console logo image paths here, for example:
    // document.getElementById("activeConsoleLogo").src = `img/${name}.png`;
  }

  function prevConsole() {
    setActiveConsole(cabinetState.consoleIndex - 1);
    showToast(`Console: ${consoles[cabinetState.consoleIndex]} (previous)`);
  }

  function nextConsole() {
    setActiveConsole(cabinetState.consoleIndex + 1);
    showToast(`Console: ${consoles[cabinetState.consoleIndex]} (next)`);
  }

  function togglePower() {
    cabinetState.power = !cabinetState.power;
    document.getElementById("crtScreen").style.filter = cabinetState.power ? "" : "brightness(.12)";
    updateStatus();
    showToast(`Power: ${cabinetState.power ? "ON" : "OFF"}`);
  }

  function toggleMode() {
    cabinetState.mode = cabinetState.mode === "Gameplay" ? "Music" : "Gameplay";
    updateStatus();
    showToast(`Mode: ${cabinetState.mode}`);
  }

  function toggleRandomize() {
    cabinetState.randomize = !cabinetState.randomize;
    updateStatus();
    showToast(`Randomize: ${cabinetState.randomize ? "ON" : "OFF"}`);
  }

  function actionForKey(key) {
    const normalized = key.toLowerCase();
    return {
      arrowup: "prev-game",
      arrowdown: "next-game",
      arrowleft: "prev-clip",
      arrowright: "next-clip",
      a: "prev-console",
      s: "next-console",
      z: "power",
      x: "mode",
      r: "randomize"
    }[normalized];
  }

  function executeAction(action) {
    switch (action) {
      case "prev-game":
        cabinetState.gameIndex -= 1;
        animateJoystick("up");
        showToast("Previous game");
        break;
      case "next-game":
        cabinetState.gameIndex += 1;
        animateJoystick("down");
        showToast("Next game");
        break;
      case "prev-clip":
        cabinetState.clipIndex -= 1;
        animateJoystick("left");
        showToast("Previous clip");
        break;
      case "next-clip":
        cabinetState.clipIndex += 1;
        animateJoystick("right");
        showToast("Next clip");
        break;
      case "prev-console":
        prevConsole();
        animateControl(document.querySelector('[data-action="prev-console"]'));
        break;
      case "next-console":
        nextConsole();
        animateControl(document.querySelector('[data-action="next-console"]'));
        break;
      case "power":
        togglePower();
        animateControl(document.querySelector('[data-action="power"]'));
        break;
      case "mode":
        toggleMode();
        animateControl(document.querySelector('[data-action="mode"]'));
        break;
      case "randomize":
        toggleRandomize();
        animateControl(document.querySelector('[data-action="randomize"]'));
        break;
    }

    // Placeholder for YouTube API hooks and real game/clip loading.
  }

  document.querySelectorAll("[data-action]:not(.control-label)").forEach(control => {
    control.addEventListener("click", () => executeAction(control.dataset.action));
  });

  const joystick = document.getElementById("joystick");
  joystick.addEventListener("click", event => {
    const bounds = joystick.getBoundingClientRect();
    const xRatio = (event.clientX - bounds.left) / bounds.width;
    const yRatio = (event.clientY - bounds.top) / bounds.height;
    const action = yRatio < 0.42
      ? "prev-game"
      : yRatio > 0.58
        ? "next-game"
        : xRatio < 0.42
          ? "prev-clip"
          : xRatio > 0.58
            ? "next-clip"
            : "prev-game";
    executeAction(action);
  });

  document.querySelectorAll('[data-console]').forEach(select => {
    select.addEventListener("change", () => {
      // Placeholder hook for real game lists and YouTube video loading.
      const consoleName = select.dataset.console;
      // Add game logo image paths here when real game data is connected.
      showToast(`${consoleName}: ${select.value}`);
    });
  });

  document.getElementById("powerToggle").addEventListener("click", togglePower);
  document.getElementById("modeToggle").addEventListener("click", toggleMode);
  document.getElementById("randomToggle").addEventListener("click", toggleRandomize);

  document.addEventListener("keydown", event => {
    if (event.repeat) return;
    if (event.target instanceof HTMLSelectElement) return;
    const action = actionForKey(event.key);
    if (!action) return;
    event.preventDefault();
    executeAction(action);
  });

  const manualPages = [...document.querySelectorAll(".manual-page")];
  let manualIndex = 0;

  function showManualPage(index) {
    manualIndex = Math.max(0, Math.min(manualPages.length - 1, index));
    manualPages.forEach((page, i) => page.classList.toggle("active", i === manualIndex));
    const labels = ["Cover", "Page 1", "Page 2", "Page 3"];
    document.getElementById("pageIndicator").textContent =
      `${labels[manualIndex]} / ${manualIndex + 1} of ${manualPages.length}`;
  }

  document.getElementById("prevPage").addEventListener("click", () => showManualPage(manualIndex - 1));
  document.getElementById("nextPage").addEventListener("click", () => showManualPage(manualIndex + 1));

  updateStatus();
  setActiveConsole(0);
})();
