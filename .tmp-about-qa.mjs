export default async function run(page, ui) {
  const out = {};

  // Skip the intro splash, then find the header button.
  await page.evaluate(() =>
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })),
  );
  await page.waitForTimeout(900);

  out.headerButton = await page.evaluate(() => {
    const b = document.querySelector(".top-nav .about-toggle");
    if (!b) return null;
    const r = b.getBoundingClientRect();
    return {
      text: b.textContent.trim(),
      x: Math.round(r.x),
      y: Math.round(r.y),
      w: Math.round(r.width),
    };
  });

  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-about-header.png",
  });

  await page.getByRole("button", { name: "About me" }).first().click();
  await page.waitForTimeout(400);

  out.dialogOpen = await page.evaluate(() => {
    const d = document.getElementById("about-dialog");
    return d
      ? {
          open: d.open,
          title: d.querySelector("h2")?.textContent.trim(),
          sections: d.querySelectorAll(".about-section").length,
        }
      : null;
  });
  out.scrollHeight = await page.evaluate(() => {
    const d = document.getElementById("about-dialog");
    return { content: d.scrollHeight, client: d.clientHeight };
  });

  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-about-dialog.png",
  });

  // Scroll inside the dialog to the bottom to check the rest renders.
  await page.evaluate(() => {
    const d = document.getElementById("about-dialog");
    d.scrollTop = d.scrollHeight;
  });
  await page.waitForTimeout(300);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-about-bottom.png",
  });

  // Close with Escape, then reopen in light theme to check contrast.
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  out.closedByEscape = await page.evaluate(
    () => !document.getElementById("about-dialog").open,
  );

  await page.evaluate(() => document.body.classList.add("light-theme"));
  await page.getByRole("button", { name: "About me" }).first().click();
  await page.waitForTimeout(400);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-about-light.png",
  });

  // Mobile: the button lives in the hamburger menu.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => document.getElementById("about-dialog").close());
  await page.waitForTimeout(200);
  await page.locator(".mobile-menu-toggle").click();
  await page.waitForTimeout(250);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-about-mobile-menu.png",
  });
  await page.locator(".mobile-nav .about-toggle").click();
  await page.waitForTimeout(400);
  out.mobile = await page.evaluate(() => ({
    open: document.getElementById("about-dialog").open,
    menuHidden: document.getElementById("mobile-nav-menu").hidden,
  }));
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-about-mobile.png",
  });

  return out;
}
