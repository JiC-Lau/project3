// ========================================
// Music Explorer - Project 3
// Axios, jQuery and the MusicBrainz API
// ========================================

// 1. GET HTML ELEMENTS
const artistForm = document.getElementById("artistForm");
const artistSelect = document.getElementById("artistSelect");
const artistSearch = document.getElementById("artistSearch");
const searchButton = document.getElementById("searchButton");
const searchMessage = document.getElementById("searchMessage");

const artistInfo = document.getElementById("artistInfo");
const artistName = document.getElementById("artistName");
const artistImage = document.getElementById("artistImage");
const artistImagePlaceholder = document.getElementById("artistImagePlaceholder");
const artistTags = document.getElementById("artistTags");
const artistDescription = document.getElementById("artistDescription");
const artistLink = document.getElementById("artistLink");

const albumGrid = document.getElementById("albumGrid");
const albumMessage = document.getElementById("albumMessage");
const selectedAlbumTitle = document.getElementById("selectedAlbumTitle");
const selectedAlbumArtist = document.getElementById("selectedAlbumArtist");
const selectedAlbumInfo = document.getElementById("selectedAlbumInfo");
const selectedAlbumImage = document.getElementById("selectedAlbumImage");
const albumImagePlaceholder = document.getElementById("albumImagePlaceholder");
const trackList = document.getElementById("trackList");
const trackMessage = document.getElementById("trackMessage");
const albumLink = document.getElementById("albumLink");

let searchId = 0;
let albumRequestId = 0;

// ========================================
// 2. REQUEST DATA WITH AXIOS
// ========================================

async function fetchMusicData(action, parameters) {
  const response = await axios.get("/.netlify/functions/music", {
    params: {
      action: action,
      ...parameters
    },
    timeout: 15000
  });

  return response.data;
}

// ========================================
// 3. HELPER FUNCTIONS
// ========================================

function showImage(imageElement, placeholder, imageUrl) {
  imageElement.hidden = true;
  placeholder.hidden = false;
  imageElement.removeAttribute("src");

  if (!imageUrl) {
    return;
  }

  imageElement.onload = function() {
    imageElement.hidden = false;
    placeholder.hidden = true;
  };

  imageElement.onerror = function() {
    imageElement.hidden = true;
    placeholder.hidden = false;
  };

  imageElement.src = imageUrl;
}

function showLink(linkElement, url) {
  linkElement.hidden = true;
  linkElement.removeAttribute("href");

  if (!url) {
    return;
  }

  try {
    const link = new URL(url);

    if (link.protocol === "https:" || link.protocol === "http:") {
      linkElement.href = link.href;
      linkElement.hidden = false;
    }
  } catch (error) {
    console.log("Invalid link:", url);
  }
}

function getCoverArtUrl(releaseGroupId) {
  if (!releaseGroupId) {
    return "";
  }

  return "https://coverartarchive.org/release-group/" +
    encodeURIComponent(releaseGroupId) + "/front-250";
}

