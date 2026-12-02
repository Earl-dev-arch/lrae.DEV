export default async (page) => {
  await page.setViewportSize({ width: 700, height: 900 });
  await page.waitForTimeout(300);
  return page.evaluate(() => {
    const vw = innerWidth;
    const sw = document.documentElement.scrollWidth;
    const offenders = [];
    document.querySelectorAll("body *").forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.right > vw + 1 && r.width > 0) {
        const p = e.parentElement;
        const clipped = p && getComputedStyle(p).overflowX !== "visible";
        if (!clipped)
          offenders.push(
            (e.tagName + "." + (e.className || "")).slice(0, 48) +
              "@" +
              Math.round(r.right),
          );
      }
    });
    return { vw, sw, offenders: offenders.slice(0, 10) };
  });
};
