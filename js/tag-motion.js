const pixelsPerSecond = [48, -34, 42];
const motionScale = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.25 : 1;

document.querySelectorAll(".popular-tags .tag-row").forEach((row, index) => {
  const copies = Array.from(row.children, (tag) => {
    const copy = tag.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    return copy;
  });
  row.append(...copies);

  const distance =
    copies[0].getBoundingClientRect().left -
    row.firstElementChild.getBoundingClientRect().left;
  const speed = pixelsPerSecond[index] * motionScale;
  const offsets = speed > 0 ? [-distance, 0] : [0, -distance];

  row.animate(
    offsets.map((offset) => ({ transform: `translateX(${offset}px)` })),
    { duration: (distance / Math.abs(speed)) * 1000, iterations: Infinity, easing: "linear" },
  );
});
