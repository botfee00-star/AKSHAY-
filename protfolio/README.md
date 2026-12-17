# AKSHAY | ZERO — Personal Creative Portfolio

Cinematic dark-theme personal portfolio built with **HTML5**, **CSS3**, **Bootstrap 5.3**, and **Vanilla JavaScript** (no build step required).

## Quick Preview

Double-click `index.html` in your file explorer or open it with VS Code Live Server.

## Customizing Your Media & Links

All content, media paths, and social placeholders are centralized in [`js/data.js`](./js/data.js).

### 1. Replace Your Hero Portrait
1. Place your portrait photo inside `assets/images/` (e.g. `assets/images/my-portrait.jpg`).
2. Update `config.heroPortraitUrl` in `js/data.js` to `'assets/images/my-portrait.jpg'`.

### 2. Replace Project Images & Videos
1. Place images in `assets/images/` and `.mp4` videos in `assets/videos/`.
2. Update `imageUrl` and `videoUrl` for any item inside `projects` in `js/data.js`.
3. Clicking any project card opens a full-screen Bootstrap modal preview that plays `videoUrl` if provided, or displays `imageUrl`.

### 3. Update Contact & Social Links
Update `config.contactLinks` in `js/data.js` with your real Instagram, YouTube, Email, and WhatsApp links.
