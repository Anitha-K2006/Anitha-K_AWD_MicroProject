interface Song {
  id: number;
  title: string;
  artist: string;
  artistImage: string;
  album: string;
}

interface Playlist {
  name: string;
  image: string;
  songs: Song[];
}

/* Songs */
let songs: Song[] = [
  {
    id: 1,
    title: "Why This Kolaveri",
    artist: "Anirudh",
    artistImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxHnvC3cR35zRoNtEz7KvBdKQh9J_T80ZLvw&s",
    album: "3"
  },
  {
    id: 2,
    title: "Vaathi Coming",
    artist: "Anirudh",
    artistImage: "https://i.ytimg.com/vi/vxzfsBDx590/maxresdefault.jpg",
    album: "Master"
  },
  {
    id: 3,
    title: "Munbe Vaa",
    artist: "A.R. Rahman",
    artistImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE0GEjnouQDMVg4hsd_j0GSJZl5kOSBM7K_Q&s",
    album: "Sillunu Oru Kaadhal"
  },
  {
    id: 4,
    title: "Rowdy Baby",
    artist: "Yuvan",
    artistImage: "https://i.scdn.co/image/ab67616d0000b273a12fab28bf47ca0f3160843a",
    album: "Maari 2"
  },
  {
    id: 5,
    title: "Nenjukkul Peidhidum",
    artist: "Harris",
    artistImage: "https://i.scdn.co/image/ab67616d0000b2733626a09808029f24275d22ff",
    album: "Vaaranam Aayiram"
  }
];

/* Playlists */
let playlists: Playlist[] = [
  {
    name: "🔥 Anirudh Hits",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL8ThX5FkjBrXPUx53GC0BQ77cxPp4skz9mw&s",
    songs: songs.filter(s => s.artist === "Anirudh")
  },
  {
    name: "🎼 AR Rahman",
    image: "https://i.scdn.co/image/ab67616100005174b19af0ea736c6228d6eb539c",
    songs: songs.filter(s => s.artist === "A.R. Rahman")
  },
  {
    name: "🎧 Tamil Mix",
    image: "https://i.pinimg.com/736x/ec/65/55/ec6555d1e3254fe217fd67559722cdaf.jpg",
    songs: songs
  }
];

let currentSongs: Song[] = songs;
let currentIndex: number = 0;

const playlistDiv = document.getElementById("playlists")!;
const songsDiv = document.getElementById("songs")!;
const nowPlaying = document.getElementById("nowPlaying")!;

/* Render Playlists */
function renderPlaylists() {
  playlistDiv.innerHTML = "";

  playlists.forEach(pl => {
    const div = document.createElement("div");
    div.className = "playlist-card";
    div.style.backgroundImage = `url(${pl.image})`;

    div.innerHTML = `<span>${pl.name}</span>`;

    div.onclick = () => {
      currentSongs = pl.songs;
      currentIndex = 0;
      renderSongs(currentSongs);
    };

    playlistDiv.appendChild(div);
  });
}

/* Render Songs */
function renderSongs(songList: Song[]) {
  songsDiv.innerHTML = "";

  songList.forEach((song, index) => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${song.artistImage}" class="artist-img">
      <h4>${song.title}</h4>
      <p>${song.artist}</p>
    `;

    div.onclick = () => {
      currentIndex = index;
      playSong();
    };

    songsDiv.appendChild(div);
  });
}

/* Play */
function playSong() {
  const song = currentSongs[currentIndex];
  nowPlaying.innerText = `▶️ ${song.title} - ${song.artist}`;
}

/* Next */
function nextSong() {
  currentIndex = (currentIndex + 1) % currentSongs.length;
  playSong();
}

/* Previous */
function prevSong() {
  currentIndex = (currentIndex - 1 + currentSongs.length) % currentSongs.length;
  playSong();
}

/* Search */
document.getElementById("search")!.addEventListener("input", (e) => {
  const value = (e.target as HTMLInputElement).value.toLowerCase();

  const filtered = songs.filter(s =>
    s.title.toLowerCase().includes(value)
  );

  renderSongs(filtered);
});

/* Shuffle */
function shuffle() {
  currentSongs = [...currentSongs].sort(() => Math.random() - 0.5);
  renderSongs(currentSongs);
}

/* Home */
function showAllSongs() {
  currentSongs = songs;
  renderSongs(songs);
}

/* Init */
renderPlaylists();
renderSongs(songs);