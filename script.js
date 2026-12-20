const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskLists = document.querySelectorAll(".task-list");

const STORAGE_KEY = "kanbanTasks";

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: "1", text: "Plan project layout", status: "todo" },
  { id: "2", text: "Build drag and drop", status: "doing" },
  { id: "3", text: "Set up GitHub repo", status: "done" },
];

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createTaskElement(task) {
  const card = document.createElement("div");
  card.classList.add("task-card");
  card.setAttribute("draggable", "true");
  card.dataset.id = task.id;

  const textSpan = document.createElement("span");
  textSpan.textContent = task.text;

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== task.id);
    saveTasks();
    renderBoard();
  });

  card.addEventListener("dragstart", () => {
    card.classList.add("dragging");
  });

  card.addEventListener("dragend", () => {
    card.classList.remove("dragging");
  });

  card.appendChild(textSpan);
  card.appendChild(deleteBtn);
  return card;
}

function renderBoard() {
  taskLists.forEach((list) => (list.innerHTML = ""));

  tasks.forEach((task) => {
    const column = document.getElementById(task.status);
    if (column) {
      column.appendChild(createTaskElement(task));
    }
  });
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  const newTask = {
    id: Date.now().toString(),
    text: text,
    status: "todo",
  };

  tasks.push(newTask);
  saveTasks();
  renderBoard();
  taskInput.value = "";
});

taskLists.forEach((list) => {
  list.addEventListener("dragover", (e) => {
    e.preventDefault();
    list.classList.add("drag-over");
  });

  list.addEventListener("dragleave", () => {
    list.classList.remove("drag-over");
  });

  list.addEventListener("drop", (e) => {
    e.preventDefault();
    list.classList.remove("drag-over");

    const draggingCard = document.querySelector(".dragging");
    if (!draggingCard) return;

    const taskId = draggingCard.dataset.id;
    const newStatus = list.id;

    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      task.status = newStatus;
      saveTasks();
      renderBoard();
    }
  });
});

renderBoard();