export default async function run(page) {
  await page.evaluate(() => {
    document.body.classList.remove("is-loading", "page-entering");
    document.body.classList.add("intro-complete");
    const intro = document.querySelector(".intro-screen");
    if (intro) intro.style.display = "none";
  });
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    document
      .querySelectorAll(".scroll-reveal-left")
      .forEach((el) => el.classList.add("is-revealed"));
    document.getElementById("projects").scrollIntoView({ block: "start" });
  });
  await page.waitForTimeout(900);
  await page.screenshot({ path: "/tmp/projects.png", fullPage: false });
  return { y: await page.evaluate(() => window.scrollY) };
}
