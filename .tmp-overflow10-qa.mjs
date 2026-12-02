export default async (page) => {
  await page.waitForTimeout(9000);
  await page.setViewportSize({ width: 700, height: 900 });
  await page.waitForTimeout(400);
  return page.evaluate(() => {
    const a = document.querySelector("#work .github-activity");
    const svg = document.querySelector("svg");
    const label = a.querySelector(".github-activity-label");
    const cs = getComputedStyle(label);
    return {
      labelText: label.textContent.trim(),
      labelW: Math.round(label.getBoundingClientRect().width),
      labelFont: cs.fontSize,
      labelFamily: cs.fontFamily,
      labelWhiteSpace: cs.whiteSpace,
      labelScrollW: label.scrollWidth,
      labelRect: (() => {
        const r = label.getBoundingClientRect();
        return { x: Math.round(r.x), right: Math.round(r.right) };
      })(),
      order: [...a.children].map(
        (c) => c.tagName + "." + (c.getAttribute("class") || ""),
      ),
    };
  });
};
