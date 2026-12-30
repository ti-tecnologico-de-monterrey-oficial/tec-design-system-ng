import { expect, test } from '@playwright/test';

for (const width of [390, 1440]) {
  test(`image caption uses a gradient and padded text at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/pages/image');
    const image = page.locator('app-image-page bmb-image');
    const caption = image.locator('.bmb_image-caption');
    await expect(caption).toBeVisible();
    await expect(caption).toHaveCSS('pointer-events', 'none');
    const styles = await caption.evaluate((element) => {
      const text = element.querySelector('bmb-simple-text')!;
      return {
        gradient: getComputedStyle(element, '::before').backgroundImage,
        padding: parseFloat(getComputedStyle(element).paddingLeft),
        offset:
          text.getBoundingClientRect().left -
          element.getBoundingClientRect().left,
      };
    });
    expect(styles.gradient).toContain('linear-gradient');
    expect(styles.padding).toBeGreaterThan(0);
    expect(styles.offset).toBeCloseTo(styles.padding, 1);

    const height = await image.evaluate((element) => element.offsetHeight);
    await page.getByText('showCaption', { exact: true }).click();
    await expect(caption).toHaveCount(0);
    expect(await image.evaluate((element) => element.offsetHeight)).toBe(
      height,
    );
  });
}
