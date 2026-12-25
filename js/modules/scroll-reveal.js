const revealElements = document.querySelectorAll(
  ".hero, .procedures, .clinic, .about, .reviews, .faq, .site-footer__main"
);

if ("IntersectionObserver" in window) {
  let previousScrollY = window.scrollY;
  let scrollDirection = 0;
  let isInitialObservation = true;
  const intersectingElements = new Set();
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          intersectingElements.add(entry.target);
        } else {
          intersectingElements.delete(entry.target);
        }
      });

      if (isInitialObservation || scrollDirection > 0) {
        intersectingElements.forEach((element) => {
          element.classList.add("is-visible");
          revealObserver.unobserve(element);
          intersectingElements.delete(element);
        });
      }

      isInitialObservation = false;
    },
    { rootMargin: "0px 0px -18% 0px" }
  );

  revealElements.forEach((element) => {
    element.classList.add("scroll-reveal");
    revealObserver.observe(element);
  });

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;
      scrollDirection =
        currentScrollY > previousScrollY
          ? 1
          : currentScrollY < previousScrollY
            ? -1
            : scrollDirection;
      previousScrollY = currentScrollY;

      if (scrollDirection > 0) {
        intersectingElements.forEach((element) => {
          element.classList.add("is-visible");
          revealObserver.unobserve(element);
          intersectingElements.delete(element);
        });
      }
    },
    { passive: true }
  );
} else {
  revealElements.forEach((element) => {
    element.classList.add("scroll-reveal");
    element.classList.add("is-visible");
  });
}
