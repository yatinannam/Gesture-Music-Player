# Gesture Music Player

Control your music with your hand gestures — no clicks, no buttons!  
A simple, browser-based hand gesture music controller built with **MediaPipe Hands**, **JavaScript**, and **HTML5 Audio API**.

---

## Overview

**Gesture Music Player** uses real-time hand detection to recognize gestures through your webcam and perform actions like:
- Play / Pause songs
- Next song
- Previous song  
— all by moving your hand!

This project combines **computer vision**, **web audio**, and a clean **frontend UI**, making it a fun and beginner-friendly interactive web app.

---

## Features

| Gesture | Action |
|----------|--------|
| 🖐 Open Palm | Play / Resume music |
| ✊ Fist | Pause music |
| ☝️ One Finger | Next song |
| ✌️ Two Fingers | Previous song |

> *All actions work in real-time using your webcam feed.*

---

## How It Works

The app uses **MediaPipe Hands** (by Google) to detect keypoints of your hand in real-time.  
Then, using **JavaScript logic**, it classifies gestures based on the position of fingers and triggers the corresponding player action.

**Flow:**
1. Video stream → processed by MediaPipe
2. Extract hand landmarks
3. Identify gesture (fist, palm, etc.)
4. Play, pause, or change song accordingly

---

## Tech Stack

- **HTML5** – structure and video canvas
- **CSS3** – minimal warm aesthetic theme
- **JavaScript (ES6)** – gesture detection and player logic
- **MediaPipe Hands** – real-time hand tracking
- **GitHub Pages** – hosting platform

---

## Project Structure
```
gesture-music-player/
│
├── index.html # Main UI structure
├── style.css # Aesthetic styling (warm tone)
├── script.js # Core logic (hand detection & music control)
│
├── songs/
│ ├── song1.mp3
│ └── song2.mp3
| └── song3.mp3
│
└── fav.png 
```
---

## Future Enhancements

The Hand Gesture Music Player can be further improved with the following potential upgrades:

- **Voice Control Integration:**  
  Implement voice commands to manage playback, navigation, and volume using the Web Speech API.

- **Custom Gesture Training:**  
  Enable users to record and train personalized gestures through the webcam using TensorFlow.js.

- **Equalizer and Audio Visualizer:**  
  Add a real-time equalizer and sound visualizer to enhance the listening experience.

- **Playlist Management System:**  
  Allow users to create, modify, and manage playlists directly within the interface.

- **Responsive and Mobile Optimization:**  
  Refine the design for mobile devices and consider deploying as a Progressive Web App (PWA).

- **Advanced Audio Control:**  
  Introduce refined hand gestures for volume adjustment, mute/unmute, and fast-forward or rewind control.

---

## How to Contribute

Contributions are welcome from everyone! Follow these simple steps to get started:

1. Fork the repository to your GitHub account.
 
2. Clone the forked repository: ```git clone https://github.com/your-username/hand-gesture-music-player.git```

3. Create a new branch for your feature or fix: ```git checkout -b feature/your-feature-name```

4. Make your changes and test them locally.

5. Commit your changes: ```git commit -m "Add: brief description of your change"```

6. Push your branch to your forked repo: ```git push origin feature/your-feature-name```

7. Open a Pull Request with a clear description of what you’ve done.

> Tip: Make sure your code is clean, well-documented, and follows best practices.
