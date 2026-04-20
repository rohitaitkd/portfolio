const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("js");

if (!reduceMotion) {
  const anchors = document.querySelectorAll('a[href^="#"]');

  anchors.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const target = document.querySelector(anchor.getAttribute("href"));

      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.14
    }
  );

  document.querySelectorAll(".reveal").forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${Math.min(index * 55, 420)}ms`);
    observer.observe(item);
  });

  const heroPanel = document.querySelector(".hero-panel");
  const portrait = document.querySelector(".portrait");

  window.addEventListener("pointermove", (event) => {
    if (!heroPanel || !portrait) {
      return;
    }

    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    heroPanel.style.setProperty("--tilt-x", `${y * -5}deg`);
    heroPanel.style.setProperty("--tilt-y", `${x * 6}deg`);
    portrait.style.setProperty("--shift-x", `${x * 14}px`);
    portrait.style.setProperty("--shift-y", `${y * 12}px`);
  });
} else {
  document.querySelectorAll(".reveal").forEach((item) => {
    item.classList.add("is-visible");
  });
}
