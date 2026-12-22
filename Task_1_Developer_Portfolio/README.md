# Redha M S — Developer Portfolio & Project Showcase

A responsive, mobile-first developer portfolio built with HTML5, CSS3 and vanilla JavaScript (ES6+). It presents my technical projects, education, internships, skills and professional contact information.

## Features

- Semantic HTML5 sections and accessible navigation
- Responsive CSS Grid and Flexbox layouts
- Persistent dark/light theme selection
- Smooth section navigation with reduced-motion support
- Mobile hamburger menu
- Project detail dialogs with keyboard and close-button support
- LinkedIn contact link and configurable email, GitHub and project repository links
- No frameworks, dependencies, build tools or API keys

## Project structure

```text
index.html    Homepage and all portfolio sections
style.css     Responsive layout, colors and themes
script.js     Theme toggle, mobile menu, project dialogs and profile links
README.md     Project description and deployment instructions
.nojekyll     Optional GitHub Pages setting for a plain static website
```

## Run locally

Extract the ZIP first. Open `index.html` in a modern browser. Alternatively, from the folder containing the files, run `python -m http.server 8000` and open http://localhost:8000.

## Personalize before publishing

1. Review the education, internship, project details and CGPA in the HTML for accuracy.
2. In `script.js`, fill in the optional `profileLinks.email` and `profileLinks.github` values if you want them to appear publicly. Your LinkedIn link is already included in the HTML. No phone number is included.
3. Set each project's `source` field in `script.js` to its actual public GitHub repository URL if available. These links remain hidden until filled in.
4. Update current internships and credentials as they change. The project artwork is illustrative, not screenshots or measured performance data.

## Deploy using GitHub Pages

1. Sign in to GitHub and create a new **public** repository named `developer-portfolio`.
2. In the repository, select **Add file → Upload files** and upload the extracted project files (not the ZIP). Keep `index.html` at the repository root.
3. Commit the files to the `main` branch.
4. Open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
5. Once deployment completes, open the URL shown in Pages settings. The usual URL format is `https://YOUR-USERNAME.github.io/developer-portfolio/`.
6. Check the published website on desktop and phone, including the theme toggle, project dialogs and contact link.

## Submission checklist

- [ ] Public repository contains all source files and this README.
- [ ] GitHub Pages deployment is successful.
- [ ] Public website loads and all interactions work.
- [ ] Submit the actual live website URL.
- [ ] Submit the actual repository URL (usually `https://github.com/YOUR-USERNAME/developer-portfolio`).

The URLs above are examples, not published links. The project must still be uploaded and deployed using your own GitHub account.

## Author

Redha M S — B.Tech Computer Engineering, SRM Institute of Science and Technology, Ramapuram, Chennai.
