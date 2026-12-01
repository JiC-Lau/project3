# Music Explorer – Simple Project 3 Update

This version keeps the Project 2a design, Last.fm connection, artist search, album cards, and album details.

## External libraries used

1. **Axios**
   - Loaded from a CDN in `index.html`.
   - Replaces the browser `fetch()` call in `fetchMusicData()`.
   - Sends requests to the existing Netlify Function.

2. **jQuery**
   - Loaded from a CDN in `index.html`.
   - Fades in each album card after a search.
   - Handles the featured-artist dropdown `change` event.

## What was intentionally not added

- Charts
- Favourites
- Recent searches
- Dark/light theme
- SweetAlert dialogs
- Major layout or design changes

## Files changed for Project 3

- `index.html`: added the Axios and jQuery CDN scripts.
- `script.js`: replaced front-end `fetch()` with `axios.get()`, added album-card fade-ins, and changed one event listener to jQuery.

The existing `style.css` and `netlify/functions/music.js` are kept unchanged.

## Netlify setup

Keep the Last.fm API key in the Netlify environment variable named `LASTFM_API_KEY`. Do not put the key in the source code.

The function must use this exact path:

```text
netlify/functions/music.js
```

After pushing the files to GitHub, trigger a new Netlify deployment and test an artist search and an album click.

## Simple explanation for a presentation

> Project 2a used the Fetch API. For Project 3, I loaded Axios and jQuery as external JavaScript libraries. Axios now makes the request to my existing Netlify Function. jQuery adds a small fade-in effect to the album cards and handles the artist dropdown change event. I kept the rest of the application and design the same so I could understand each change.
