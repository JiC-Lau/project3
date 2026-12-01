// Netlify Function for MusicBrainz API requests
// No API key or paid subscription is required.

const MUSICBRAINZ_BASE_URL = "https://musicbrainz.org/ws/2";
const USER_AGENT =
  "MusicExplorer/3.0 (student project; https://github.com/JiC-Lau/project3)";
const MINIMUM_INTERVAL = Number(
  process.env.MUSICBRAINZ_RATE_INTERVAL_MS ?? 1100
);

let lastMusicBrainzRequest = 0;

function wait(milliseconds) {
  return new Promise(function(resolve) {
    setTimeout(resolve, milliseconds);
  });
}

async function respectRateLimit() {
  const elapsed = Date.now() - lastMusicBrainzRequest;
  const remaining = MINIMUM_INTERVAL - elapsed;

  if (remaining > 0) {
    await wait(remaining);
  }

  lastMusicBrainzRequest = Date.now();
}

async function requestMusicBrainz(path, parameters, allowRetry = true) {
  await respectRateLimit();

  const url = new URL(MUSICBRAINZ_BASE_URL + path);
  url.searchParams.set("fmt", "json");

  Object.entries(parameters || {}).forEach(function([key, value]) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url, {
    headers: {
      "Accept": "application/json",
      "User-Agent": USER_AGENT
    }
  });

  // MusicBrainz can ask clients to slow down. Retry once after a short wait.
  if ((response.status === 429 || response.status === 503) && allowRetry) {
    await wait(Math.max(MINIMUM_INTERVAL, 1100));
    return requestMusicBrainz(path, parameters, false);
  }

  if (!response.ok) {
    const error = new Error("MusicBrainz request failed with status " + response.status);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

function send(statusCode, body) {
  return {
    statusCode: statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300"
    },
    body: JSON.stringify(body)
  };
}

function isValidMbid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value || ""
  );
}

function chooseArtist(artists, requestedName) {
  const exactMatch = artists.find(function(artist) {
    return artist.name.toLowerCase() === requestedName.toLowerCase();
  });

  return exactMatch || artists[0];
}

function getArtistCredit(artistCredit) {
  if (!Array.isArray(artistCredit)) {
    return "";
  }

  return artistCredit.map(function(credit) {
    return (credit.name || credit.artist?.name || "") + (credit.joinphrase || "");
  }).join("");
}

function normaliseArtist(artist) {
  return {
    id: artist.id,
    name: artist.name,
    type: artist.type || "",
    country: artist.country || "",
    area: artist.area?.name || artist["begin-area"]?.name || "",
    begin: artist["life-span"]?.begin || "",
    disambiguation: artist.disambiguation || "",
    genres: (artist.genres || []).map(function(genre) {
      return genre.name;
    }),
    url: "https://musicbrainz.org/artist/" + artist.id
  };
}

function normaliseAlbums(releaseGroups) {
  return (releaseGroups || [])
    .filter(function(releaseGroup) {
      return releaseGroup["primary-type"] === "Album";
    })
    .sort(function(first, second) {
      const firstDate = first["first-release-date"] || "9999";
      const secondDate = second["first-release-date"] || "9999";
      return firstDate.localeCompare(secondDate) ||
        first.title.localeCompare(second.title);
    })
    .slice(0, 6)
    .map(function(releaseGroup) {
      return {
        id: releaseGroup.id,
        title: releaseGroup.title,
        firstReleaseDate: releaseGroup["first-release-date"] || "",
        secondaryTypes: releaseGroup["secondary-types"] || [],
        url: "https://musicbrainz.org/release-group/" + releaseGroup.id
      };
    });
}

async function searchArtistAndAlbums(artistName) {
  const searchResults = await requestMusicBrainz("/artist", {
    query: artistName,
    dismax: "true",
    limit: "10"
  });

  const artists = searchResults.artists || [];

  if (artists.length === 0) {
    const error = new Error("No matching artist was found.");
    error.status = 404;
    throw error;
  }

  const match = chooseArtist(artists, artistName);

  // The lookup supplies genres and album release groups for the selected artist.
  const artistDetails = await requestMusicBrainz("/artist/" + match.id, {
    inc: "release-groups+genres",
    type: "album"
  });

  return {
    artist: normaliseArtist(artistDetails),
    albums: normaliseAlbums(artistDetails["release-groups"])
  };
}

function chooseRelease(releases) {
  return releases.find(function(release) {
    return release.status === "Official";
  }) || releases[0];
}

function normaliseTracks(media) {
  const tracks = [];

  (media || []).forEach(function(medium) {
    (medium.tracks || []).forEach(function(track) {
      tracks.push({
        number: track.number || String(tracks.length + 1),
        title: track.title || track.recording?.title || "Untitled track",
        length: track.length || track.recording?.length || null
      });
    });
  });

  return tracks;
}

async function getAlbumDetails(releaseGroupId) {
  // First find a release that belongs to the selected album release group.
  const releaseResults = await requestMusicBrainz("/release", {
    "release-group": releaseGroupId,
    inc: "artist-credits",
    limit: "10"
  });

  const releases = releaseResults.releases || [];

  if (releases.length === 0) {
    const error = new Error("No release was found for this album.");
    error.status = 404;
    throw error;
  }

  const selectedRelease = chooseRelease(releases);

  // A release lookup with recordings returns the track listing.
  const release = await requestMusicBrainz("/release/" + selectedRelease.id, {
    inc: "recordings+artist-credits+release-groups"
  });

  const group = release["release-group"];

  return {
    id: release.id,
    releaseGroupId: group?.id || releaseGroupId,
    title: group?.title || release.title,
    artist: getArtistCredit(release["artist-credit"]),
    date: release.date || group?.["first-release-date"] || "",
    tracks: normaliseTracks(release.media),
    url: "https://musicbrainz.org/release-group/" +
      (group?.id || releaseGroupId)
  };
}

exports.handler = async function(event) {
  if (event.httpMethod !== "GET") {
    return send(405, {
      error: "Method not allowed",
      message: "Please use a GET request."
    });
  }

  const params = event.queryStringParameters || {};
  const action = params.action;

  try {
    if (action === "search") {
      const artist = (params.artist || "").trim();

      if (artist.length < 1 || artist.length > 100) {
        return send(400, {
          error: "Invalid artist name",
          message: "Enter an artist name between 1 and 100 characters."
        });
      }

      return send(200, await searchArtistAndAlbums(artist));
    }

    if (action === "album") {
      const releaseGroupId = params.releaseGroupId || "";

      if (!isValidMbid(releaseGroupId)) {
        return send(400, {
          error: "Invalid album identifier",
          message: "The selected MusicBrainz album identifier is invalid."
        });
      }

      return send(200, await getAlbumDetails(releaseGroupId));
    }

    return send(400, {
      error: "Invalid action",
      message: "Use the search or album action."
    });
  } catch (error) {
    console.error("MusicBrainz API error:", error);

    const statusCode = error.status === 404 ? 404 : 502;

    return send(statusCode, {
      error: "Unable to retrieve music information",
      message: error.status === 404
        ? error.message
        : "MusicBrainz is temporarily unavailable. Please try again."
    });
  }
};
