export default async (page) => {
  await page.waitForTimeout(9000);
  const page_ = await page.evaluate(() => ({
    work: !!document.querySelector("#work"),
    github: !!document.querySelector("#work .github-activity"),
    gallery: !!document.querySelector("#gallery"),
    contact: !!document.querySelector("#contact"),
    projects: !!document.querySelector("#projects"),
    journey: !!document.querySelector("#journey"),
    tools: !!document.querySelector("#tools"),
    mainSections: [...document.querySelectorAll("main section")].map(
      (s) => s.id || s.className,
    ),
    sw: document.documentElement.scrollWidth,
    vw: innerWidth,
  }));
  await page.locator(".top-nav .about-toggle").click();
  await page.waitForTimeout(450);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-about-final.png",
  });
  const dialog = await page.evaluate(() => {
    const d = document.getElementById("about-dialog");
    return {
      open: d.open,
      sections: [...d.querySelectorAll(".about-section h3")].map(
        (h) => h.textContent,
      ),
      timeline: d.querySelectorAll(".about-timeline li").length,
      projects: d.querySelectorAll(".about-projects li").length,
      tools: d.querySelectorAll(".project-tech-list li").length,
      photoLoaded: (() => {
        const i = d.querySelector(".about-photo");
        return i.complete && i.naturalWidth > 0;
      })(),
    };
  });
  await page.evaluate(() => {
    const d = document.getElementById("about-dialog");
    d.scrollTop = d.scrollHeight;
  });
  await page.waitForTimeout(300);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-about-final-bottom.png",
  });
  return { page: page_, dialog };
};
