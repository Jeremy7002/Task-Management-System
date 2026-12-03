# Task Management System — Initial MVP Requirements

## Purpose

Build a small Kanban board as a learning project using HTML, CSS, and plain JavaScript. This is the first stage of a larger task management system that will move to the MERN stack later.

The MVP should do one job from start to finish: let a user add a task, move it among three stages, and still see it after refreshing the page.

## MVP scope

### Included

- Three columns: **To Do**, **In Progress**, and **Done**.
- Add a task by entering its title; new tasks appear in **To Do**.
- Reject an empty or whitespace-only title without creating a card.
- Display tasks as cards.
- Drag a card to another column to change its status.
- Delete a task; it stays deleted after refresh.
- Persist the task list in browser `localStorage` and restore it when the page opens.
- Render the board from a JavaScript array of task objects.
- Include a responsive layout for small screens after the core board works.
- Publish the working board and provide a live link.
- Put setup and usage notes, including the live link when available, in `README.md`.

### Excluded from this first version

- Editing task titles.
- Due dates and priorities.
- Accounts or login.
- Backend or database.
- Search, filters, or labels.
- Touch-screen drag support or a separate mobile move control.

These can be reconsidered in a later version. The longer-term plan is to rebuild or extend the project with MongoDB, Express, React, and Node.js.

## Task data

Each task is one object in an array. A task has a unique `id`, a `title`, and a `status`.

Allowed statuses:

- `todo`
- `doing`
- `done`

Example:

```js
{ id: 1717000000000, title: "Write report", status: "todo" }
```

Store the task array as JSON in `localStorage`. On load, parse the saved value and draw the board from that array. Handle invalid saved JSON safely by starting with an empty task list.

## Build sequence and acceptance criteria

Complete each step before starting the next.

1. **Static HTML:** Show three labeled columns and one sample card.
2. **CSS layout:** Place columns side by side on desktop and style the columns and cards.
3. **Add task:** Entering a title and choosing Add creates a card in To Do; an empty title does nothing.
4. **Render from state:** Every task card on screen is drawn from the JavaScript task array.
5. **Persistence:** Refreshing the page keeps all tasks in their correct columns.
6. **Delete:** Deleting a card removes it, and it remains removed after refresh.
7. **Drag and drop:** Dropping a card in another column updates its status and the change remains after refresh.
8. **Responsive layout and deployment:** The board is usable on a small screen, and a public live link opens the working board.

## Definition of done

- Adding a task puts a card in To Do.
- An empty title does not create a task.
- Dragging a card to another column moves it there.
- Refreshing keeps every task in its current column.
- Deleting a task removes it and it stays deleted after refresh.
- The page works in a clean browser profile with no previously saved board data.
- The source code is in a public GitHub repository.
- A live link opens the board.

## Suggested file structure

```text
task-management-system/
├── index.html
├── style.css
├── script.js
├── README.md
└── requirements.md
```

## Learning topics

- **HTML:** Forms or inputs, buttons, sections, and draggable elements.
- **CSS:** Flexbox, card styling, and media queries for small screens.
- **JavaScript:** DOM selection, event handlers, arrays, objects, creating elements, and JSON serialization/parsing.
- **Drag and drop:** `dragstart`, `dragover`, and `drop` events. The drop handler must prevent the browser's default behavior.
- **Git and GitHub:** Create a repository, commit and push the code, and share the repository link.

## Known risks and decisions

- Built-in drag-and-drop may be unreliable on touch screens. Evaluate this after the core desktop board works; a separate Move button would add scope.
- Keep editing, dates, and filters out of the MVP to control scope.
- Invalid `localStorage` JSON must not crash page loading; fall back to an empty list.
- Time estimates are not set. Time the first two build steps and estimate again afterward.

## Questions for the course provider

The PDF lists these as questions to confirm with DAKH; they are not implementation requirements yet:

- Is the Kanban board required for the certificate, or is the portfolio mini project enough?
- Do weekly modules gate the certificate?
- What start and end dates will the certificate show if the work finishes early?
- Is a GitHub link mandatory, and what report length applies to Web Development?
