const surpriseBtn = document.getElementById("surpriseBtn");
const container = document.getElementsByClassName("container")[0];
const snoopyFlowers1 = document.getElementById("snoopyFlowers1");
const snoopyFlowers2 = document.getElementById("snoopyFlowers2");
const marriageForm = document.getElementById("marriageForm");
const catGif = document.getElementsByClassName("catGif")[0];

marriageForm.style.display = "none";

surpriseBtn.addEventListener("click", () => {

  container.classList.add("disappear");
  catGif.classList.add("disappearCat");
  setTimeout(() => {
    container.style.display = "none";
    marriageForm.classList.add("marriageFormAppear");
    marriageForm.style.display = "grid";
  }, 1000);

  setTimeout(() => {
    snoopyFlowers1.classList.remove("snoopyHidden");
    snoopyFlowers2.classList.remove("snoopyHidden");
  }, 1300);
});







const princessNameInput = document.getElementById("princessNameInput");
const princessSurnameInput = document.getElementById("princessSurnameInput");
const placeInput = document.getElementById("placeInput");

const liveDate = document.getElementById("liveDate");
const liveTime = document.getElementById("liveTime");

const actaStage = document.getElementById("actaStage");
const flyingLayer = document.getElementById("flyingLayer");

const finalPrincessName = document.getElementById("finalPrincessName");
const finalPrincessSurname = document.getElementById("finalPrincessSurname");
const finalPlace = document.getElementById("finalPlace");
const finalDay = document.getElementById("finalDay");
const finalHour = document.getElementById("finalHour");
const finalBoyfriendName = document.getElementById("finalBoyfriendName");

const allowedNames = ["mili", "milagros", "milu", "milinda","miliinda","miliiinda"];
const allowedSurname = ["leiva"];



/* =========================
   FECHA Y HORA EN VIVO
========================= */
function updateDateTime() {
  const now = new Date();

  const datePart = now.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const timePart = now.toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  liveDate.textContent =
    datePart.charAt(0).toUpperCase() + datePart.slice(1);

  liveTime.textContent = timePart;
}

updateDateTime();
setInterval(updateDateTime, 1000);

/* =========================
   HELPERS
========================= */
function normalizeText(text) {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function prettifyText(text) {
  const trimmed = text.trim();
  if (!trimmed) return "";
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}

function getCenter(rect) {
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

function formatActaDay(date) {
  const formatted = date.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function formatActaHour(date) {
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");

  const period = hours >= 12 ? "p. m." : "a. m.";
  const hour12 = hours % 12 || 12;

  return `${hour12}:${minutes} ${period}`;
}

function createFlyingText(
  text,
  startRect,
  finalEl,
  startFontSize = "16px",
  options = {}
) {
  const {
    textAlign = "center",
    width = null
  } = options;

  const flying = document.createElement("span");
  flying.className = "flyingText";
  flying.textContent = text;

  const startCenter = getCenter(startRect);
  const finalRect = finalEl.getBoundingClientRect();
  const finalCenter = getCenter(finalRect);
  const finalStyles = window.getComputedStyle(finalEl);

  flying.style.left = `${startCenter.x}px`;
  flying.style.top = `${startCenter.y}px`;
  flying.style.fontSize = startFontSize;
  flying.style.opacity = "1";

  flying.style.display = "inline-block";
  flying.style.textAlign = textAlign;

  if (width) {
    flying.style.width = width;
  } else {
    flying.style.width = `${finalRect.width}px`;
  }

  flyingLayer.appendChild(flying);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      flying.style.left = `${finalCenter.x}px`;
      flying.style.top = `${finalCenter.y}px`;
      flying.style.fontSize = finalStyles.fontSize;
    });
  });

  setTimeout(() => {
    finalEl.style.opacity = "1";
    flying.style.opacity = "0";

    setTimeout(() => {
      flying.remove();
    }, 250);
  }, 950);
}


function launchRomanticConfetti() {
  const defaults = {
    spread: 65,
    ticks: 400,
    gravity: 0.75,
    decay: 0.95,
    startVelocity: 32,
    scalar: 1.05,
    shapes: ["circle"],
    colors: ["#ff69b4", "#ff8fab", "#ffc2d1", "#ffffff", "#ffd6e7"]
  };

  confetti({
    ...defaults,
    particleCount: 100,
    angle: 60,
    origin: { x: 0, y: 0.55 }
  });

  confetti({
    ...defaults,
    particleCount: 100,
    angle: 120,
    origin: { x: 1, y: 0.55 }
  });

  setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 60,
      angle: 55,
      origin: { x: 0, y: 0.5 }
    });

    confetti({
      ...defaults,
      particleCount: 60,
      angle: 125,
      origin: { x: 1, y: 0.5 }
    });
  }, 180);
}



let romanticConfettiInterval = null;

