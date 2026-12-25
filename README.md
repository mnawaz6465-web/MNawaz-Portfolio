# Muhammad Nawaz | Developer portfolio

Developed by [Muhammad Nawaz](https://github.com/mnawaz6465-web/MNawaz-portfolio.git).

## Run locally

1. Install Node.js 24 with npm. Extract the entire ZIP.
2. In VS Code, open the folder containing package.json. Open Terminal → New Terminal.
3. Run these commands in order.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite, usually http://localhost:5173/. Press Ctrl+C to stop the server. On Windows, if PowerShell blocks npm.ps1, use npm.cmd in place of npm or use Command Prompt.

The first install needs an internet connection. No API keys, database or backend are required. Open the site through Vite so the browser receives compiled React code.

## Edit the site

| File | What to change |
| --- | --- |
| main.jsx | Profile, projects, skills, internship, education, phone, email, WhatsApp URL and developer credit |
| Theme.jsx and index.html | Theme switch, circular transition and saved preference |
| effects.jsx | 3D parcel, scroll depth, click feedback and tilt |
| style.css and themes.css | Layout, responsive breakpoints, animation, colors and flag cursors |
| public/nawaz.webp | Portrait |
| public/Muhammad_Nawaz_Professional_CV.pdf and public/resume.png | Download and preview. Replace both when changing the CV. |

Project illustrations are mockups. The WhatsApp buttons open a prefilled chat and leave sending to the visitor. The theme is stored locally in the browser.

## Production build

```sh
npm run build
npm run preview
```

Visit the printed preview URL. The build uses relative asset paths for static hosting. Upload the contents of dist to a static web host when ready. This export is independent of the private hosted site. A public deployment exposes the included CV, portrait, phone and email.

Before publishing, check the desktop and phone layouts, toggle both themes, flip the portrait, rotate the parcel, open a project, and verify both CV links and the contact destinations.
