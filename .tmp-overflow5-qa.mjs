export default async (page) => {
  await page.waitForTimeout(9000);
  await page.setViewportSize({ width: 700, height: 900 });
  await page.waitForTimeout(500);
  return page.evaluate(() => {
    const de = document.documentElement;
    const probe = () => de.scrollWidth;
    const hidden = [];
    // Find elements whose presence widens the document by toggling display.
    const all = [...document.querySelectorAll("body *")];
    const base = probe();
    return {
      vw: innerWidth,
      docSW: de.scrollWidth,
      bodySW: document.body.scrollWidth,
      headerW: document.querySelector("header").getBoundingClientRect().width,
      navRect: (() => {
        const r = document.querySelector(".top-nav").getBoundingClientRect();
        return {
          x: Math.round(r.x),
          right: Math.round(r.right),
          w: Math.round(r.width),
        };
      })(),
      pill: (() => {
        const r = document
          .querySelector(".about-toggle")
          .getBoundingClientRect();
        return {
          x: Math.round(r.x),
          right: Math.round(r.right),
          w: Math.round(r.width),
        };
      })(),
      actions: (() => {
        const r = document
          .querySelector(".header-actions")
          .getBoundingClientRect();
        return {
          x: Math.round(r.x),
          right: Math.round(r.right),
          w: Math.round(r.width),
        };
      })(),
      logo: (() => {
        const r = document.querySelector(".logo").getBoundingClientRect();
        return { right: Math.round(r.right), w: Math.round(r.width) };
      })(),
    };
  });
};
