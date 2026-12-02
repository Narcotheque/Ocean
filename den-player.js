document.addEventListener("DOMContentLoaded", () => {
  const player = document.querySelector(".den-player");
  if (!player) return;

  const audio = player.querySelector("#den-audio");
  const playBtn = player.querySelector(".den-play");
  const prevBtn = player.querySelector(".den-prev");
  const nextBtn = player.querySelector(".den-next");
  const progress = player.querySelector(".den-seek");
  const songTitle = player.querySelector(".den-song-title");
  const artistName = player.querySelector(".den-artist");
  const coverImage = player.querySelector(".den-cover-image");
  const trackNumber = player.querySelector(".den-track-number");
  const currentTime = player.querySelector(".den-current");
  const totalTime = player.querySelector(".den-duration");

  /* playlist */

  const playlist = [
    {
      title: "DECEPTACON",
      artist: "LE TIGRE",
      src: "Deceptacon.mp3",
      cover: "DLA.jpeg",
    },
    {
      title: "OBLIVION",
      artist: "GRIMES",
      src: "Oblivion.mp3",
      cover: "OGA.jpeg",
    },
    {
      title: "4 MORANT",
      artist: "DOJA CAT",
      src: "4 Morant.mp3",
      cover: "FMA.jpeg",
    },
    {
      title: "GHOST",
      artist: "MACHINE GIRL",
      src: "Ghost.mp3",
      cover: "MGA.jpeg",
    },
    {
      title: "MY MOON MY MAN",
      artist: "FEIST",
      src: "My Moon My Man.mp3",
      cover: "MMMA.jpeg",
    },
    {
      title: "PET",
      artist: "LIDIACHUU",
      src: "Pet.mp3",
      cover: "PA.jpeg",
    },
  ];

  let trackIndex = 0;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  }

  function updatePlayButton() {
    const isPlaying = !audio.paused;

    playBtn.textContent = isPlaying ? "Ⅱ" : "▶";
    playBtn.setAttribute(
      "aria-label",
      isPlaying ? "Pause music" : "Play music",
    );
  }

  function loadTrack(index) {
    trackIndex = (index + playlist.length) % playlist.length;

    const track = playlist[trackIndex];

    audio.src = track.src;
    audio.load();

    songTitle.textContent = track.title;
    artistName.textContent = track.artist;

    coverImage.src = track.cover;
    coverImage.alt = `${track.title} album artwork`;

    trackNumber.textContent = `NOW PLAYING · ${trackIndex + 1} / ${playlist.length}`;

    currentTime.textContent = "0:00";
    totalTime.textContent = "0:00";
    progress.value = 0;

    updatePlayButton();
  }

  async function playMusic() {
    try {
      await audio.play();
    } catch (error) {
      console.error("Music playback failed:", error);
    }

    updatePlayButton();
  }

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
    }
  });

  function changeTrack(direction) {
    const wasPlaying = !audio.paused;

    loadTrack(trackIndex + direction);

    if (wasPlaying) {
      playMusic();
    }
  }

  prevBtn.addEventListener("click", () => changeTrack(-1));
  nextBtn.addEventListener("click", () => changeTrack(1));

  audio.addEventListener("loadedmetadata", () => {
    totalTime.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(audio.currentTime);

    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      progress.value = (audio.currentTime / audio.duration) * 100;
    }
  });

  progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(progress.value) / 100) * audio.duration;
    }
  });

  audio.addEventListener("ended", () => {
    loadTrack(trackIndex + 1);
    playMusic();
  });

  audio.addEventListener("play", updatePlayButton);
  audio.addEventListener("pause", updatePlayButton);

  loadTrack(0);
});
