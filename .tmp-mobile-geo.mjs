export default async (page) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(9000);
  await page.locator(".mobile-menu-toggle").click();
  await page.waitForTimeout(300);
  const geo = await page.evaluate(() => {
    const nav = document.querySelector(".mobile-nav");
    const btn = nav.querySelector(".about-toggle");
    const link = nav.querySelector("a");
    const r = (e) => {
      const b = e.getBoundingClientRect();
      return {
        x: Math.round(b.x),
        w: Math.round(b.width),
        right: Math.round(b.right),
        h: Math.round(b.height),
      };
    };
    return {
      nav: r(nav),
      btn: r(btn),
      link: r(link),
      navCS: getComputedStyle(nav).alignItems,
      btnCS: getComputedStyle(btn).width,
    };
  });
  await page.locator(".mobile-nav .about-toggle").click();
  await page.waitForTimeout(300);
  const open = await page.evaluate(
    () => document.getElementById("about-dialog").open,
  );
  return { geo, open };
};
