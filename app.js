import { SETTINGS } from "./settings.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

const firebaseApp = initializeApp(SETTINGS.FIREBASE);
const auth = getAuth(firebaseApp);
const provider = new GoogleAuthProvider();
const $ = (id) => document.getElementById(id);

const loginScreen = $("loginScreen");
const appScreen = $("appScreen");
const playerBar = $("playerBar");
const audio = $("audioPlayer");
let songs = [...SETTINGS.DEMO_SONGS];
let currentIndex = 0;
let favorites = new Set();
let currentView = "home";

document.title = SETTINGS.APP_NAME;
document.documentElement.style.setProperty("--login-background", `url("${SETTINGS.LOGIN_BACKGROUND}")`);

$("googleLogin").addEventListener("click", async () => {
  $("loginError").textContent = "";
  $("googleLogin").disabled = true;
  $("googleLogin").innerHTML = '<span class="spinner"></span> Menghubungkan...';
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    $("loginError").textContent = friendlyAuthError(error);
  } finally {
    $("googleLogin").disabled = false;
    $("googleLogin").innerHTML = '<span class="google-g">G</span> Login dengan Google';
  }
});

$("logoutBtn").addEventListener("click", async () => {
  try { await signOut(auth); } catch (error) { console.error("Logout gagal:", error); }
});

onAuthStateChanged(auth, async (user) => {
  const signedIn = Boolean(user);
  loginScreen.classList.toggle("hidden", signedIn);
  appScreen.classList.toggle("hidden", !signedIn);
  playerBar.classList.toggle("hidden", !signedIn);
  if (!signedIn) {
    audio.pause();
    audio.removeAttribute("src");
    return;
  }
  $("userName").textContent = user.displayName?.split(" ")[0] || "Pendengar";
  $("userNameSide").textContent = user.displayName || "Pendengar";
  $("userEmail").textContent = user.email || "Akun Google";
  $("userAvatar").src = user.photoURL || "media/avatar-placeholder.svg";
  $("userAvatarTop").src = user.photoURL || "media/avatar-placeholder.svg";
  await loadSongs();
});

async function loadSongs() {
  // Jika endpoint backend sudah disiapkan, data server akan menggantikan data demo.
  try {
    const response = await fetch(SETTINGS.SONGS_ENDPOINT, { headers: { "Accept": "application/json" } });
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data.songs) && data.songs.length) songs = data.songs;
    }
  } catch (_) {
    // Local static preview: tetap gunakan lagu contoh dari settings.js.
  }
  renderSongs();
  if (songs.length) setSong(0, false);
}

function renderSongs() {
  const visibleSongs = currentView === "favorites" ? songs.filter(s => favorites.has(s.id)) : songs;
  $("songGrid").innerHTML = visibleSongs.slice(0, 3).map((song) => `
    <article class="song-card">
      <button class="cover-button" data-play="${escapeAttr(song.id)}" aria-label="Putar ${escapeAttr(song.title)}">
        <img src="${escapeAttr(song.cover || "media/cover-1.svg")}" alt="" onerror="this.src='media/cover-1.svg'"><span class="cover-play">▶</span>
      </button>
      <div class="song-card-meta"><div><strong>${escapeHtml(song.title)}</strong><small>${escapeHtml(song.artist)}</small></div><button class="heart-btn ${favorites.has(song.id) ? "hearted" : ""}" data-fav="${escapeAttr(song.id)}" aria-label="Favorit">♡</button></div>
    </article>`).join("") || '<p class="empty-state">Belum ada lagu favorit. Tekan ♡ pada lagu untuk menyimpannya.</p>';

  $("songList").innerHTML = visibleSongs.map((song, index) => `
    <button class="song-row ${songs[currentIndex]?.id === song.id ? "playing" : ""}" data-play="${escapeAttr(song.id)}">
      <span class="row-number">${String(index + 1).padStart(2, "0")}</span><img src="${escapeAttr(song.cover || "media/cover-1.svg")}" alt="" onerror="this.src='media/cover-1.svg'">
      <span class="row-title"><strong>${escapeHtml(song.title)}</strong><small>${escapeHtml(song.artist)}</small></span><span class="row-album">${escapeHtml(song.album || "Single")}</span><span class="row-play">▶</span>
    </button>`).join("") || '<p class="empty-state">Belum ada lagu di bagian ini.</p>';
  $("songCount").textContent = `${visibleSongs.length} lagu`;
}