function formatDuration(milliseconds) {
  const duration = Number(milliseconds);

  if (!Number.isFinite(duration) || duration <= 0) {
    return "—";
  }

  const totalSeconds = Math.floor(duration / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return minutes + ":" + String(seconds).padStart(2, "0");
}

function getErrorMessage(error, fallbackMessage) {
  return error.response?.data?.message ||
    error.response?.data?.error ||
    fallbackMessage;
}

function resetAlbumDetails() {
  selectedAlbumTitle.textContent = "Select an album";
  selectedAlbumArtist.textContent = "";
  selectedAlbumInfo.textContent = "";
  trackList.textContent = "";
  trackMessage.textContent = "Select an album to view its tracks.";
  showImage(selectedAlbumImage, albumImagePlaceholder, "");
  showLink(albumLink, "");
}

// ========================================
// 4. DISPLAY ARTIST INFORMATION
// ========================================

function displayArtist(artist) {
  artistName.textContent = artist.name;

  // MusicBrainz provides music metadata but does not provide artist photos.
  artistImagePlaceholder.innerHTML = "Artist image<br>not provided";
  showImage(artistImage, artistImagePlaceholder, "");

  artistTags.textContent = (artist.genres || []).slice(0, 3).join(" · ");

  const facts = [];

  if (artist.type) {
    facts.push("Type: " + artist.type);
  }

  if (artist.area) {
    facts.push("Area: " + artist.area);
  } else if (artist.country) {
    facts.push("Country: " + artist.country);
  }

  if (artist.begin) {
    facts.push("Active from: " + artist.begin);
  }

  if (artist.disambiguation) {
    facts.push(artist.disambiguation);
  }

  artistDescription.textContent = facts.length > 0
    ? facts.join(" · ")
    : "MusicBrainz has limited background information for this artist.";

  showLink(artistLink, artist.url);

  // jQuery animation: fade the artist information into view.
  $(artistInfo).stop(true, true).hide().fadeIn(350);
}

// ========================================
// 5. DISPLAY ALBUM CARDS
// ========================================

function addArtworkToCard(card, album) {
  const image = document.createElement("img");
  image.src = getCoverArtUrl(album.id);
  image.alt = "Artwork for " + album.title;

  image.onerror = function() {
    image.remove();

    const placeholder = document.createElement("div");
    placeholder.classList.add("album-art-placeholder");
    placeholder.textContent = "Album artwork";
    card.insertBefore(placeholder, card.firstChild);
  };

  card.appendChild(image);
}

function displayAlbums(albums, artist, currentSearchId) {
  if (currentSearchId !== searchId) {
    return;
  }

  albumGrid.textContent = "";

  if (!Array.isArray(albums) || albums.length === 0) {
    albumMessage.textContent = "No albums found.";
    return;
  }

  albumMessage.textContent = "Showing " + albums.length + " albums.";

  albums.forEach(function(album, index) {
    const card = document.createElement("button");
    card.type = "button";
    card.classList.add("album-card");

    addArtworkToCard(card, album);

    const title = document.createElement("h3");
    title.textContent = album.title;

    const description = document.createElement("p");
    description.textContent = artist.name;

    const releaseDate = document.createElement("span");
    releaseDate.textContent = album.firstReleaseDate
      ? "First released " + album.firstReleaseDate
      : "View album";

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(releaseDate);

    card.addEventListener("click", function() {
      document.querySelectorAll(".album-card").forEach(function(item) {
        item.classList.remove("selected");
      });

      card.classList.add("selected");
      displayAlbumDetails(album, artist.name);
    });

    albumGrid.appendChild(card);

    // jQuery animation: album cards appear one after another.
    $(card).hide().delay(index * 100).fadeIn(300);
  });
}

// ========================================
// 6. DISPLAY ALBUM DETAILS AND TRACKS
// ========================================

async function displayAlbumDetails(albumSummary, artist) {
  const currentRequestId = ++albumRequestId;

  selectedAlbumTitle.textContent = "Loading album...";
  selectedAlbumArtist.textContent = artist;
  selectedAlbumInfo.textContent = "";
  trackList.textContent = "";
  trackMessage.textContent = "Loading tracks...";
  showImage(
    selectedAlbumImage,
    albumImagePlaceholder,
    getCoverArtUrl(albumSummary.id)
  );
  showLink(albumLink, "");

  try {
    const album = await fetchMusicData("album", {
      releaseGroupId: albumSummary.id
    });

    if (currentRequestId !== albumRequestId) {
      return;
    }

    selectedAlbumTitle.textContent = album.title;
    selectedAlbumArtist.textContent = album.artist || artist;
    showImage(
      selectedAlbumImage,
      albumImagePlaceholder,
      getCoverArtUrl(album.releaseGroupId)
    );

    selectedAlbumInfo.textContent =
      (album.date ? "Released " + album.date + " · " : "") +
      album.tracks.length + " tracks";

    trackList.textContent = "";

    album.tracks.forEach(function(track, index) {
      const row = document.createElement("tr");
      const numberCell = document.createElement("td");
      const titleCell = document.createElement("td");
      const timeCell = document.createElement("td");

      numberCell.textContent = track.number || index + 1;
      titleCell.textContent = track.title;
      timeCell.textContent = formatDuration(track.length);

      row.appendChild(numberCell);
      row.appendChild(titleCell);
      row.appendChild(timeCell);
      trackList.appendChild(row);
    });

    trackMessage.textContent = album.tracks.length > 0
      ? ""
      : "No tracks available for this release.";

    showLink(albumLink, album.url);
    $("#albumDetails").stop(true, true).hide().fadeIn(300);
  } catch (error) {
    if (currentRequestId !== albumRequestId) {
      return;
    }

    selectedAlbumTitle.textContent = albumSummary.title;
    selectedAlbumArtist.textContent = artist;
    selectedAlbumInfo.textContent = "";
    trackList.textContent = "";
    trackMessage.textContent = getErrorMessage(
      error,
      "Unable to load album details."
    );
    console.error(error);
  }
}

// ========================================
// 7. SEARCH FOR AN ARTIST
// ========================================

async function searchArtist(artist) {
  const currentSearchId = ++searchId;
  albumRequestId++;

  searchMessage.textContent = "Loading artist information...";
  searchButton.disabled = true;
  albumGrid.textContent = "";
  albumMessage.textContent = "";
  artistName.textContent = "Loading...";
  artistTags.textContent = "";
  artistDescription.textContent = "";
  artistImagePlaceholder.innerHTML = "Artist image<br>when available";
  showImage(artistImage, artistImagePlaceholder, "");
  showLink(artistLink, "");
  resetAlbumDetails();

  try {
    const data = await fetchMusicData("search", { artist: artist });

    if (currentSearchId !== searchId) {
      return;
    }

    displayArtist(data.artist);
    displayAlbums(data.albums, data.artist, currentSearchId);
    searchMessage.textContent = "Artist found.";
  } catch (error) {
    if (currentSearchId !== searchId) {
      return;
    }

    searchMessage.textContent = getErrorMessage(
      error,
      "Unable to find the artist."
    );
    artistName.textContent = "Artist not found";
    artistDescription.textContent = "Please check the artist name and try again.";
    albumMessage.textContent = "No albums to display.";
    console.error(error);
  } finally {
    if (currentSearchId === searchId) {
      searchButton.disabled = false;
    }
  }
}

// ========================================
// 8. EVENT LISTENERS
// ========================================

artistForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const typedArtist = artistSearch.value.trim();
  const selectedArtist = artistSelect.value;
  const artist = typedArtist || selectedArtist;

  if (artist === "") {
    searchMessage.textContent =
      "Please select an artist or enter an artist name.";
    return;
  }

  searchArtist(artist);
});

// jQuery event listener for the featured-artist dropdown.
$(artistSelect).on("change", function() {
  if (artistSelect.value !== "") {
    artistSearch.value = "";
    searchArtist(artistSelect.value);
  }
});
