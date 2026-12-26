// Plays each animation once, when its box (class="play" in index.html) scrolls into view.
// Most of the animations are in style.css. Only the counting numbers are here.

// Counts a number up from 0 to the value written in index.html
function countUp(element) {
  const finalText = element.textContent;                        // for example "125,497,040"
  const finalNumber = parseFloat(finalText.replaceAll(",", ""));
  const decimals = finalText.includes(".") ? 1 : 0;
  const ending = finalText.includes("%") ? "%" : "";
  const duration = 1200;                                        // milliseconds
  const start = performance.now();

  element.style.minWidth = element.offsetWidth + "px";          // stops the table from moving

  function showNextNumber(now) {
    const progress = Math.min((now - start) / duration, 1);     // from 0 to 1
    const slowedDown = 1 - (1 - progress) ** 3;                 // fast at first, slow at the end

    if (progress < 1) {
      const number = finalNumber * slowedDown;
      element.textContent = number.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }) + ending;
      requestAnimationFrame(showNextNumber);
    } else {
      element.textContent = finalText;                          // always end on the exact value
    }
  }

  requestAnimationFrame(showNextNumber);
}

const wantsLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!wantsLessMotion) {
  // This class tells style.css that animations are on
  document.documentElement.classList.add("animate");

  const observer = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("seen");
        observer.unobserve(entry.target);

        // The tables and the shelf tag have numbers to count
        if (entry.target.matches("table, .tag")) {
          entry.target.querySelectorAll(".count").forEach(countUp);
        }
      }
    }
  }, { rootMargin: "0px 0px -150px 0px" });  // starts when a box is 150 pixels inside the screen

  for (const box of document.querySelectorAll(".play")) {
    observer.observe(box);
  }
}
