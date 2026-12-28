const { test, expect } = require('@playwright/test');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const has = f => fs.existsSync(path.join(root, f));

test.beforeEach(({}, info) => test.skip(info.project.name !== 'desktop', 'file checks only need to run once'));

const page = read('index.html'), line = page.match(/^const Q=(.*);$/m)[1], Q = JSON.parse(line);

test('index.html is the template plus the question list', () => {
  expect(page.replace(line, '__DATA__')).toBe(read('tools/template.html'));
  expect(Q).toEqual(JSON.parse(read('tools/q.json')));
});

test('all 128 questions are there, 20 of them starred', () => {
  expect(Q.map(q => q.n)).toEqual(Array.from({ length: 128 }, (_, i) => i + 1));
  expect(Q.filter(q => q.star)).toHaveLength(20);
  for (const q of Q) expect(q.a.length, `question ${q.n}`).toBeGreaterThan(0);
});

test('every timeline picture and question number exists', () => {
  const window = {};
  new Function('window', read('timeline.js'))(window);
  const { IMG, PEOPLE, ERAS } = window.TIMELINE, events = ERAS.flatMap(e => e[1]);
  for (const id of Object.keys(IMG)) expect(has(`timeline/${id}.jpg`), id).toBe(true);
  for (const x of [...events, ...Object.values(PEOPLE)]) {
    for (const n of x.q) expect(Q[n - 1], `${x.t || x.n}: question ${n}`).toBeTruthy();
    expect(x.s.length).toBeGreaterThan(0);
  }
  for (const e of events) for (const p of e.p || []) expect(PEOPLE[p], p).toBeTruthy();
  expect(new Set(events.map(e => e.id)).size).toBe(events.length);
});
