const { test, expect, at, allCards } = require('./helpers');

test.describe('page', () => {
  for (const tab of ['study', 'test', 'reading', 'drive', 'timeline', 'progress'])
    test(`${tab} fits the screen`, async ({ page, app, isMobile }) => {
      await app.open(tab);
      await expect(page.locator('#v-' + tab)).toBeVisible();
      for (const width of isMobile ? [320, 375, 390, 430] : [768, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        const spill = await page.evaluate(() => [...document.querySelectorAll('main *, nav a')].filter(e => {
          const r = e.getBoundingClientRect();
          return r.width && !e.closest('svg') && (r.right > innerWidth + 1 || r.left < -1);
        }).map(e => e.tagName + ' ' + e.textContent.slice(0, 30)));
        expect(spill, `width ${width}`).toEqual([]);
      }
    });

  test('the countdown moves on when the page stays open overnight', async ({ page, app }) => {
    await app.open();
    await expect(page.locator('#days')).toHaveText('24');
    await page.clock.setFixedTime(new Date('2027-01-20T09:00:00'));
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect(page.locator('#days')).toHaveText('1');
    await expect(page.locator('#daysLbl')).toHaveText('day until Jan 21');
  });

  test('damaged saved progress does not break the page', async ({ page, app }) => {
    await app.open('progress', { raw: '{"v":1}' });
    await expect(page.locator('#knownBig')).toHaveText('0 of 128');
  });
});

test.describe('flashcards', () => {
  const grade = async (page, b) => { await page.click('#reveal'); await page.click(b) };

  test('grading saves progress that survives a reload', async ({ page, app }) => {
    await app.open();
    await grade(page, '#miss');
    await grade(page, '#got');
    const before = (await app.saved()).cards;
    expect(Object.values(before).map(c => c.last).sort()).toEqual([0, 1]);
    await page.reload();
    expect((await app.saved()).cards).toEqual(before);
    await expect(page.locator('#list .dot.m')).toHaveCount(1);
  });

  test('a card becomes known only over several days', async ({ page, app }) => {
    await app.open('study');
    await page.selectOption('#filter', 'local');
    for (let i = 0; i < 60; i++) await grade(page, '#got');
    const cards = Object.values((await app.saved()).cards);
    expect(cards).toHaveLength(8);
    expect(cards.map(c => c.b)).toEqual(Array(8).fill(1));
  });

  test('four right answers on different days make a card known', async ({ page, app }) => {
    await app.open('study', { cards: allCards({ 5: { b: 3, due: at('2026-12-28T09:00:00'), r: 3, w: 0, last: 1 } }) });
    await expect(page.locator('#fc .pill')).toHaveText('Question 5 of 128');
    await grade(page, '#got');
    expect((await app.saved()).cards[5].b).toBe(4);
    await expect(page.locator('#fc .result')).toHaveText('All caught up');
  });

  test('missing the last due card brings it back instead of "All caught up"', async ({ page, app }) => {
    await app.open('study', { cards: allCards({ 5: { b: 1, due: at('2026-12-28T09:00:00'), r: 1, w: 0, last: 1 } }) });
    await grade(page, '#miss');
    await expect(page.locator('#fc .pill')).toHaveText('Question 5 of 128');
  });

  test('"All caught up" says when the next review is', async ({ page, app }) => {
    await app.open('study', { cards: allCards({}, { b: 2, due: at('2026-12-29T23:00:00'), r: 2, w: 0, last: 1 }) });
    await expect(page.locator('#fc')).toContainText('due in 2 days.');
  });

  test('keyboard: space shows, 1 and 2 grade, and space still opens list entries', async ({ page, app, isMobile }) => {
    test.skip(isMobile, 'no keyboard');
    await app.open();
    await page.keyboard.press('Space');
    await expect(page.locator('#got')).toBeVisible();
    await page.keyboard.press('1');
    expect(Object.values((await app.saved()).cards)[0].last).toBe(0);
    const first = page.locator('#list details').first();
    await first.locator('summary').focus();
    await page.keyboard.press('Space');
    await expect(first).toHaveAttribute('open', '');
    await expect(page.locator('#reveal')).toBeVisible();
  });

  test('search finds questions by answer', async ({ page, app }) => {
    await app.open();
    await page.fill('#search', 'olympia');
    await expect(page.locator('#list details')).toHaveCount(1);
    await page.fill('#search', 'zzz');
    await expect(page.locator('#list')).toHaveText('No questions match.');
  });
});

test.describe('interview', () => {
  const run = async (page, id, n) => { for (let i = 0; i < n; i++) { await page.click('#tshow'); await page.click(id) } };

  test('passes at 12 right and counts once', async ({ page, app }) => {
    await app.open('test');
    await page.click('#go');
    await run(page, '#tw', 8);
    await run(page, '#tr', 12);
    await expect(page.locator('#mt .result')).toHaveText('Passed');
    await page.click('nav a[data-t=progress]');
    await page.click('nav a[data-t=test]');
    const s = await app.saved();
    expect(s.tests).toHaveLength(1);
    expect(s.tests[0]).toMatchObject({ r: 12, w: 8, pass: true });
    expect(Object.keys(s.cards)).toHaveLength(20);
  });

  test('stops at 9 wrong', async ({ page, app }) => {
    await app.open('test');
    await page.click('#go');
    await run(page, '#tw', 9);
    await expect(page.locator('#mt .result')).toHaveText('Not yet');
    await page.click('#tostudy');
    await expect(page.locator('#fc')).toContainText('of 128');
  });

  test('starting an interview stops drive mode', async ({ page, app }) => {
    await app.open('drive');
    await page.uncheck('#dListen');
    await app.fake(() => { fake.hold = '.mp3' });
    await page.click('#dPlay');
    await page.click('nav a[data-t=test]');
    await page.click('#go');
    expect(await page.evaluate(() => document.getElementById('dAudio').paused)).toBe(true);
  });
});

test.describe('read and write', () => {
  const sentence = async page => { await page.click('#wplay'); return page.evaluate(() => fake.spoken.at(-1)) };

  test('writing: a correct sentence passes without capitals or periods', async ({ page, app }) => {
    await app.open('reading');
    await page.click('#modeW');
    await page.fill('#wtype', (await sentence(page)).toLowerCase().replace(/[.,]/g, ''));
    await page.click('#wcheck');
    await expect(page.locator('#rw')).toContainText('Correct!');
    await page.click('#wnext');
    await expect(page.locator('#wtype')).toHaveValue('');
  });

  test('writing: leaving out one word marks only that word', async ({ page, app }) => {
    await app.open('reading');
    await page.click('#modeW');
    const words = (await sentence(page)).split(' ');
    await page.fill('#wtype', words.slice(1).join(' '));
    await page.click('#wcheck');
    await expect(page.locator('.diff .miss')).toHaveCount(1);
    await expect(page.locator('.diff .ok')).toHaveCount(words.length - 1);
  });
});

test.describe('timeline', () => {
  test('people and events link to each other', async ({ page, app }) => {
    await app.open('timeline');
    await page.locator('[data-person=lincoln]').first().click();
    await expect(page.locator('#tl-p-lincoln')).toBeInViewport();
    await page.locator('#tl-p-lincoln [data-event=address]').click();
    await expect(page.locator('#tl-address')).toBeInViewport();
    await page.selectOption('#tlJump', { label: 'The Civil War' });
    await expect(page.locator('.tl-era', { hasText: /^The Civil War$/ })).toBeInViewport();
  });

  test('every picture loads', async ({ page, app }) => {
    await app.open('timeline');
    for (const view of ['events', 'people']) {
      await page.click(`[data-view=${view}]`);
      const broken = await page.evaluate(() => Promise.all([...document.querySelectorAll('#v-timeline img')].map(async i => { i.loading = 'eager'; try { await i.decode() } catch (e) { return i.src } })).then(a => a.filter(Boolean)));
      expect(broken).toEqual([]);
    }
  });
});

test.describe('progress', () => {
  test('a progress code moves everything to another device', async ({ page, app }) => {
    const cards = { 1: { b: 4, due: at('2027-01-10'), r: 4, w: 1, last: 1 }, 2: { b: 0, due: 0, r: 0, w: 1, last: 0 } };
    const tests = [{ d: at('2026-12-27'), r: 12, w: 3, pass: true }];
    await app.open('progress');
    await page.fill('#xCode', 'CIV1:' + Buffer.from(JSON.stringify({ v: 1, cards, tests, updated: 1 })).toString('base64'));
    await page.click('#xLoad');
    await expect(page.locator('#xMsg')).toHaveText('Progress loaded.');
    await expect(page.locator('#knownBig')).toHaveText('1 of 128');
    expect(await app.saved()).toMatchObject({ cards, tests });
  });

  test('a bad code changes nothing', async ({ page, app }) => {
    await app.open('progress', { cards: { 1: { b: 1, due: 0, r: 1, w: 0, last: 1 } } });
    const before = await app.saved();
    for (const bad of ['hello', 'CIV1:' + Buffer.from('{"v":1,"cards":{"2":{"b":5,"r":9,"w":9}}}').toString('base64')]) {
      await page.fill('#xCode', bad);
      await page.click('#xLoad');
      await expect(page.locator('#xMsg')).toContainText('did not work');
    }
    expect(await app.saved()).toEqual(before);
  });

  test('reset asks first, then erases', async ({ page, app }) => {
    await app.open('progress', { cards: { 1: { b: 5, due: 0, r: 5, w: 0, last: 1 } } });
    await page.click('#reset');
    await page.click('#resetNo');
    await expect(page.locator('#knownBig')).toHaveText('1 of 128');
    await page.click('#reset');
    await page.click('#resetYes');
    await expect(page.locator('#knownBig')).toHaveText('0 of 128');
    expect((await app.saved()).cards).toEqual({});
  });
});
