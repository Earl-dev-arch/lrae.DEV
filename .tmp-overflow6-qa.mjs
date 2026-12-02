export default async (page) => {
  await page.waitForTimeout(9000);
  const rows = [];
  for (const w of [700, 760, 820, 900, 960, 1100, 1280]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(350);
    rows.push(
      await page.evaluate(() => {
        const nav = document.querySelector(".top-nav");
        const r = nav.getBoundingClientRect();
        const scroll = nav.scrollWidth;
        const at = (x) =>
          document
            .elementFromPoint(x, 38)
            ?.closest("a,button")
            ?.textContent?.trim()
            .slice(0, 12) ?? null;
        const pill = document.querySelector(".top-nav .about-toggle");
        const pr = pill.getBoundingClientRect();
        return {
          vw: innerWidth,
          docSW: document.documentElement.scrollWidth,
          nav: {
            x: Math.round(r.x),
            right: Math.round(r.right),
            w: Math.round(r.width),
            scrollW: scroll,
          },
          pillRight: Math.round(pr.right),
          pillOnTop:
            document
              .elementFromPoint(pr.x + pr.width / 2, pr.y + pr.height / 2)
              ?.closest("button") === pill,
          navRightHit: at(r.right - 30),
          pillHit: at(pr.x + 20),
        };
      }),
    );
  }
  return rows;
};
