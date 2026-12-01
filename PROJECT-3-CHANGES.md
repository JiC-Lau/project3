# Project 3 changes: Last.fm to MusicBrainz

## What stayed the same

- The original page sections, layout and responsive CSS
- Featured-artist dropdown and typed artist search
- Artist overview, six album cards, album details and track listing
- Netlify Function path: `netlify/functions/music.js`

## What changed

1. `index.html` now loads Axios and jQuery before `script.js`.
2. Last.fm link text was changed to MusicBrainz.
3. `script.js` uses `axios.get()` instead of `fetch()`.
4. jQuery handles the featured-artist dropdown and result fade-in animations.
5. The Netlify Function calls MusicBrainz instead of Last.fm.
6. Album artwork comes from the Cover Art Archive.
7. The Last.fm API key and `LASTFM_API_KEY` environment variable are no longer required.

## Simple video explanation

> I kept my original Music Explorer design and features. For Project 3, I used Axios to send AJAX requests to a Netlify Function. The function now gets free music metadata from MusicBrainz, so the project does not need a paid Last.fm Pro subscription or an API key. I also used jQuery for the featured-artist change event and for simple fade-in animations. Users can still search for an artist, browse albums and select an album to see its tracks. Album covers come from the Cover Art Archive.
