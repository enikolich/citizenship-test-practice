const { test, expect } = require('./helpers');

// Local answers in fixed order: 23, 29, 30, 38, 39, 57, 61, 62
const start = async (page, app, { listen = true, say = [], hold = null, date } = {}) => {
  await app.open('drive', { date });
  await page.uncheck('#dShuffle');
  await page.selectOption('#dSet', 'local');
  await page.setChecked('#dListen', listen);
  await page.evaluate(([say, hold]) => { fake.say = say; fake.hold = hold }, [say, hold]);
  await page.click('#dPlay');
};
const played = page => page.evaluate(() => fake.played.map(s => s.replace('audio/', '').replace('.mp3', '')));

test('grades spoken answers and reads the right answer back', async ({ page, app }) => {
  await start(page, app, { say: ['Patty Murray', 'Bob Ferguson', null], hold: 'q038' });
  await expect(page.locator('#dQ')).toContainText('38.', { timeout: 15000 });
  const { cards } = await app.saved();
  expect(cards[23].last).toBe(1);
  expect(cards[29].last).toBe(0);
  expect(cards[30]).toBeUndefined(); // silence is not graded
  expect(await played(page)).toEqual(['q023-q', 'fb-correct2', 'a/q023-1', 'gap', 'q029-q', 'fb-missed', 'a/q029-0', 'gap', 'q030-q', 'fb-none', 'q030-a', 'gap', 'q038-q']);
});

test('plays to the end without listening, then starts again', async ({ page, app }) => {
  await start(page, app, { listen: false });
  await expect(page.locator('#dState')).toHaveText('Finished');
  expect(await played(page)).toEqual(['q023', 'q029', 'q030', 'q038', 'q039', 'q057', 'q061', 'q062']);
  await app.fake(() => { fake.hold = '.mp3' });
  await page.click('#dNext');
  await expect(page.locator('#dPos')).toHaveText('1 of 8');
});

test('Skip before Start begins with the first question', async ({ page, app }) => {
  await app.open('drive');
  await app.fake(() => { fake.hold = '.mp3' });
  await page.click('#dNext');
  await expect(page.locator('#dPos')).toHaveText('1 of 128');
});

test('turning Listen off takes effect on the next question', async ({ page, app }) => {
  await start(page, app, { hold: 'q023-q' });
  await page.uncheck('#dListen');
  await page.evaluate(() => { fake.hold = null; document.getElementById('dAudio').play() });
  await expect(page.locator('#dState')).toHaveText('Finished', { timeout: 15000 });
  expect(await played(page)).toContain('q029');
  expect(await page.evaluate(() => fake.listens)).toBe(1);
});

test('a blocked microphone falls back to playing questions with a pause', async ({ page, app }) => {
  await start(page, app, { say: [{ error: 'not-allowed' }] });
  await expect(page.locator('#dState')).toHaveText('Finished', { timeout: 15000 });
  expect(await played(page)).toContain('q029');
  await expect(page.locator('#dListenNote')).toContainText('microphone is blocked');
});

test('a study track stops the question in progress', async ({ page, app }) => {
  await start(page, app, { hold: '.mp3' });
  await page.locator('#tracks button').first().click();
  await expect(page.locator('#dState')).toHaveText('Playing track');
  await page.waitForTimeout(500);
  expect((await played(page)).at(-1)).toBe('track-government');
  expect(await page.evaluate(() => fake.listens)).toBe(0);
});

test('when a study track ends, Start goes back to questions', async ({ page, app }) => {
  await app.open('drive');
  await page.locator('#tracks button').nth(2).click();
  await expect(page.locator('#dState')).toHaveText('Ready');
  await app.fake(() => { fake.hold = '.mp3' });
  await page.click('#dPlay');
  await expect(page.locator('#dPos')).toHaveText('1 of 128');
});

test('changing the question set clears the old question and its buttons', async ({ page, app }) => {
  await start(page, app, { listen: false, hold: '.mp3' });
  await expect(page.locator('#dGrade')).toBeVisible();
  await page.selectOption('#dSet', 'all');
  await expect(page.locator('#dGrade')).toBeHidden();
  await expect(page.locator('#dState')).toHaveText('Ready');
});

test('a passenger can grade each question only once', async ({ page, app }) => {
  await start(page, app, { listen: false, hold: '.mp3' });
  await page.click('#dMiss');
  await page.click('#dPlay');
  await page.click('#dPlay');
  await expect(page.locator('#dGrade')).toBeHidden();
  expect((await app.saved()).cards[23].w).toBe(1);
  await page.click('#dNext');
  await expect(page.locator('#dGrade')).toBeVisible();
});

for (const listen of [true, false])
  test(`lost connection stops with Try again (listen ${listen})`, async ({ page, app }) => {
    await app.open('drive');
    await page.setChecked('#dListen', listen);
    await app.fake(() => { fake.broken = true });
    await page.click('#dPlay');
    await expect(page.locator('#dState')).toHaveText('Audio could not load');
    await expect(page.locator('#dPlay')).toHaveText('Try again');
    expect(await played(page)).toHaveLength(1);
    await app.fake(() => { fake.broken = false; fake.hold = '.mp3' });
    await page.click('#dPlay');
    await expect(page.locator('#dPos')).toHaveText('1 of 128');
    await expect(page.locator('#dState')).toHaveText('Playing');
  });

for (const listen of [true, false])
  test(`after January 3 the audio never names the old Speaker (listen ${listen})`, async ({ page, app }) => {
    await start(page, app, { listen, date: '2027-01-10T10:00:00', hold: 'q038' });
    await expect(page.locator('#dQ')).toContainText('38.', { timeout: 15000 });
    const p = await played(page);
    for (const old of ['q030', 'q030-a', 'a/q030-0', 'a/q030-1']) expect(p).not.toContain(old);
    const now = await page.evaluate(() => window.civics.answers(window.civics.Q[29]).a[0]);
    expect((await page.evaluate(() => fake.spoken)).join()).toContain(now);
  });
