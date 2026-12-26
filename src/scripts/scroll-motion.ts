const motion = matchMedia("(prefers-reduced-motion: no-preference)");

const targets = [
  ":scope > .breadcrumb",
  ":scope > .panel:not([data-economy-chart], [data-comparison], :has(form, select, input, button))",
  ":scope > .goal-section > h2",
  ":scope > .goal-section > search",
  ":scope > .goal-section > .shortcuts",
  ".catalog-links > .goal-card",
  ".shortcuts > h3",
  ".shortcuts > a",
  ".quick-links > a",
  ".resources > a",
  "#cotacoes > *",
  ".steps-grid > .steps",
  ".cards > .panel",
  ".central-links > a",
  "[data-controls] > .panel",
  ".central-grid > .panel",
  ".guide > h2",
].join(",");

function setUpScrollMotion() {
  const main = document.querySelector<HTMLElement>("main");
  if (!main || !motion.matches || !("IntersectionObserver" in window)) return;

  const candidates = Array.from(main.querySelectorAll<HTMLElement>(targets));
  const viewportBottom = window.innerHeight;

  // Leave the first screen and deep-linked content visible immediately.
  const pending = candidates.filter((element) => {
    if (element.matches(":target") || element.querySelector(":target"))
      return false;
    return (
      element.getClientRects().length === 0 ||
      element.getBoundingClientRect().top > viewportBottom
    );
  });
  const finish = (element: HTMLElement) => {
    element.removeAttribute("data-scroll-reveal");
    element.style.removeProperty("--reveal-delay");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const orderByGroup = new Map<Element | null, number>();
      for (const entry of entries) {
        if (!entry.isIntersecting || !motion.matches) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        if (
          element.matches(":focus-within, :target") ||
          element.querySelector(":target")
        ) {
          finish(element);
          continue;
        }
        const group = element.parentElement;
        const order = orderByGroup.get(group) ?? 0;
        orderByGroup.set(group, order + 1);
        element.style.setProperty(
          "--reveal-delay",
          Math.min(order * 65, 195) + "ms",
        );
        element.dataset.scrollReveal = "entering";
        element.addEventListener("animationcancel", () => finish(element), {
          once: true,
        });
        element.addEventListener("animationend", () => finish(element), {
          once: true,
        });
      }
    },
    { rootMargin: "0px 0px -16px 0px" },
  );

  for (const element of pending) {
    element.dataset.scrollReveal = "waiting";
    observer.observe(element);
  }

  motion.addEventListener(
    "change",
    () => {
      if (motion.matches) return;
      observer.disconnect();
      for (const element of pending) finish(element);
    },
    { once: true },
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setUpScrollMotion, {
    once: true,
  });
} else {
  setUpScrollMotion();
}
