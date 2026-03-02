<div align="center">
  <h1>🌌 SARS FINAL: Imperial Command Console</h1>
  <h3><i>Interdictor Fleet Operational Dashboard v1.0</i></h3>
  <p><b>"A premium, cinematic command interface engineered for state-driven fleet operations."</b></p>
  
  <br>
  
  <img src="assets/hero.png" alt="Imperial Dashboard Hero View" width="850" style="border-radius: 8px; box-shadow: 0 0 20px rgba(255,28,28,0.2);"/>
</div>

---

## 🛰️ What is this?
**SARS FINAL** is a premium, cinematic command interface designed for the Imperial Navy. It is a multi-module dashboard that allows a "Commander" to manage mission directives, track resource logistics, search personnel archives, and engage in encrypted communications—all within a unified, high-fidelity visual environment. Originally conceived as a 2D side-scrolling project, it has been engineered into a modern, video-driven web application.

### 🎛️ Core System Modules
| Mission Directives | Resource Logistics |
| :---: | :---: |
| <img src="assets/directives.png" alt="Directives Kanban" width="400" style="border-radius: 6px;"/> | <img src="assets/logistics.png" alt="Resource Tracking" width="400" style="border-radius: 6px;"/> |
| **Personnel Archive** | **Comm-Link Relay** |
| <img src="assets/personnel.png" alt="Personnel Database" width="400" style="border-radius: 6px;"/> | <img src="assets/comms.png" alt="Encrypted Comms" width="400" style="border-radius: 6px;"/> |

---

## 🛡️ Why should I care?
In a sea of basic "to-do" apps, this project stands out by prioritizing **immersion and user experience (UX)**:
* **Cinematic Storytelling**: Features a 4-second "System Initializing" sequence that builds anticipation before revealing the UI.
* **Visual Polish**: Utilizes high-end "Glassmorphism" and 3D CSS transforms to create a tactile, holographic feel that reacts to the user's mouse.
* **Real-World Logic**: Solves the problem of data loss in web apps by implementing a custom state engine that keeps the "Fleet" operational even after a page refresh.

## ⚙️ How does it work?
The application is built on three core technical pillars:
1. **Modular Architecture**: Each module (Directives, Logistics, etc.) has its own dedicated CSS and JS file, ensuring pro-level handling and preventing style clashing.
2. **Custom State Engine (`state.js`)**: Acts as the "Central Brain." It intercepts all user actions—like adding a task or sending a message—and synchronizes them with the browser’s `localStorage`.
3. **Interactive Logic (`index.js`)**: Handles complex mathematical calculations for the 3D hover effects and manages the staggered reveal interval for the deck cards.

## 🚦 How do I run it?
1. **Clone the Repository**: Download the source code to your local machine.
2. **Asset Verification**: Ensure your video background and the 5 `.png` screenshot assets are present in the `assets/` folder.
3. **Launch**: Open `index.html` using a local server (like the VS Code "Live Server" extension) to allow `state.js` to correctly initialize the database.
4. **Wait for Initialization**: Allow exactly 4 seconds for the video intro to complete before the command cards dynamically appear.

## 🏆 Why is this developer competent?
**OUR TEAM** has demonstrated a versatile skill set spanning architecture and UI engineering:
* **Architecture Design**: Successfully transitioned a project from simple frame-based animation to a decoupled, modular CSS/JS architecture.
* **Problem Solving**: Expertly navigated challenges with centering via Flexbox, responsiveness, and browser performance optimization.
* **Consistency & Detail**: Maintained a strict visual style while ensuring the codebase remained clean, scalable, and fully separated.
* **Hackathon Experience**: Developed with the pressure, performance constraints, and visual polish required for GDG on-campus hackathons.

---
*Built by [Shresth Agrawal](https://github.com/shresthagrawal16-sketch) |
[Ankit Kumar](https://github.com/ankit70808) |
[Riddhi Benival](https://github.com/Riddhi25-bit) |
[Satakshi Gupta](https://github.com/shresthagrawal16-sketch) | 2026*