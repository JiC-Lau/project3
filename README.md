# Project 2a & 3: Music Explorer

**Author:** Ji Choi

Music Explorer is a responsive web application for finding artists, browsing albums and viewing album track listings. Project 3 keeps the original Project 2a design while adding Axios and jQuery and changing the music data source from Last.fm to MusicBrainz.

## Project 3 changes

- Replaced the paid Last.fm API methods with the free MusicBrainz web service.
- Uses the Cover Art Archive for album artwork.
- Uses Axios for AJAX requests from the browser to a Netlify Function.
- Uses jQuery for the featured-artist change event and fade-in animations.
- Keeps the existing artist search, album cards, album details and track table.
- Keeps the original responsive HTML and CSS design.
- No API key or paid subscription is required.

## Technologies and libraries

- HTML5
- CSS3
- JavaScript
- [Axios](https://axios-http.com/)
- [jQuery](https://jquery.com/)
- [MusicBrainz API](https://musicbrainz.org/doc/MusicBrainz_API)
- [Cover Art Archive](https://musicbrainz.org/doc/Cover_Art_Archive/API)
- Netlify Functions

## How the application works

1. The user selects a featured artist or enters an artist name.
2. Axios sends a request to `/.netlify/functions/music`.
3. The Netlify Function searches MusicBrainz and returns artist and album data.
4. JavaScript builds the artist information and album cards.
5. jQuery fades the results into view.
6. When an album is selected, Axios requests a MusicBrainz release and its recordings, which are displayed as the track listing.

## Deployment on Netlify

1. Push all project files to GitHub.
2. Import the repository into Netlify, or update the existing Netlify site.
3. Keep `netlify/functions/music.js` in the exact folder shown here.
4. Deploy the site.

No `LASTFM_API_KEY` environment variable is needed. An old Last.fm variable can be removed from Netlify because this version does not read it.

## Local development

Opening `index.html` with VS Code Live Server displays the page, but Netlify Functions do not run through Live Server. To test the complete application locally, install the Netlify CLI and run:

```bash
netlify dev
```

Then open the local URL shown by Netlify CLI.

## Known limitations

- MusicBrainz provides music metadata but not artist photographs or full biographies, so the original artist-image area shows a placeholder and the overview uses available metadata.
- Cover art is community supplied. Some albums may not have artwork.
- MusicBrainz does not provide Last.fm popularity rankings. The application displays up to six album release groups in first-release-date order.
- The MusicBrainz service asks applications to make requests slowly. The Netlify Function spaces requests and retries once if the service asks it to slow down.

## Learning reflection

This project demonstrates how external JavaScript libraries can simplify a web application. Axios makes asynchronous requests easier to read, while jQuery provides short event and animation methods. The Netlify Function acts as a small server-side layer that identifies the application to MusicBrainz and keeps the browser code simple.

## License

This student project is licensed under the MIT License.
