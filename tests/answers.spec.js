// What the app does with a spoken answer in drive mode: right answers must count, wrong ones must not.
const { test, expect } = require('./helpers');
const fs = require('fs'), path = require('path');

const RIGHT = [
  [2, "the Constitution"],
  [7, "27", "twenty seven"],
  [10, "liberty and equality"],
  [12, "capitalism", "capitalist"],
  [13, "nobody is above the law", "no one is above the law"],
  [15, "checks and balances"],
  [16, "legislative executive and judicial", "congress the president and the courts"],
  [17, "executive"],
  [19, "the senate and the house", "Senate and House of Representatives"],
  [21, "100", "a hundred", "100 senators"],
  [22, "six", "6", "six years", "6 years"],
  [24, "435", "four hundred and thirty five", "four thirty five"],
  [25, "two", "2 years"],
  [27, "two", "to"],
  [29, "Suzan DelBene", "Susan Del Bene"],
  [30, "Mike Johnson"],
  [31, "the people of the state"],
  [32, "citizens of the state"],
  [34, "citizens in their district"],
  [36, "four", "4 years", "for years"],
  [37, "22nd amendment", "twenty second amendment", "so he does not become too powerful"],
  [38, "Donald Trump"],
  [39, "J.D. Vance", "JD Vance", "J D Vance", "Vance"],
  [40, "vice president"],
  [43, "the president"],
  [47, "advise the president"],
  [48, "Secretary of State and Attorney General", "Secretary of Defense and Vice President", "vice president and secretary of state"],
  [53, "nine"],
  [54, "five"],
  [55, "for life"],
  [57, "John Roberts"],
  [61, "Bob Ferguson"],
  [62, "Olympia"],
  [63, "women can vote", "you have to be 18"],
  [64, "citizens"],
  [65, "freedom of speech freedom of religion and freedom of assembly", "speech religion and assembly"],
  [66, "the flag", "United States"],
  [67, "obey the law and defend the constitution", "be loyal to the United States and serve in the military"],
  [68, "naturalization", "be born here"],
  [69, "vote and run for office"],
  [71, "it is the law"],
  [74, "native americans", "American Indians", "Indians"],
  [75, "Africans", "African people"],
  [78, "Thomas Jefferson"],
  [79, "July 4th 1776", "July 4 1776", "fourth of July 1776", "July fourth seventeen seventy six"],
  [81, "New York New Jersey Virginia Georgia and Delaware"],
  [82, "constitution"],
  [83, "Hamilton"],
  [86, "first president"],
  [87, "third president"],
  [88, "fourth president"],
  [90, "Louisiana"],
  [91, "the civil war"],
  [92, "civil war"],
  [94, "freed the slaves"],
  [97, "14th amendment", "fourteenth amendment", "the fourteenth"],
  [98, "1870", "eighteen seventy"],
  [99, "Susan B Anthony"],
  [100, "World War 2", "World War II", "World War Two", "world war one", "Vietnam", "World War 1"],
  [102, "1920", "nineteen twenty"],
  [103, "longest recession"],
  [104, "1929", "nineteen twenty nine"],
  [105, "FDR", "Franklin Roosevelt"],
  [106, "Pearl Harbor"],
  [107, "34th president", "President during the Korean War"],
  [112, "to end racial discrimination", "fought to end segregation"],
  [117, "Cherokee"],
  [118, "light bulb", "the lightbulb", "cars", "automobiles"],
  [119, "Washington DC", "Washington D.C."],
  [120, "New York", "New York Harbor", "New Jersey"],
  [121, "for the 13 original colonies"],
  [122, "one for each state", "there are fifty states", "50 states"],
  [123, "star spangled banner"],
  [124, "out of many one"],
  [125, "the country's birthday"],
  [126, "Christmas Thanksgiving and Labor Day", "4th of July Christmas and New Years"],
  [127, "honor soldiers who died"],
  [128, "honor people who served in the military"]
];
const WRONG = [
  [2, "the president"],
  [3, "i don't know"],
  [7, "10", "seven"],
  [9, "constitution"],
  [10, "liberty"],
  [11, "constitution"],
  [16, "the president", "legislative and executive", "executive", "congress and the president"],
  [17, "legislative branch", "judicial branch"],
  [18, "executive branch", "the president", "judicial branch"],
  [19, "the senate"],
  [21, "50", "435"],
  [22, "two years", "4 years", "2"],
  [23, "Bob Ferguson"],
  [24, "100"],
  [25, "six years", "four years"],
  [27, "three", "one hundred"],
  [30, "Donald Trump"],
  [36, "two years", "8 years"],
  [37, "21st amendment", "first amendment"],
  [40, "the president", "speaker of the house"],
  [42, "vice president"],
  [43, "vice president", "congress"],
  [44, "congress"],
  [45, "vice president"],
  [48, "Secretary of State", "secretary"],
  [52, "congress"],
  [53, "seven"],
  [54, "nine"],
  [60, "I do not know"],
  [61, "governor"],
  [64, "people"],
  [65, "freedom of speech", "freedom"],
  [66, "the president"],
  [67, "obey the law", "the united states"],
  [69, "vote"],
  [74, "Europeans", "Americans", "british people"],
  [75, "Americans"],
  [76, "civil war", "world war 2"],
  [79, "July 4 1787", "July 5 1776", "1776", "July 4"],
  [81, "New York and New Jersey", "New York"],
  [82, "declaration of independence"],
  [83, "Thomas Jefferson"],
  [87, "first president"],
  [88, "first president", "third president"],
  [90, "Alaska"],
  [91, "world war 1", "revolutionary war"],
  [92, "world war 2"],
  [96, "revolutionary war"],
  [97, "13th amendment", "15th amendment"],
  [98, "1920", "14th amendment"],
  [100, "civil war", "war of 1812"],
  [102, "15th amendment", "1870", "after world war 2"],
  [104, "1930"],
  [105, "Theodore Roosevelt", "Lincoln"],
  [106, "world war 1"],
  [107, "first president"],
  [119, "New York", "Washington state"],
  [121, "50 states"],
  [122, "13 colonies"],
  [126, "Christmas and Thanksgiving"],
  [127, "honor people who served in the military"],
  [128, "honor soldiers who died"]
];

