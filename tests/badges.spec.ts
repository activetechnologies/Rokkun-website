/** Our story, "Certified and compliant": the words of a round badge stay inside its inner ring, also when the name takes two lines. */
import { expect, test } from '@playwright/test';

for (const width of [1440, 1181, 1180, 1024, 981, 390, 320]) {
  test(`${width}px: no badge runs over its ring`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/about/our-story');
    await page.evaluate(() => document.fonts.ready);
    const badges = await page.evaluate(() => [...document.querySelectorAll<SVGCircleElement>('#trust circle.i')].filter((c) => c.checkVisibility()).map((ring) => {
      const box = ring.ownerSVGElement!.getBoundingClientRect(), item = ring.closest('li')!;
      const cx = box.x + box.width / 2, cy = box.y + box.height / 2, inner = (box.width / 120) * ring.r.baseVal.value;
      let far = 0;
      for (const el of item.querySelectorAll('small,b,em')) {
        const words = document.createRange();
        words.selectNodeContents(el);
        const half = parseFloat(getComputedStyle(el).fontSize) * 0.36; // half the height of a capital
        for (const line of words.getClientRects()) {
          if (line.width < 3) continue;
          const y = line.y + line.height / 2;
          for (const cornerY of [y - half, y + half]) for (const x of [line.left, line.right]) far = Math.max(far, Math.hypot(x - cx, cornerY - cy));
        }
      }
      return { name: item.querySelector('b')!.textContent!.trim(), room: Math.round(inner - far) };
    }));
    expect(badges.length).toBe(width > 980 ? 8 : 2);
    expect(badges.filter((b) => b.room < 3)).toEqual([]); // at least 3px between the words and the ring
  });
}
