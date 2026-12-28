# Citizenship test practice

A phone-friendly study app for the 2025 U.S. naturalization civics test (128 questions).

- **Flashcards** with spaced repetition
- **Mock interview** (up to 20 questions, pass at 12 right)
- **Reading and writing** practice sentences
- **Timeline**: the events and people from the test, in order, with the official questions and a source link for each (`timeline.js`, `timeline.css`)
- **Shuffle** (on by default) for flashcards and drive mode, still favoring missed and due questions
- **Drive mode**: reads each question aloud, listens for the spoken answer, grades it, then reads the correct answer. Works with CarPlay audio.

Questions and answers come from the official USCIS list "128 Civics Questions and Answers (2025 version)" (M-1778, 09/25). Location answers are for Redmond, WA (ZIP 98052) as of December 2026. Check https://www.uscis.gov/citizenship/testupdates before the interview.

Progress is saved in the browser. Use **Progress → Move progress to another device** to copy it between browsers.

`index.html` is built from `tools/template.html` by replacing `__DATA__` with `tools/q.json`. Audio was generated with Kokoro TTS (`tools/gen.py`, `tools/gen2.py`).

## Tests

`npm install`, then `npm test`. The tests open the real page in a browser with stand-in audio and speech recognition, and cover every tab, answer grading (`tests/answers.spec.js`), and drive mode. GitHub runs them on every pull request, also in WebKit, the engine behind Safari. They can't check the real iPhone microphone or CarPlay.

When the question 30 recordings (Speaker of the House) are redone, update `SPEAKER_RECORDED` in the page. Until it matches, the app speaks the current name itself instead of playing the old recordings.
