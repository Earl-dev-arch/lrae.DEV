export default async (page) => {
  const out = {};
  for (const w of [700, 760, 820, 900, 960]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(250);
    out[w] = await page.evaluate(() => {
      const h = document.querySelector("header");
      const kids = [...h.children].map(
        (e) =>
          (e.className || e.tagName) +
          "=" +
          Math.round(e.getBoundingClientRect().width),
      );
      return {
        vw: innerWidth,
        sw: document.documentElement.scrollWidth,
        headerSW: h.scrollWidth,
        headerCW: h.clientWidth,
        kids,
        available: getComputedStyle(document.querySelector(".available"))
          .display,
      };
    });
  }
  return out;
};
