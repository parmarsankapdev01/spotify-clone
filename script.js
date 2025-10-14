console.log("welcome to shreufy");
let songIndex = 0;
// Initialize audio player and UI elements
let audioElement = new Audio("songs/1.mp3");
let masterPlay = document.getElementById("masterplay");
let myprogressbar = document.getElementById("myprogressbar");
let gif = document.getElementById("gif");

// Function to load and play a song
const loadSong = (index) => {
  try {
    audioElement.src = songs[index].filepath;
    audioElement.currentTime = 0;
    audioElement
      .play()
      .then(() => {
        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");
        gif.style.opacity = 1;
      })
      .catch((error) => {
        console.error("Error playing song:", error);
        alert("Error playing song. Please check if the file exists.");
      });
  } catch (error) {
    console.error("Error loading song:", error);
  }
};

let songs = [
  {
    songName: "die with a smile",
    filepath: "songs/1.mp3",
    coverpath: "cover/1.jpg",
  },
  { songName: "co2", filepath: "songs/2.mp3", coverpath: "cover/1.jpg" },
  { songName: "phonk", filepath: "songs/3.mp3", coverpath: "cover/1.jpg" },
  { songName: "phonk", filepath: "songs/4.mp3", coverpath: "cover/1.jpg" },
  { songName: "phonk", filepath: "songs/5.mp3", coverpath: "cover/1.jpg" },
];
//handle play/pause click
masterPlay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");
    gif.style.opacity = 1;
  } else {
    audioElement.pause();
    masterPlay.classList.remove("fa-pause-circle");
    masterPlay.classList.add("fa-play-circle");
    gif.style.opacity = 0;
  }
});

//listen to event
audioElement.addEventListener("timeupdate", () => {
  progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);

  myprogressbar.value = progress;
});
myprogressbar.addEventListener("change", () => {
  audioElement.currentTime =
    (myprogressbar.value * audioElement.duration) / 100;
});
// Handle next button click
document.querySelector(".fa-forward-step").addEventListener("click", () => {
  if (songIndex >= songs.length - 1) {
    songIndex = 0;
  } else {
    songIndex += 1;
  }
  loadSong(songIndex);
});

// Handle previous button click
document.querySelector(".fa-backward-step").addEventListener("click", () => {
  if (songIndex <= 0) {
    songIndex = songs.length - 1;
  } else {
    songIndex -= 1;
  }
  loadSong(songIndex);
});
