// --- Element DOM ---
const timerDomknieciowyOutput = document.getElementById(
  "timer-domknieciowy"
);

// ============================================================
// ZADANIE 2: Timer oparty na Domknięciu (Funkcja Fabrykująca)
// ============================================================

function stworzTimerDomknieciowy(element) {
  // 1. lokalna zmienna (domknięcie)
  let sekundy = 0;

  // 2. funkcja wewnętrzna (tick)
  function tick() {
    sekundy++;
    element.innerHTML = `Licznik (Domknięcie): ${sekundy}`;
  }

  // 3. setInterval z funkcją domknięciową
  setInterval(tick, 1000);
}

// Uruchomienie Timera Domknięciowego
stworzTimerDomknieciowy(timerDomknieciowyOutput);