function startRomanticConfettiLoop() {
  if (romanticConfettiInterval) return;

  const defaults = {
    spread: 65,
    ticks: 350,
    gravity: 0.78,
    decay: 0.97,
    startVelocity: 18,
    scalar: 0.9,
    shapes: ["circle"],
    colors: ["#ff69b4", "#ff8fab", "#ffc2d1", "#ffffff", "#ffd6e7"]
  };

  romanticConfettiInterval = setInterval(() => {
    confetti({
      ...defaults,
      particleCount: 5,
      angle: 60,
      origin: { x: 0, y: 0.55 }
    });

    confetti({
      ...defaults,
      particleCount: 5,
      angle: 120,
      origin: { x: 1, y: 0.55 }
    });
  }, 200);
}

function stopRomanticConfettiLoop() {
  clearInterval(romanticConfettiInterval);
  romanticConfettiInterval = null;
}




/* =========================
   VALIDACIÓN AL ESCRIBIR
========================= */
princessNameInput.addEventListener("input", () => {
  const value = princessNameInput.value;
  const normalized = normalizeText(value);

  if (normalized === "") return;

  const isValidPrefix = allowedNames.some((name) =>
    name.startsWith(normalized)
  );

  if (!isValidPrefix) {
    princessNameInput.value = value.slice(0, -1);
  }
});

princessSurnameInput.addEventListener("input", () => {
  const value = princessSurnameInput.value;
  const normalized = normalizeText(value);

  if (normalized === "") return;

  const isValidPrefix = allowedSurname.some((surname) =>
    surname.startsWith(normalized)
  );

  if (!isValidPrefix) {
    princessSurnameInput.value = value.slice(0, -1);
  }
});

/* =========================
   SUBMIT
========================= */
marriageForm.addEventListener("submit", (e) => {
  e.preventDefault();

  marriageForm.classList.remove("marriageFormAppear");
  marriageForm.classList.add("marriageFormDisappear");
  setTimeout(() => {
    marriageForm.style.display = "none";
  },  1300);

  snoopyFlowers1.classList.add("disappearSnoopy1");
  snoopyFlowers2.classList.add("disappearSnoopy2");
  setTimeout(() => {
    snoopyFlowers1.style.display = "none";
    snoopyFlowers2.style.display = "none";
    finalBoyfriendName.style.animation = "fadeInFinaLBoyfriendName 0.6s forwards ease";
  }, 1300);

  setTimeout(() => {
    launchRomanticConfetti();
    startRomanticConfettiLoop();
  }, 1800);

  setTimeout(() => {
    finalBoyfriendName.style.animation = "fadeInFinaLBoyfriendName 1s forwards ease";
  }, 500);

  const rawName = princessNameInput.value;
  const rawSurname = princessSurnameInput.value;
  const rawPlace = placeInput.value.trim();
  const now = new Date();
  const prettyDay = formatActaDay(now);
  const prettyHour = formatActaHour(now);

  const normalizedName = normalizeText(rawName);
  const normalizedSurname = normalizeText(rawSurname);

  if (!allowedNames.includes(normalizedName)) {
    alert('¡Ese no es el nombre de una princesa! Solo puede ser: Mili, Milagros, Milu o Milinda.');
    location.reload();
    return;
  }

  if (!allowedSurname.includes(normalizedSurname)) {
    alert('¡Ese no es el apellido de una princesa! Solo puede ser: Leiva.');
    return;
  }

  if (!rawPlace) {
    alert("Completá la ciudad.");
    return;
  }

  const prettyName = prettifyText(rawName);
  const prettySurname = prettifyText(rawSurname);
  const prettyPlace = prettifyText(rawPlace);

  const nameRect = princessNameInput.getBoundingClientRect();
  const surnameRect = princessSurnameInput.getBoundingClientRect();
  const placeRect = placeInput.getBoundingClientRect();
  const dayRect = liveDate.getBoundingClientRect();
  const hourRect = liveTime.getBoundingClientRect();

  finalPrincessName.textContent = prettyName;
  finalPrincessSurname.textContent = prettySurname;
  finalPlace.textContent = prettyPlace;
  finalDay.textContent = prettyDay;
  finalHour.textContent = prettyHour;

  actaStage.classList.remove("hidden");

  requestAnimationFrame(() => {
    createFlyingText(
      prettyName,
      nameRect,
      finalPrincessName,
      window.getComputedStyle(princessNameInput).fontSize,
      {
        textAlign: "end",
        width: "130px"
      }
    );

    createFlyingText(
        prettySurname,
        surnameRect,
        finalPrincessSurname,
        window.getComputedStyle(princessSurnameInput).fontSize,
        {
          textAlign: "start",
          width: "130px"
        }
      );

    setTimeout(() => {
      createFlyingText(
        prettyPlace,
        placeRect,
        finalPlace,
        window.getComputedStyle(placeInput).fontSize
      );
    }, 280);

    setTimeout(() => {
      createFlyingText(
        prettyDay,
        dayRect,
        finalDay,
        window.getComputedStyle(liveDate).fontSize
      );
    }, 420);

    setTimeout(() => {
      createFlyingText(
        prettyHour,
        hourRect,
        finalHour,
        window.getComputedStyle(liveTime).fontSize
      );
    }, 560);
  });
});