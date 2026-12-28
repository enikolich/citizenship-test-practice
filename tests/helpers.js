const { test: base, expect } = require('@playwright/test');

const KEY = 'civics2025.v1';
const DAY = 864e5;

// Replaces the browser's audio, voice and speech recognition with stand-ins, so drive mode runs in
// milliseconds and a test decides what "she" says. window.fake records what was played and spoken.
function fakes() {
  const fake = window.fake = { played: [], spoken: [], say: [], hold: null, broken: false, listens: 0 };
  const P = HTMLMediaElement.prototype, state = new WeakMap(), st = el => state.get(el) || (state.set(el, { paused: true, t: 0 }), state.get(el));
  Object.defineProperty(P, 'paused', { get() { return st(this).paused } });
  Object.defineProperty(P, 'src', { get() { return st(this).src || '' }, set(v) { st(this).src = v; clearTimeout(st(this).timer) } });
  P.play = function () {
    const s = st(this), src = s.src;
    s.paused = false; this.dispatchEvent(new Event('play'));
    clearTimeout(s.timer);
    fake.played.push(src);
    s.timer = setTimeout(() => {
      if (s.paused || s.src !== src) return;
      if (fake.broken) return this.dispatchEvent(new Event('error'));
      if (fake.hold && src.includes(fake.hold)) return;
      s.paused = true; this.dispatchEvent(new Event('pause')); this.dispatchEvent(new Event('ended'));
    }, 15);
    return Promise.resolve();
  };
  P.pause = function () { const s = st(this); if (s.paused) return; s.paused = true; this.dispatchEvent(new Event('pause')) };
  const synth = { cancel() {}, speak(u) { fake.spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 15) } };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = function (text) { this.text = text };
  // fake.say: one entry per question. A string is heard, null is silence, {error} is a failure.
  window.SpeechRecognition = window.webkitSpeechRecognition = function () {
    this.start = () => {
      fake.listens++;
      const next = fake.say.length ? fake.say.shift() : null;
      setTimeout(() => {
        if (next && next.error) this.onerror({ error: next.error });
        else if (next) this.onresult({ results: [[{ transcript: next }]] });
        setTimeout(() => this.onend && this.onend(), 10);
      }, 10);
    };
    this.stop = () => {};
  };
}

const test = base.extend({
  // opens the app and fails the test on any script error
  app: async ({ page }, use) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    await page.addInitScript(fakes);
    await use({
      async open(tab = 'study', { cards, tests = [], date = '2026-12-28T10:00:00', raw } = {}) {
        await page.clock.install({ time: new Date(date) });
        const saved = raw || (cards && JSON.stringify({ v: 1, cards, tests, updated: 1 }));
        if (saved) await page.addInitScript(([k, v]) => { if (!sessionStorage.seeded) { localStorage.setItem(k, v); sessionStorage.seeded = 1 } }, [KEY, saved]);
        await page.goto('/#' + tab);
      },
      saved: () => page.evaluate(k => JSON.parse(localStorage.getItem(k) || '{"cards":{},"tests":[]}'), KEY),
      fake: f => page.evaluate(f)
    });
    expect(errors).toEqual([]);
  }
});
const at = d => new Date(d).getTime();
const allCards = (over = {}, c = { b: 2, due: at('2027-01-10'), r: 2, w: 0, last: 1 }) =>
  ({ ...Object.fromEntries(Array.from({ length: 128 }, (_, i) => [i + 1, c])), ...over });
module.exports = { test, expect, KEY, DAY, at, allCards };
