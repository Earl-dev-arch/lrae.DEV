export default async (page) => {
  const out = {};

  // ---------- Phone ----------
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(9000);

  out.phone = await page.evaluate(() => {
    const pill = document.querySelector(
      ".header-actions .about-toggle--header",
    );
    const theme = document.querySelector(".theme-toggle");
    const burger = document.querySelector(".mobile-menu-toggle");
    const logo = document.querySelector(".logo");
    const rect = (e) => {
      const r = e.getBoundingClientRect();
      return {
        x: Math.round(r.x),
        right: Math.round(r.right),
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
    };
    return {
      pillVisible: pill ? getComputedStyle(pill).display !== "none" : null,
      pill: pill ? rect(pill) : null,
      pillLabel: pill?.querySelector(".about-toggle-label")?.textContent.trim(),
      theme: rect(theme),
      burger: rect(burger),
      logo: rect(logo),
      order: [...document.querySelector(".header-actions").children].map(
        (c) => c.tagName + "." + c.className,
      ),
      overlaps: (() => {
        const a = pill.getBoundingClientRect();
        const b = theme.getBoundingClientRect();
        const c = burger.getBoundingClientRect();
        const l = logo.getBoundingClientRect();
        const hit = (r1, r2) => r1.right > r2.left && r2.right > r1.left;
        return {
          pillTheme: hit(a, b),
          pillBurger: hit(a, c),
          pillLogo: hit(a, l),
        };
      })(),
      overflow: document.documentElement.scrollWidth > innerWidth,
      scrollW: document.documentElement.scrollWidth,
      vw: innerWidth,
    };
  });

  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-ph-header.png",
  });

  // Opens from the header pill without touching the menu
  await page.locator(".header-actions .about-toggle--header").click();
  await page.waitForTimeout(450);
  out.phoneOpen = await page.evaluate(() => ({
    open: document.getElementById("about-dialog").open,
    menuHidden: document.getElementById("mobile-nav-menu").hidden,
    expanded: document
      .querySelector(".header-actions .about-toggle--header")
      .getAttribute("aria-expanded"),
    dialogWidth: Math.round(
      document.getElementById("about-dialog").getBoundingClientRect().width,
    ),
  }));
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-ph-dialog.png",
  });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  out.afterClose = await page.evaluate(() => ({
    open: document.getElementById("about-dialog").open,
    expanded: document
      .querySelector(".header-actions .about-toggle--header")
      .getAttribute("aria-expanded"),
  }));

  // Light theme
  await page.evaluate(() => document.body.classList.add("light-theme"));
  await page.waitForTimeout(400);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-ph-light.png",
    clip: { x: 0, y: 0, width: 390, height: 64 },
  });
  await page.evaluate(() => document.body.classList.remove("light-theme"));

  // Menu still works and still has its entry
  await page.locator(".mobile-menu-toggle").click();
  await page.waitForTimeout(300);
  out.menu = await page.evaluate(() => ({
    popupHidden: document.getElementById("mobile-nav-menu").hidden,
    entryVisible: (() => {
      const b = document.querySelector(".mobile-nav .about-toggle");
      return b
        ? getComputedStyle(b).display !== "none" &&
            b.getBoundingClientRect().width > 0
        : false;
    })(),
  }));
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-ph-menu.png",
  });
  await page.locator(".mobile-nav .about-toggle").click();
  await page.waitForTimeout(400);
  out.menuOpens = await page.evaluate(
    () => document.getElementById("about-dialog").open,
  );
  await page.evaluate(() => document.getElementById("about-dialog").close());

  // Smallest common phone width
  await page.setViewportSize({ width: 320, height: 640 });
  await page.waitForTimeout(400);
  out.narrow = await page.evaluate(() => {
    const pill = document
      .querySelector(".header-actions .about-toggle--header")
      .getBoundingClientRect();
    const logo = document.querySelector(".logo").getBoundingClientRect();
    const burger = document
      .querySelector(".mobile-menu-toggle")
      .getBoundingClientRect();
    return {
      scrollW: document.documentElement.scrollWidth,
      vw: innerWidth,
      pillRight: Math.round(pill.right),
      logoRight: Math.round(logo.right),
      burgerRight: Math.round(burger.right),
    };
  });
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-ph-320.png",
    clip: { x: 0, y: 0, width: 320, height: 64 },
  });

  // ---------- Desktop unchanged ----------
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForTimeout(400);
  out.desktop = await page.evaluate(() => ({
    headerPillDisplay: getComputedStyle(
      document.querySelector(".header-actions .about-toggle--header"),
    ).display,
    navPillVisible: (() => {
      const b = document.querySelector(".top-nav .about-toggle");
      return (
        getComputedStyle(b).display !== "none" &&
        b.getBoundingClientRect().width > 0
      );
    })(),
    visibleAboutButtons: [...document.querySelectorAll(".about-toggle")].filter(
      (b) => b.getBoundingClientRect().width > 0,
    ).length,
  }));
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-ph-desktop.png",
    clip: { x: 0, y: 0, width: 1280, height: 80 },
  });

  return out;
};