document.addEventListener("click", (event) => {
  const playTarget = event.target.closest("[data-play]");
  if (playTarget) {
    const index = songs.findIndex(song => song.id === playTarget.dataset.play);
    if (index >= 0) setSong(index, true);
  }
  const favTarget = event.target.closest("[data-fav]");
  if (favTarget) toggleFavorite(favTarget.dataset.fav);
  const nav = event.target.closest("[data-view]");
  if (nav) {
    currentView = nav.dataset.view;
    document.querySelectorAll(".nav-item").forEach(el => el.classList.toggle("active", el.dataset.view === currentView));
    renderSongs();
  }
});

function setSong(index, autoplay) {
  if (!songs.length) return;
  currentIndex = (index + songs.length) % songs.length;
  const song = songs[currentIndex];
  audio.src = song.audio || "";
  $("playerTitle").textContent = song.title;
  $("playerArtist").textContent = song.artist;
  $("playerCover").innerHTML = `<img src="${escapeAttr(song.cover || "media/cover-1.svg")}" alt="">`;
  $("favoriteBtn").textContent = favorites.has(song.id) ? "♥" : "♡";
  renderSongs();
  if (autoplay) audio.play().then(updatePlayButton).catch(() => {
    $("playerTitle").textContent = song.title;
    $("playerArtist").textContent = "Tekan ▶ untuk memutar";
  });
  else updatePlayButton();
}
function updatePlayButton() { $("playPauseBtn").textContent = audio.paused ? "▶" : "Ⅱ"; }
$("playPauseBtn").addEventListener("click", () => {
  if (!audio.src && songs.length) setSong(currentIndex, false);
  if (audio.paused) audio.play().catch(() => {}); else audio.pause();
  updatePlayButton();
});
audio.addEventListener("play", updatePlayButton);
audio.addEventListener("pause", updatePlayButton);
audio.addEventListener("ended", () => setSong(currentIndex + 1, true));
$("nextBtn").addEventListener("click", () => setSong(currentIndex + 1, true));
$("prevBtn").addEventListener("click", () => {
  if (audio.currentTime > 3) audio.currentTime = 0; else setSong(currentIndex - 1, true);
});
$("heroPlay").addEventListener("click", () => setSong(currentIndex, true));
$("shuffleBtn").addEventListener("click", () => {
  if (songs.length > 1) setSong(Math.floor(Math.random() * songs.length), true);
});
$("favoriteBtn").addEventListener("click", () => { if (songs[currentIndex]) toggleFavorite(songs[currentIndex].id); });
function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
  $("favoriteBtn").textContent = songs[currentIndex]?.id && favorites.has(songs[currentIndex].id) ? "♥" : "♡";
  renderSongs();
}
audio.addEventListener("timeupdate", () => {
  $("currentTime").textContent = formatTime(audio.currentTime);
  $("duration").textContent = formatTime(audio.duration);
  $("seekBar").value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
});
$("seekBar").addEventListener("input", () => { if (audio.duration) audio.currentTime = (Number($("seekBar").value) / 100) * audio.duration; });
$("volumeBar").addEventListener("input", () => { audio.volume = Number($("volumeBar").value); });
audio.volume = 0.75;
function formatTime(value) { if (!Number.isFinite(value)) return "0:00"; const m = Math.floor(value / 60); const s = Math.floor(value % 60).toString().padStart(2, "0"); return `${m}:${s}`; }
function escapeHtml(value = "") { return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function escapeAttr(value = "") { return escapeHtml(value); }
function friendlyAuthError(error) {
  if (error.code === "auth/unauthorized-domain") return "Domain belum diizinkan. Tambahkan domain ini di Firebase Console → Authentication → Settings → Authorized domains.";
  if (error.code === "auth/popup-blocked") return "Popup login diblokir browser. Izinkan popup lalu coba lagi.";
  if (error.code === "auth/popup-closed-by-user") return "Popup ditutup sebelum login selesai.";
  return "Login belum berhasil. Periksa koneksi dan konfigurasi Firebase, lalu coba lagi.";
}