const grade = (page, list) => page.evaluate(list => {
  const { Q, answers, needed, matches } = window.civics;
  return list.flatMap(([n, ...said]) => said.map(s => ({ n, s, ok: matches(s, answers(Q[n - 1]).a, needed(Q[n - 1]), n) })));
}, list);

test('right answers are accepted', async ({ page, app }) => {
  await app.open();
  expect((await grade(page, RIGHT)).filter(x => !x.ok)).toEqual([]);
});

test('wrong answers are rejected', async ({ page, app }) => {
  await app.open();
  expect((await grade(page, WRONG)).filter(x => x.ok)).toEqual([]);
});

test('every official answer is accepted when read word for word', async ({ page, app }) => {
  await app.open();
  const missed = await page.evaluate(() => {
    const { Q, answers, matchedIdx } = window.civics, bad = [];
    for (const q of Q) answers(q).a.forEach((a, i, all) => {
      const s = a.replace(/\[.*?\]/g, '').replace(/\((\d+)\)/g, '');
      for (const said of [s.replace(/[()]/g, ''), s.replace(/\(.*?\)/g, '')])
        if (!matchedIdx(said, all, q.n).includes(i)) bad.push([q.n, said]);
    });
    return bad;
  });
  expect(missed).toEqual([]);
});

test('repeating the question or saying "I don\'t know" is never right', async ({ page, app }) => {
  await app.open();
  const list = await page.evaluate(() => window.civics.Q.map(q => [q.n, q.q, "I don't know", 'skip', 'can you repeat the question']));
  expect((await grade(page, list)).filter(x => x.ok)).toEqual([]);
});

test('every answer has a recording', async ({ page, app }) => {
  await app.open();
  const counts = await page.evaluate(() => window.civics.Q.map(q => [String(q.n).padStart(3, '0'), window.civics.answers(q).a.length]));
  const missing = counts.flatMap(([n, c]) => [`q${n}.mp3`, `q${n}-q.mp3`, `q${n}-a.mp3`, ...Array.from({ length: c }, (_, i) => `a/q${n}-${i}.mp3`)])
    .filter(f => !fs.existsSync(path.join(__dirname, '../audio', f)));
  expect(missing).toEqual([]);
});
