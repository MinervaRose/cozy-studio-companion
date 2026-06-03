<div align="center">

# ☕ Cozy Studio Companion

### A tiny Electron desktop companion with chill radio, focus timer, and gentle studio mood

![Electron](https://img.shields.io/badge/Electron-Desktop_Widget-47848F?style=for-the-badge&logo=electron&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Audio_&_Timer-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Focus](https://img.shields.io/badge/Focus-Pomodoro_Timer-ffb78a?style=for-the-badge)
![Radio](https://img.shields.io/badge/Audio-SomaFM_Groove_Salad-6f3e68?style=for-the-badge)

</div>

---

## Preview

<p align="center">
  <img src="images/image.png" width="550">
</p>

A cozy desktop workspace companion featuring a chill radio stream, focus timer, and gentle study atmosphere.

---

## About

**Cozy Studio Companion** is a small Electron desktop widget designed to create a calm working environment.

Features include:

- ☕ Cozy desk-inspired design
- 🎵 Streaming chill radio
- ⏯ Play / Pause controls
- 🔊 Volume control
- ⏲ 25-minute focus timer
- 📈 Completed session counter
- 📌 Pin-to-desktop mode
- ➖ Minimize button
- ❌ Close button

---

## Stream Source

This version uses SomaFM Groove Salad direct MP3 stream URLs.

If a stream becomes unavailable, use the **Switch** button or replace the URLs in:

```javascript
const stations = [
  {
    name: "SomaFM Groove Salad",
    url: "STREAM_URL_HERE"
  }
];
```

---

## Working Configuration

```text
Windows
Node.js LTS v22.x
Electron 25
PowerShell
npm.cmd
```

Run with:

```powershell
npm.cmd install
npm.cmd start
```

---

## Why This Project?

This widget was created as part of a series of small, playful desktop tools built with Electron, combining practical functionality with cozy visual design.

Other projects in the series include:

- 🌞 Solar Weather Observatory Widget
- 🌿 Plant Watering Widget
- ☕ Cozy Studio Companion

---

## License

MIT License
