document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("track");
  const dotsEl = document.getElementById("dots");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const cards = track ? track.querySelectorAll(".card") : [];

  if (!track || cards.length === 0) return;

  const total = cards.length; // Рівно стільки точок, скільки карток
  let cur = 0;

  // 1. Генеруємо точки (по одній на кожну картку)
  if (dotsEl) {
    dotsEl.innerHTML = ""; // Очищаємо перед генерацією
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("button");
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.type = "button";
      dot.setAttribute("aria-label", `Слайд ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsEl.appendChild(dot);
    }
  }

  // 2. Логіка переміщення із центруванням активного елемента
  function goTo(idx) {
    // Обмежуємо індекс межами від 0 до (total - 1)
    cur = Math.max(0, Math.min(idx, total - 1));

    // Отримуємо ширину однієї картки та відступ (gap) із CSS
    const cardWidth = cards[0].offsetWidth;
    const style = window.getComputedStyle(track);
    const gap = parseInt(style.gap) || 24;
    const cardW = cardWidth + gap;

    // Отримуємо ширину зовнішнього контейнера
    const outerWidth = track.parentElement.clientWidth;

    // Розраховуємо зсув так, щоб `cur`-картка ставала точно по центру
    // Формула: (індекс * ширина) - (половина ширини контейнера - половина ширини картки)
    const offset = cur * cardW - (outerWidth / 2 - cardWidth / 2);

    // Застосовуємо зсув
    track.style.transform = `translateX(-${offset}px)`;

    // Оновлюємо активну точку навігації
    if (dotsEl) {
      dotsEl.querySelectorAll(".dot").forEach((d, i) => {
        d.classList.toggle("active", i === cur);
      });
    }

    // Додаємо клас .selected до поточної вибраної картки, знімаючи з інших
    cards.forEach((card, i) => {
      card.classList.toggle("selected", i === cur);
    });

    // Керуємо станом кнопок "Назад/Вперед"
    if (prevBtn) prevBtn.disabled = cur === 0;
    if (nextBtn) nextBtn.disabled = cur === total - 1;
  }

  // Слухачі подій для стрілок
  if (prevBtn) {
    prevBtn.addEventListener("click", () => goTo(cur - 1));
    prevBtn.disabled = true; // на старті перша кнопка заблокована
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => goTo(cur + 1));
  }

  // 3. Підтримка свайпів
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
    // Перегортаємо рівно на 1 крок при достатньому зсуві пальцем
    if (Math.abs(diff) > 40) {
      goTo(cur + (diff > 0 ? 1 : -1));
    }
  });

  // Ініціалізація початкового стану
  goTo(0);
});

// document.addEventListener("DOMContentLoaded", () => {
//   const track = document.getElementById("track");
//   const dotsEl = document.getElementById("dots");
//   const prevBtn = document.getElementById("prev");
//   const nextBtn = document.getElementById("next");
//   const cards = track ? track.querySelectorAll(".card") : [];

//   if (!track || cards.length === 0) return;

//   const total = cards.length; // Рівно стільки кроків/точок, скільки карток
//   let cur = 0;

//   // 1. Генеруємо точки (по одній на кожну картку)
//   if (dotsEl) {
//     dotsEl.innerHTML = ""; // Очищаємо перед генерацією
//     for (let i = 0; i < total; i++) {
//       const dot = document.createElement("button");
//       dot.className = "dot" + (i === 0 ? " active" : "");
//       dot.type = "button";
//       dot.setAttribute("aria-label", `Слайд ${i + 1}`);
//       dot.addEventListener("click", () => goTo(i));
//       dotsEl.appendChild(dot);
//     }
//   }

//   // 2. Логіка переміщення
//   function goTo(idx) {
//     // Обмежуємо індекс межами від 0 до (total - 1)
//     cur = Math.max(0, Math.min(idx, total - 1));

//     // Отримуємо ширину картки та відступ (gap) із CSS
//     const cardWidth = cards[0].offsetWidth;
//     const style = window.getComputedStyle(track);
//     const gap = parseInt(style.gap) || 24;
//     const cardW = cardWidth + gap;

//     // Зсуваємо трек на ширину однієї картки, помножену на поточний індекс
//     track.style.transform = `translateX(-${cur * cardW}px)`;

//     // Оновлюємо активну точку навігації
//     if (dotsEl) {
//       dotsEl.querySelectorAll(".dot").forEach((d, i) => {
//         d.classList.toggle("active", i === cur);
//       });
//     }

//     // Додаємо клас .selected до поточної вибраної картки, знімаючи з інших
//     cards.forEach((card, i) => {
//       card.classList.toggle("selected", i === cur);
//     });

//     // Керуємо станом кнопок "Назад/Вперед"
//     if (prevBtn) prevBtn.disabled = cur === 0;
//     if (nextBtn) nextBtn.disabled = cur === total - 1;
//   }

//   // Слухачі подій для стрілок
//   if (prevBtn) {
//     prevBtn.addEventListener("click", () => goTo(cur - 1));
//     prevBtn.disabled = true; // на старті перша кнопка заблокована
//   }

//   if (nextBtn) {
//     nextBtn.addEventListener("click", () => goTo(cur + 1));
//   }

//   // 3. Підтримка свайпів (Gesture control)
//   let startX = 0;
//   track.addEventListener(
//     "touchstart",
//     (e) => {
//       startX = e.touches[0].clientX;
//     },
//     { passive: true },
//   );

//   track.addEventListener("touchend", (e) => {
//     const diff = startX - e.changedTouches[0].clientX;
//     // Перегортаємо рівно на 1 крок при достатньому свайпі
//     if (Math.abs(diff) > 40) {
//       goTo(cur + (diff > 0 ? 1 : -1));
//     }
//   });

//   // Ініціалізація початкового стану
//   goTo(0);
// });
