export default async function run(page, ui) {
  await page.evaluate(() =>
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })),
  );
  await page.waitForTimeout(1000);

  const geo = await page.evaluate(() => {
    const b = document.querySelector(".top-nav .about-toggle");
    const r = b.getBoundingClientRect();
    const cs = getComputedStyle(b);
    return {
      x: Math.round(r.x),
      right: Math.round(r.right),
      w: Math.round(r.width),
      h: Math.round(r.height),
      vw: innerWidth,
      overflow: document.documentElement.scrollWidth > innerWidth,
    };
  });

  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-btn-header.png",
  });
  await page.locator(".top-nav .about-toggle").hover();
  await page.waitForTimeout(350);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-btn-hover.png",
    clip: { x: 520, y: 0, width: 480, height: 76 },
  });

  // Keyboard focus ring
  await page.mouse.move(10, 400);
  await page.locator(".top-nav .about-toggle").focus();
  await page.waitForTimeout(250);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-btn-focus.png",
    clip: { x: 520, y: 0, width: 480, height: 76 },
  });

  // Light theme
  await page.evaluate(() => document.body.classList.add("light-theme"));
  await page.locator(".top-nav .about-toggle").hover();
  await page.waitForTimeout(350);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-btn-light.png",
    clip: { x: 520, y: 0, width: 480, height: 76 },
  });

  // Tablet width: make sure the nav + pill still fit
  await page.evaluate(() => document.body.classList.remove("light-theme"));
  await page.setViewportSize({ width: 700, height: 900 });
  await page.waitForTimeout(300);
  const tablet = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > innerWidth,
    sw: document.documentElement.scrollWidth,
    vw: innerWidth,
  }));
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-btn-tablet.png",
    clip: { x: 0, y: 0, width: 700, height: 80 },
  });

  // Mobile menu row
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(250);
  await page.locator(".mobile-menu-toggle").click();
  await page.waitForTimeout(300);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-btn-mobile.png",
  });

  // Still opens the dialog
  await page.locator(".mobile-nav .about-toggle").click();
  await page.waitForTimeout(350);
  const opens = await page.evaluate(
    () => document.getElementById("about-dialog").open,
  );

  return { geo, tablet, opens };
}
