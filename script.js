const taskForm = document.querySelector("#task-form");
const taskTitleInput = document.querySelector("#task-title");
const themeToggle = document.querySelector("#theme-toggle");
const themeToggleLabel = document.querySelector("#theme-toggle-label");

const THEME_STORAGE_KEY = "task-management-board-theme";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme"
  );
  themeToggleLabel.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.querySelector("[aria-hidden='true']").textContent = isDark ? "☀️" : "🌙";
}

// Restore the chosen theme, defaulting to light if storage is unavailable.
let currentTheme = "light";
try {
  currentTheme = localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
} catch (error) {
  // The toggle still works for this page even if browser storage is blocked.
}
applyTheme(currentTheme);

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme(currentTheme);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
  } catch (error) {
    // Keep the selected theme for this visit if it cannot be saved.
  }
});

const STORAGE_KEY = "task-management-board-tasks";
const starterTasks = [
  { id: 1, title: "Plan the project", status: "todo" },
];

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    // No saved board yet? Start with the example task from the MVP.
    if (savedTasks === null) {
      return [...starterTasks];
    }

    const parsedTasks = JSON.parse(savedTasks);
    const validStatuses = ["todo", "doing", "done"];

    // Ignore malformed saved data rather than letting it break the board.
    if (
      !Array.isArray(parsedTasks) ||
      !parsedTasks.every((task) =>
        task &&
        Number.isInteger(task.id) &&
        typeof task.title === "string" &&
        validStatuses.includes(task.status)
      )
    ) {
      return [...starterTasks];
    }

    return parsedTasks;
  } catch (error) {
    // JSON can be corrupted, and browser storage may be unavailable.
    return [...starterTasks];
  }
}

// The list is the board's source of truth. Each task records what to show
// and which column it belongs to; the HTML cards are drawn from this data.
let tasks = loadTasks();

// Keep the status names here so rendering and drag-and-drop use the same set.
const taskLists = {
  todo: document.querySelector("#todo-list"),
  doing: document.querySelector("#doing-list"),
  done: document.querySelector("#done-list"),
};

let nextTaskId = Math.max(0, ...tasks.map((task) => task.id)) + 1;
let draggedTaskId = null;

function saveTasks() {
  try {
    // JSON turns our array of task objects into text localStorage can keep.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    // The board still works for this visit if storage is blocked or full.
    console.warn("Could not save tasks in this browser.", error);
  }
}

function renderTasks() {
  // Clear old cards first so the page always matches the current task data.
  Object.values(taskLists).forEach((list) => {
    list.replaceChildren();
  });

  tasks.forEach((task) => {
    const card = document.createElement("li");
    card.className = "task-card";
    card.draggable = true;
    card.dataset.taskId = task.id;

    const heading = document.createElement("h3");
    heading.textContent = task.title;
    card.append(heading);

    // Deleting changes the task data first, then saves and redraws the board.
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-task-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete task: ${task.title}`);
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      renderTasks();
    });
    card.append(deleteButton);

    // Remember which task is being dragged; the drop handler updates its data.
    card.addEventListener("dragstart", (event) => {
      draggedTaskId = task.id;
      card.classList.add("is-dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", String(task.id));
    });

    card.addEventListener("dragend", () => {
      card.classList.remove("is-dragging");
      draggedTaskId = null;
      Object.values(taskLists).forEach((list) => {
        list.classList.remove("is-drop-target");
      });
    });

    // Put this card in the column named by its status in the task object.
    taskLists[task.status].append(card);
  });
}

// Each list acts as a drop target. Updating status then rerendering means
// the card's new position comes from task data, not a one-off DOM move.
Object.entries(taskLists).forEach(([status, list]) => {
  list.addEventListener("dragover", (event) => {
    event.preventDefault(); // Required by the browser to allow a drop.
    event.dataTransfer.dropEffect = "move";
    list.classList.add("is-drop-target");
  });

  list.addEventListener("dragleave", (event) => {
    if (!list.contains(event.relatedTarget)) {
      list.classList.remove("is-drop-target");
    }
  });

  list.addEventListener("drop", (event) => {
    event.preventDefault();
    list.classList.remove("is-drop-target");

    const taskId = Number(event.dataTransfer.getData("text/plain")) || draggedTaskId;
    const task = tasks.find((item) => item.id === taskId);

    if (task) {
      task.status = status;
      saveTasks();
      renderTasks();
    }
  });
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskTitleInput.value.trim();

  // Trim whitespace and ignore empty titles so blank cards cannot be added.
  if (title === "") {
    taskTitleInput.focus();
    return;
  }

  // Add data first, then redraw the board from that data.
  tasks.push({
    id: nextTaskId,
    title,
    status: "todo",
  });
  nextTaskId += 1;
  saveTasks();
  renderTasks();

  taskForm.reset();
  taskTitleInput.focus();
});

// Draw the starting example from the array when the page first opens.
renderTasks();
