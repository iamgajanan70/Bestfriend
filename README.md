# 🌸 BestFriend Countdown & Interactive Love Tree

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![jQuery](https://img.shields.io/badge/jQuery-0769AD?style=for-the-badge&logo=jquery&logoColor=white)](https://jquery.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://loveu.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

An elegant, interactive web-based single-page application built to express appreciation and friendship. The project features an interactive HTML5 Canvas animation where a user clicks a seed to sprout a heart-bearing tree, followed by a typewriter-rendered message and a real-time countdown timer to a special date.

> [!NOTE]
> This application is deployed and live at [mybestestfriend.vercel.app](https://mybestestfriend.vercel.app/).

---

## ✨ Features

- **Interactive Canvas Animation:** Click the center seed (heart) to trigger a multi-phase animation flow: growing the trunk, extending branches, and blooming with 700+ heart-shaped leaves.
- **Asynchronous Animation Sequencing:** Built using `Jscex` (JavaScript Compilation Extension) to write asynchronous workflows with smooth, sequential timing.
- **Typewriter Effect:** Dynamically prints a personalized, heartwarming letter letter-by-letter.
- **Real-Time Countdown Timer:** Tracks days, hours, minutes, and seconds relative to a target future event (e.g., birthday or anniversary).
- **Synchronized Audio Playback:** Automatically plays a background track (`love.mp3`) in a loop once the growth sequence starts.

---

## 🛠️ Technology Stack

- **Core Structure:** Semantic [HTML5](https://developer.mozilla.org/en-US/docs/Glossary/HTML5)
- **Styling:** Vanilla [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) with custom layout properties
- **Animations:** [HTML5 Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- **Libraries:**
  - **jQuery (v1.12.4):** DOM querying and event binding.
  - **Jscex:** Asynchronous compilation engine allowing smooth sequential timing (`async` blocks and `$await`).

---

## 📂 Project Structure

```text
├── index.html          # Main application page, Canvas container, & script controllers.
├── love.mp3            # Background audio asset (looping).
└── Love_files/         # Asset and library folder.
    ├── default.css     # Structural and typography styling.
    ├── functions.js    # Auxiliary date formatting & math utilities.
    ├── love.js         # Canvas custom drawing classes (Tree, Seed, Branch, Bloom, Footer).
    ├── jquery.min.js   # jQuery dependency.
    └── jscex*          # Jscex asynchronous runner library files.
```

---

## ⚙️ Customization Guide

You can easily adapt this page for your own friend or partner by modifying a few files:

### 1. Update the Letter Content
Open [index.html](file:///c:/Users/Dell/Downloads/loveu.vercel.app/loveu.vercel.app/index.html) and locate the code block inside `<div id="code">` (lines 30–56). You can customize each line by modifying the text inside the `<span class="say">` tags:

```html
<span class="say">My first BESTEST FRIEND — Pannya 💝</span><br>
<span class="say">Just a tiny reminder that you're one of the sweetest blessings...</span><br>
...
<span class="say"><span class="space"></span> -- Your Name.</span>
```

### 2. Set the Countdown Date
In [index.html](file:///c:/Users/Dell/Downloads/loveu.vercel.app/loveu.vercel.app/index.html) (line 204), locate the `together` date variable inside `textAnimate`:

```javascript
var together = new Date();
together.setFullYear(2027, 2, 18); // Year, Month (0-11, so 2 = March), Day
together.setHours(0);
together.setMinutes(0);
together.setSeconds(0);
together.setMilliseconds(0);
```

> [!IMPORTANT]
> Keep in mind that JavaScript months are `0-indexed` (January is `0`, February is `1`, March is `2`, etc.).

### 3. Change the Countdown Header
In [index.html](file:///c:/Users/Dell/Downloads/loveu.vercel.app/loveu.vercel.app/index.html) (lines 58–62), edit the descriptive text next to the countdown timer:

```html
<div id="clock-box">
    <a href="#" target="_blank">Countdown for</a> <a href="#" target="_blank">your next birthday</a>
    <div id="clock"></div>
</div>
```

### 4. Swap the Audio Track
Replace [love.mp3](file:///c:/Users/Dell/Downloads/loveu.vercel.app/loveu.vercel.app/love.mp3) with any music track of your choice. Ensure the filename remains `love.mp3` or update the `<audio>` tag source on line 65:

```html
<audio id="audio" src="your-custom-track.mp3" loop="loop"></audio>
```

---

## 💻 Local Development & Run

Since the application runs on client-side JavaScript, you can run it locally without a complex build pipeline:

1. **Clone this repository:**
   ```bash
   git clone https://github.com/your-username/loveu.vercel.app.git
   cd loveu.vercel.app
   ```
2. **Open in Browser:**
   Simply double-click [index.html](file:///c:/Users/Dell/Downloads/loveu.vercel.app/loveu.vercel.app/index.html) to run it locally.
   
   > [!TIP]
   > For the best experience, use a local server like Live Server (VS Code Extension) or run a simple Python server to prevent local browser file-sharing blocks:
   > ```bash
   > python -m http.server 8000
   > ```
   > Then visit `http://localhost:8000` in your browser.

---

## 🚀 Deployment

This project is fully ready for deployment on static hosting platforms:

### Deploying to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root folder.
3. Follow the CLI prompt to deploy your website live!

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

*Made with 💖 to celebrate special bonds and friendships.*
"# Bestfriend" 
