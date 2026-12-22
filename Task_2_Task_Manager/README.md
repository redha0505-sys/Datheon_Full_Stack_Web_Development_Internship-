# Daylist — Dynamic Task Manager & Productivity Tracker (Task 2)

A responsive client-side productivity application developed for the Datheon Full Stack Web Development Internship.

## Features
- Complete CRUD: create, view, edit and delete tasks.
- Work, Personal and Study categories; optional due dates and overdue indicators.
- Mark tasks complete or reopen them.
- Filter by All, Active or Completed, filter categories, search and sort.
- Live task totals and completion percentage.
- Browser localStorage persistence; no server, account, installation or API key.
- Responsive layout and keyboard-accessible controls.

## Running the project
Extract the folder and open `index.html` in a modern web browser. Browser storage is origin-specific; for reliable persistence run from a local web server (`python -m http.server 8000`) or GitHub Pages.

## Source files
- `index.html` — semantic interface.
- `style.css` — responsive layout, styling and transitions.
- `script.js` — state management, CRUD, filtering, sorting and storage.

## How it works
Tasks are JavaScript objects in an array, with unique ID, title, category, due date, completion state and creation timestamp. The interface is rebuilt when data or filters change. A JSON representation is saved to localStorage after every mutation and loaded when the page opens. Data remains in the current browser and does not synchronize between devices.

## Manual test checklist
1. Add a task with a category and due date.
2. Edit its name, date and category.
3. Complete it and confirm counts update; reopen it.
4. Apply each status and category filter; search for the title and change sort.
5. Reload the page and confirm changes are preserved.
6. Delete the task and confirm it disappears after refresh.
7. Check layout at mobile width.

## Deployment
Upload this whole folder to the public `Datheon_Full_Stack_Web_Development_Internship` repository. Enable GitHub Pages from the main branch/root and open the folder's `index.html` via its published URL (e.g. `https://USERNAME.github.io/Datheon_Full_Stack_Web_Development_Internship/Task_2_Task_Manager/`).

Author: Redha M S
