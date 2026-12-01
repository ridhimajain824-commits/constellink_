import { expect, test } from '@playwright/test';

test.describe('Constellink Pass-and-Play Flow & Persistence', () => {
  test('completes a full Easy game from Landing -> Setup -> Reveal -> Results -> Universe', async ({
    page,
  }) => {
    await page.goto('/');

    // Landing page & interactive demo check
    await expect(
      page.getByRole('heading', { name: /Some connections are/i }),
    ).toBeVisible();
    await page.getByRole('button', { name: /Exploring somewhere new/i }).click();
    await expect(page.getByText(/Connection illuminated/i)).toBeVisible();

    // Navigate to Setup
    await page.getByRole('link', { name: 'Start Playing' }).first().click();
    await expect(page).toHaveURL(/\/play$/);

    // Fill Player names
    await page.getByLabel('Display Name').nth(0).fill('Aarav');
    await page.getByLabel('Display Name').nth(1).fill('Meera');

    // Choose Design mode so we know the exact constellation, or Mystery Mode
    await page.getByRole('button', { name: /Choose a Design/i }).click();
    await page.getByRole('button', { name: /Crescent/i }).click();

    await page.getByRole('button', { name: /Begin Discovery/i }).click();
    await expect(page).toHaveURL(/\/game\/handoff$/);

    // Handoff to Aarav
    await expect(page.getByText(/Pass the device to Aarav/i)).toBeVisible();
    await page.getByRole('button', { name: /I’m Ready|I'm Ready/i }).click();
    await expect(page).toHaveURL(/\/game\/answer$/);

    // Aarav answers 5 questions (always option A = index 0)
    for (let i = 0; i < 5; i += 1) {
      await page.getByRole('radio').first().click();
      await page.getByRole('button', { name: /Continue/i }).click();
    }

    // Handoff to Meera
    await expect(page).toHaveURL(/\/game\/handoff$/);
    await expect(page.getByText(/Pass the device to Meera/i)).toBeVisible();

    // Verify page refresh preserves phase!
    await page.reload();
    await expect(page).toHaveURL(/\/game\/handoff$/);
    await expect(page.getByText(/Pass the device to Meera/i)).toBeVisible();

    await page.getByRole('button', { name: /I’m Ready|I'm Ready/i }).click();
    await expect(page).toHaveURL(/\/game\/answer$/);

    // Meera answers 5 questions (always option A = index 0)
    for (let i = 0; i < 5; i += 1) {
      await page.getByRole('radio').first().click();
      await page.getByRole('button', { name: /Continue/i }).click();
    }

    // Handoff to Aarav for guessing
    await expect(page).toHaveURL(/\/game\/handoff$/);
    await expect(page.getByText(/Pass the device to Aarav/i)).toBeVisible();
    await page.getByRole('button', { name: /I’m Ready|I'm Ready/i }).click();
    await expect(page).toHaveURL(/\/game\/guess$/);

    // Aarav guesses 5 questions (picks option A = index 0 -> all correct!)
    for (let i = 0; i < 5; i += 1) {
      await page.getByRole('radio').first().click();
      await page.getByRole('button', { name: /Submit Guess/i }).click();
      await expect(page.getByText(/Connection illuminated/i)).toBeVisible();
      await page.getByRole('button', { name: /Next Question|Continue/i }).click();
    }

    // Handoff to Meera for guessing
    await expect(page).toHaveURL(/\/game\/handoff$/);
    await expect(page.getByText(/Pass the device to Meera/i)).toBeVisible();
    await page.getByRole('button', { name: /I’m Ready|I'm Ready/i }).click();
    await expect(page).toHaveURL(/\/game\/guess$/);

    // Meera guesses 5 questions (picks option A = index 0 -> unlocks 6th edge and completes)
    for (let i = 0; i < 5; i += 1) {
      await page.getByRole('radio').first().click();
      await page.getByRole('button', { name: /Submit Guess/i }).click();
      await page.getByRole('button', { name: /Next Question|Continue/i }).click();
    }

    // Reveal page
    await expect(page).toHaveURL(/\/game\/reveal$/);
    await expect(page.getByRole('heading', { name: /Crescent/i })).toBeVisible();
    await page.getByRole('button', { name: /View Discovery Results/i }).click();

    // Results page
    await expect(page).toHaveURL(/\/results$/);
    await expect(page.getByText('100%')).toBeVisible();
    await expect(page.getByText(/6 \/ 6/)).toBeVisible();

    // Universe page contains the saved game
    await page.getByRole('link', { name: /My Universe/i }).first().click();
    await expect(page).toHaveURL(/\/universe$/);
    await expect(page.getByText(/Aarav & Meera/i)).toBeVisible();

    // Wallpaper download works via Canvas API
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: /Download Desktop Wallpaper/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('constellink-crescent-desktop.png');
  });

  test('renders Explore, How to Play, and Settings pages cleanly', async ({ page }) => {
    await page.goto('/explore');
    await expect(
      page.getByRole('heading', { name: /Explore the twelve constellations/i }),
    ).toBeVisible();
    await page.getByRole('button', { name: /Beyond · 12/i }).click();
    await expect(page.getByRole('button', { name: /Dragon/i })).toBeVisible();

    await page.goto('/how-to-play');
    await expect(
      page.getByRole('heading', { name: /How Constellink Works/i }),
    ).toBeVisible();

    await page.goto('/settings');
    await expect(page.getByRole('heading', { name: /Settings/i })).toBeVisible();
  });

  test('redirects direct navigation to gameplay routes when no active game exists', async ({
    page,
  }) => {
    await page.goto('/game/guess');
    await expect(page).toHaveURL(/\/play$/);

    await page.goto('/game/answer');
    await expect(page).toHaveURL(/\/play$/);
  });
});
