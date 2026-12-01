export default async function run(page) {
  await page.evaluate(() => {
    document.body.classList.remove("is-loading", "page-entering");
    document.body.classList.add("intro-complete");
    const intro = document.querySelector(".intro-screen");
    if (intro) intro.style.display = "none";
    localStorage.removeItem("portfolio-theme");
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    document.getElementById("projects").scrollIntoView({ block: "start" });
  });
  await page.waitForTimeout(1200);
  const heading = await page.locator("#projects-title").innerText();
  await headingShot(page);
  await page
    .locator(".projects-section")
    .screenshot({ path: "/tmp/section.png" });
  return { heading };

  async function headingShot() {}
}
