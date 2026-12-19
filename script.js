(() => {
  const qrArea = document.querySelector(".qr-area");
  const toggle = document.getElementById("qrToggle");
  const buttonText = document.getElementById("qrButtonText");
  if (qrArea && toggle && buttonText) {
    toggle.addEventListener("click", () => {
      const expanded = qrArea.classList.toggle("expanded");
      buttonText.textContent = expanded ? "Згорнути QR" : "Переглянути QR";
    });
  }

  // Демо-таймер: відлік починається з 60:00 після відкриття сторінки.
  let remaining = 60 * 60;
  const timer = document.getElementById("timer");
  const render = () => {
    if (!timer) return;
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    if (remaining > 0) remaining -= 1;
  };
  render();
  window.setInterval(render, 1000);
})();

const vehicle = document.querySelector(".detail-row .vehicle");
  const STORAGE_KEY = "demo_ticket_vehicle";

  if (vehicle) {
    const savedVehicle = window.localStorage?.getItem(STORAGE_KEY);
    if (savedVehicle) {
      vehicle.textContent = savedVehicle;
    }

    vehicle.setAttribute("role", "button");
    vehicle.setAttribute("tabindex", "0");
    vehicle.setAttribute("title", "Натисніть, щоб змінити бортовий номер");

    const startEditing = () => {
      if (vehicle.querySelector("input")) return;

      const currentValue = vehicle.textContent.trim();
      const input = document.createElement("input");
      input.type = "text";
      input.inputMode = "numeric";
      input.maxLength = 8;
      input.value = currentValue;
      input.className = "vehicle-input";
      input.setAttribute("aria-label", "Новий бортовий номер");

      let finished = false;
      const finish = (save) => {
        if (finished) return;
        finished = true;

        const nextValue = input.value.replace(/\s+/g, "").trim();
        const finalValue = save && nextValue ? nextValue : currentValue;
        vehicle.textContent = finalValue;

        if (save && nextValue) {
          try {
            window.localStorage?.setItem(STORAGE_KEY, finalValue);
          } catch (_) {}
        }
      };

      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          finish(true);
        } else if (event.key === "Escape") {
          event.preventDefault();
          finish(false);
        }
      });

      input.addEventListener("blur", () => finish(true));

      vehicle.textContent = "";
      vehicle.appendChild(input);
      input.focus();
      input.select();
    };

    vehicle.addEventListener("click", startEditing);
    vehicle.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        startEditing();
      }
    });
  }

const seriesEl = document.querySelectorAll(".detail-row strong")[0];
  const SERIES_STORAGE_KEY = "demo_ticket_series";
  const SERIES_PREFIX = "PB №";

  const generateSeriesNumber = () => {
    const firstDigit = Math.floor(Math.random() * 8) + 2; // 2..9
    let rest = "";
    for (let i = 0; i < 8; i += 1) {
      rest += Math.floor(Math.random() * 10);
    }
    return `${SERIES_PREFIX}${firstDigit}${rest}`;
  };

  if (seriesEl) {
    let currentSeries = null;
    try {
      currentSeries = window.localStorage?.getItem(SERIES_STORAGE_KEY);
    } catch (_) {}

    if (!/^PB №[2-9]\d{8}$/.test(currentSeries || "")) {
      currentSeries = generateSeriesNumber();
      try {
        window.localStorage?.setItem(SERIES_STORAGE_KEY, currentSeries);
      } catch (_) {}
    }

    seriesEl.textContent = currentSeries;
    seriesEl.setAttribute("role", "button");
    seriesEl.setAttribute("tabindex", "0");
    seriesEl.setAttribute("title", "Натисніть, щоб згенерувати нову серію");

    const rerollSeries = () => {
      const nextSeries = generateSeriesNumber();
      seriesEl.textContent = nextSeries;
      try {
        window.localStorage?.setItem(SERIES_STORAGE_KEY, nextSeries);
      } catch (_) {}
    };

    seriesEl.addEventListener("click", rerollSeries);
    seriesEl.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        rerollSeries();
      }
    });
  }

const summaryRows = document.querySelectorAll(".summary > div");
  const dateEl = Array.from(summaryRows).find((row) =>
    row.querySelector("span")?.textContent.trim().toLowerCase().startsWith("дат")
  )?.querySelector("strong");

  const MONTHS_UK = [
    "січ.", "лют.", "бер.", "квіт.", "трав.", "черв.",
    "лип.", "серп.", "вер.", "жовт.", "лист.", "груд.",
  ];

  const formatCurrentDate = (now = new Date()) => {
    const day = now.getDate();
    const month = MONTHS_UK[now.getMonth()];
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${day} ${month} ${hours}:${minutes}`;
  };

  if (dateEl) {
    const updateDate = () => {
      dateEl.textContent = formatCurrentDate();
    };
    updateDate();
    window.setInterval(updateDate, 30000);
  }