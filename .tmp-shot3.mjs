export default async function run(page) {
  await page.evaluate(() => {
    document.body.classList.remove("is-loading", "page-entering");
    document.body.classList.add("intro-complete");
    const intro = document.querySelector(".intro-screen");
    if (intro) intro.style.display = "none";
    localStorage.removeItem("portfolio-theme");
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForTimeout(300);
  const chess = page.locator(".chessph-card");
  await chess.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await chess.screenshot({ path: "/tmp/chess-card.png" });
  await chess.hover();
  await page.waitForTimeout(700);
  await chess.screenshot({ path: "/tmp/chess-card-hover.png" });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(400);
  await page.locator(".chessph-card").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page
    .locator(".chessph-card")
    .screenshot({ path: "/tmp/chess-card-mobile.png" });
  return { ok: true };
}
