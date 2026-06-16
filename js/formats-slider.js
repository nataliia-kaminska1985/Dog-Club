// const track = document.getElementById("track");
// const dotsEl = document.getElementById("dots");
// const prevBtn = document.getElementById("prev");
// const nextBtn = document.getElementById("next");
// const cards = track ? track.querySelectorAll(".card") : [];

// const total = cards.length;
// let cur = 0;

// // Генеруємо рівно стільки точок, скільки є карток
// if (dotsEl && cards.length > 0) {
//   for (let i = 0; i < total; i++) {
//     const dot = document.createElement("button");
//     dot.className = "dot" + (i === 0 ? " active" : "");
//     dot.type = "button";
//     dot.setAttribute("aria-label", `Слайд ${i + 1}`);
//     dot.addEventListener("click", () => goTo(i));
//     dotsEl.appendChild(dot);
//   }
// }

// function goTo(idx) {
//   // Обмежуємо перехід межами від 0 до останньої картки
//   cur = Math.max(0, Math.min(idx, total - 1));

//   // Отримуємо ширину однієї картки та відступ (gap) із CSS
//   const cardWidth = cards[0]?.offsetWidth || 0;
//   const style = window.getComputedStyle(track);
//   const gap = parseInt(style.gap) || 24;
//   const cardW = cardWidth + gap;

//   // Зсуваємо трек на крок, що дорівнює ширині однієї картки з відступом, помноженій на поточний індекс
//   track.style.transform = `translateX(-${cur * cardW}px)`;

//   // Оновлюємо активну точку
//   if (dotsEl) {
//     dotsEl.querySelectorAll(".dot").forEach((d, i) => {
//       d.classList.toggle("active", i === cur);
//     });
//   }

//   // Керуємо станом кнопок (активні/неактивні)
//   if (prevBtn) prevBtn.disabled = cur === 0;
//   if (nextBtn) nextBtn.disabled = cur === total - 1;
// }

// if (prevBtn) {
//   prevBtn.addEventListener("click", () => goTo(cur - 1));
//   prevBtn.disabled = true;
// }

// if (nextBtn) {
//   nextBtn.addEventListener("click", () => goTo(cur + 1));
// }

// // Підтримка свайпів: кожен свайп зміщує рівно на 1 крок (картку)
// let startX = 0;
// if (track) {
//   track.addEventListener(
//     "touchstart",
//     (e) => {
//       startX = e.touches[0].clientX;
//     },
//     { passive: true },
//   );

//   track.addEventListener("touchend", (e) => {
//     const diff = startX - e.changedTouches[0].clientX;
//     if (Math.abs(diff) > 40) {
//       goTo(cur + (diff > 0 ? 1 : -1));
//     }
//   });
// }
document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("track");
  const dotsEl = document.getElementById("dots");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const cards = track ? track.querySelectorAll(".card") : [];

  if (!track || cards.length === 0) return;

  const total = cards.length;
  let cur = 0;

  // 1. Генеруємо точки (по одній на кожну картку)
  if (dotsEl) {
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("button");
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.type = "button";
      dot.setAttribute("aria-label", `Слайд ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsEl.appendChild(dot);
    }
  }

  // 2. Логіка переміщення
  function goTo(idx) {
    // Обмежуємо індекс межами масиву карток
    cur = Math.max(0, Math.min(idx, total - 1));

    // Отримуємо ширину картки та відступ (gap)
    const cardWidth = cards[0].offsetWidth;
    const style = window.getComputedStyle(track);
    const gap = parseInt(style.gap) || 24;
    const cardW = cardWidth + gap;

    // Розраховуємо максимальний зсув, щоб уникнути порожнечі в кінці
    const container = track.parentElement;
    const maxTranslate = track.scrollWidth - container.clientWidth;
    const targetTranslate = cur * cardW;

    // Зсуваємо трек (вибираємо мінімальне значення, щоб не вилазити за межі)
    const offset = Math.min(targetTranslate, maxTranslate);
    track.style.transform = `translateX(-${offset}px)`;

    // Оновлюємо активну точку навігації
    if (dotsEl) {
      dotsEl.querySelectorAll(".dot").forEach((d, i) => {
        d.classList.toggle("active", i === cur);
      });
    }

    // Додаємо/прибираємо клас виділення для поточної картки
    cards.forEach((card, i) => {
      card.classList.toggle("selected", i === cur);
    });

    // Керуємо станом кнопок "Назад/Вперед"
    if (prevBtn) prevBtn.disabled = cur === 0;
    if (nextBtn) nextBtn.disabled = cur === total - 1;
  }

  // Слухачі подій для кнопок навігації
  if (prevBtn) {
    prevBtn.addEventListener("click", () => goTo(cur - 1));
    prevBtn.disabled = true; // на старті перша кнопка неактивна
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => goTo(cur + 1));
  }

  // 3. Підтримка свайпів (Gesture control)
  let startX = 0;
  track.addEventListener(
    "touchstart",
    (e) => {
      startX = e.touches[0].clientX;
    },
    { passive: true },
  );

  track.addEventListener("touchend", (e) => {
    const diff = startX - e.changedTouches[0].clientX;
    // Якщо зсув достатній для свайпу, перегортаємо на 1 крок
    if (Math.abs(diff) > 40) {
      goTo(cur + (diff > 0 ? 1 : -1));
    }
  });

  // Ініціалізація початкового стану
  goTo(0);
});
