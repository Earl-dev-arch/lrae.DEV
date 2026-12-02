export default async (page) => {
  await page.waitForTimeout(9000);
  await page.locator(".top-nav .about-toggle").click();
  await page.waitForTimeout(450);
  await page.screenshot({
    path: "/home/lraedev/Documents/lrae.DEV/.tmp-about-final.png",
  });
  return await page.evaluate(() => {
    const d = document.getElementById("about-dialog");
    return {
      open: d.open,
      sections: d.querySelectorAll(".about-section").length,
    };
  });
};
