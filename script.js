function setGestureColor(color) {
  const gestureEl = document.getElementById("gesture-text");
  gestureEl.style.color = color;
  gestureEl.style.transition = "color 0.3s ease, text-shadow 0.3s ease";
  gestureEl.style.textShadow = `0 0 10px ${color}55`;
}

// ---------------------- CONFIG ----------------------
const STABLE_FRAMES_REQUIRED = 6;
const ACTION_COOLDOWN_MS = 1000;

// ---------------------- DOM ----------------------
const videoElement = document.getElementById("input_video");
const canvasElement = document.getElementById("output_canvas");
const canvasCtx = canvasElement.getContext("2d");

const gestureText = document.getElementById("gesture-text");
const songName = document.getElementById("song-name");
const statusText = document.getElementById("status");

// ---------------------- MUSIC ----------------------
const songs = [
  { name: "Beats 91", file: "songs/song1.mp3" },
  { name: "Jazz 91", file: "songs/song2.mp3" },
  { name: "Whip", file: "songs/song3.mp3" },
];

let currentSong = 0;
let audio = new Audio(songs[currentSong].file);
audio.preload = "auto";
let isPlaying = false;
let isSwitching = false;

function updateSongUI() {
  songName.innerText = `Song: ${songs[currentSong].name}`;
  statusText.innerText = `Status: ${isPlaying ? "Playing" : "Paused"}`;
}

function playSong() {
  if (isSwitching) return;
  console.log("Trying to play:", songs[currentSong].file);
  audio.play().catch((err) => console.warn("Playback error:", err));
  isPlaying = true;
  updateSongUI();
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  updateSongUI();
}

function nextSong() {
  isSwitching = true;
  audio.pause();
  currentSong = (currentSong + 1) % songs.length;
  audio = new Audio(songs[currentSong].file); // ✅ fixed
  audio.preload = "auto";
  audio.oncanplay = () => {
    isSwitching = false;
    if (isPlaying) playSong();
  };
  audio.onerror = () => (isSwitching = false);
  updateSongUI();
}

function prevSong() {
  isSwitching = true;
  audio.pause();
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  audio = new Audio(songs[currentSong].file); // ✅ fixed
  audio.preload = "auto";
  audio.oncanplay = () => {
    isSwitching = false;
    if (isPlaying) playSong();
  };
  audio.onerror = () => (isSwitching = false);
  updateSongUI();
}

// ---------------------- GESTURE LOGIC ----------------------
function getFingerStatus(landmarks, isRightHand) {
  const thumbIsOpen = isRightHand
    ? landmarks[4].x < landmarks[3].x
    : landmarks[4].x > landmarks[3].x;

  const indexIsOpen = landmarks[8].y < landmarks[6].y;
  const middleIsOpen = landmarks[12].y < landmarks[10].y;
  const ringIsOpen = landmarks[16].y < landmarks[14].y;
  const pinkyIsOpen = landmarks[20].y < landmarks[18].y;

  return [thumbIsOpen, indexIsOpen, middleIsOpen, ringIsOpen, pinkyIsOpen];
}

function detectGesture(landmarks, handedness) {
  const isRightHand = handedness[0].label === "Right";
  const fingers = getFingerStatus(landmarks, isRightHand);
  const upCount = fingers.filter((f) => f).length;

  if (upCount === 5) return "Open Palm";
  if (upCount === 0) return "Fist";
  if (fingers[1] && !fingers[2] && !fingers[3] && !fingers[4]) return "One Finger";
  if (fingers[1] && fingers[2] && !fingers[3] && !fingers[4]) return "Two Fingers";
  return "Unknown";
}

// Stable detection tracking
let lastCandidate = null;
let candidateCount = 0;
let stableGesture = null;
let lastTriggeredGesture = null;
let lastActionTime = 0;

// ---------------------- MEDIAPIPE SETUP ----------------------
const hands = new Hands({
  locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
});
hands.setOptions({
  maxNumHands: 1,
  modelComplexity: 1,
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.7,
});

hands.onResults((results) => {
  canvasElement.width = 480;
  canvasElement.height = 360;

  canvasCtx.save();
  canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

  // Mirror horizontally for natural feel
  canvasCtx.translate(canvasElement.width, 0);
  canvasCtx.scale(-1, 1);
  if (results.image) {
    canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);
  }

  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const landmarks = results.multiHandLandmarks[0];
    const handedness = results.multiHandedness || [{ label: "Right" }];

    // Draw landmarks
    canvasCtx.fillStyle = "#00FF00";
    for (const p of landmarks) {
      canvasCtx.beginPath();
      canvasCtx.arc(p.x * canvasElement.width, p.y * canvasElement.height, 4, 0, Math.PI * 2);
      canvasCtx.fill();
    }

    const gesture = detectGesture(landmarks, handedness);

    if (gesture === lastCandidate) {
      candidateCount++;
    } else {
      lastCandidate = gesture;
      candidateCount = 1;
    }

    if (candidateCount >= STABLE_FRAMES_REQUIRED) {
      if (stableGesture !== lastCandidate) {
        stableGesture = lastCandidate;
        const now = Date.now();
        if (now - lastActionTime > ACTION_COOLDOWN_MS) {
          triggerActionForGesture(stableGesture);
          lastActionTime = now;
        }
      }
    }

    gestureText.innerText = `Gesture: ${gesture} ${
      candidateCount >= STABLE_FRAMES_REQUIRED ? "(stable)" : ""
    }`;
  } else {
    gestureText.innerText = "Show your hand to start...";
    lastCandidate = null;
    candidateCount = 0;
  }

  canvasCtx.restore();
});

function triggerActionForGesture(gesture) {
  if (!gesture || gesture === "Pinch") return;
  if (gesture === lastTriggeredGesture) return;
  lastTriggeredGesture = gesture;

  switch (gesture) {
    case "Open Palm":
      setGestureColor("#3fa34d");
      if (!isPlaying) playSong();
      break;
    case "Fist":
      setGestureColor("#d9534f");
      if (isPlaying) pauseSong();
      break;
    case "One Finger":
      setGestureColor("#f0ad4e");
      nextSong();
      break;
    case "Two Fingers":
      setGestureColor("#0275d8");
      prevSong();
      break;
    default:
      setGestureColor("#b85c38");
      break;
  }
}

// ---------------------- CAMERA ----------------------
const camera = new Camera(videoElement, {
  onFrame: async () => {
    await hands.send({ image: videoElement });
  },
  width: 480,
  height: 360,
});
camera.start();

// Initialize UI
updateSongUI();
