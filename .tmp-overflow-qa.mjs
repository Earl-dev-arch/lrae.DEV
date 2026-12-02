export default async (page) => {
  await page.setViewportSize({ width: 700, height: 900 });
  await page.waitForTimeout(300);
  return page.evaluate(() => ({
    vw: innerWidth,
    sw: document.documentElement.scrollWidth,
    failed: [...document.querySelectorAll("header *")]
      .filter((e) => e.getBoundingClientRect().right > innerWidth + 1)
      .map(
        (e) =>
          (e.className || e.tagName) +
          "@" +
          Math.round(e.getBoundingClientRect().right),
      )
      .slice(0, 6),
  }));
};
