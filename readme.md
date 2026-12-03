# Task Management System

A Kanban board for tracking tasks, built with HTML, CSS, and JavaScript.
Built as the capstone of my DAKH Edu Solutions web development internship.

**Live demo:** https://jeremy7002.github.io/Task-Management-System/

## Features

- Three columns: To Do, In Progress, and Done
- Add a task with a title
- Drag and drop a task card between columns
- Delete a task
- Tasks are saved in the browser with localStorage, so they survive a refresh
- Responsive layout for phones and tablets: press and hold a task card to drag and drop 

## How to run it

1. Download or clone this repository.
2. Open `index.html` in a browser.

No install or build step is needed.

## Files

- `index.html`: the page structure and columns
- `style.css`: layout and styling
- `script.js`: task logic, drag and drop, and saving

## How it works

Each task is an object with an id, a title, and a status
(`todo`, `doing`, or `done`). The board is drawn from an array of these
objects. Dropping a card in another column changes its status, then the
board is redrawn and the array is saved to localStorage.

## Known limits

- Tasks are stored only in this browser and are not shared across devices.
- Titles cannot be edited after a task is created.

## Author

Jeremy James