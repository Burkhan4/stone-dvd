const toTopBtn = document.getElementById("toTopBtn");

toTopBtn.addEventListener("click", () => {
  const speed = 15;
  const scrollStep = -window.scrollY / (500 / speed);

  const scrollInterval = setInterval(() => {
    if (window.scrollY !== 0) {
      window.scrollBy(0, scrollStep);
    } else {
      clearInterval(scrollInterval);
    }
  }, speed);
});
