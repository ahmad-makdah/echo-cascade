# Echo Cascade

Echo Cascade is an accessible match-three puzzle adventure for blind, low-vision and sighted players. Explore six worlds, solve 60 progressively unlocked levels and discover sound-based pieces, music, chain reactions and achievements.

## Play

Open the game in a web browser. Keyboard, touch and screen-reader controls are provided; no account or installation is required. The game supports Swedish, English and Arabic.

- **Computer:** Arrow keys move the cursor; Enter or Space selects or swaps. Escape clears a selection. Press Escape twice quickly to return to the main menu after confirming. H gives a hint, R reads the row, C reads the column, B reads the board, and 1–6 preview piece sounds.
- **Mobile:** Touch exploration is on by default on phones. Slide a finger over tiles to hear the piece name and its row and column, without swapping. With VoiceOver or TalkBack, double-tap one tile to select it and double-tap an adjacent tile to swap. Without a screen reader, tap each tile once. The swipe pad and direction buttons remain available. Turn off touch exploration in Settings to restore the previous swipe-to-swap gesture.
- **Audio:** Independent music, piece and effects volumes; optional speech and stereo positioning.
- **Progress:** Progress is saved on your device. Export and import a backup in Settings.

## Run locally

Open `index.html` or serve this directory with `python -m http.server 8765`. PWA installation and offline caching are available when served over HTTPS or localhost. Direct local files do not provide PWA installation.

## Testing

Run `node engine.test.js` and `node ui.test.js`. The engine test verifies a winning path for all 60 deterministic levels; the UI test covers navigation and progress in a simulated DOM. Real-world VoiceOver and TalkBack testing and further difficulty balancing are still planned.

## Credits and licenses

Music by Eric Matyas ([Soundimage.org](https://soundimage.org/)) under the [Soundimage International Public License](https://soundimage.org/sample-page/), and Kevin MacLeod ([incompetech.com](https://incompetech.com/)) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [individual tracks and sources](music-credits.txt) and the in-game credits.

Sound effects: Kenney Interface Sounds (CC0), Versilian Studios/VCSL (CC0), Mildly Useless (CC0), and Thu Nguyen, Match-3 & Casual Puzzle SFX Mini (licensed for game use; no standalone redistribution). The sounds are integrated into the game, not supplied as a reusable sound pack. Third-party assets retain their respective licenses.

This project does not collect accounts or send saved game progress to a server.
