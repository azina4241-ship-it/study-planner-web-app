const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const subjectInput = document.getElementById("task-subject");
const filterInput = document.getElementById("filter");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");

let tasks = JSON.parse(localStorage.getItem("studyPlannerTasks") || "[]");

function saveTasks() {
  localStorage.setItem("studyPlannerTasks", JSON.stringify(tasks));
}

function renderTasks() {
  const filter = filterInput.value;
  const visibleTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  taskList.innerHTML = "";

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = task.completed ? "completed" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} complete`);
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const details = document.createElement("div");
    details.className = "task-details";
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    const subject = document.createElement("small");
    subject.textContent = task.subject;
    details.append(title, subject);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((currentTask) => currentTask.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, details, deleteButton);
    taskList.appendChild(item);
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  progressText.textContent = `${completedCount} of ${tasks.length} tasks completed`;
  progressBar.style.width = tasks.length ? `${(completedCount / tasks.length) * 100}%` : "0%";
  emptyMessage.style.display = visibleTasks.length ? "none" : "block";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;

  tasks.unshift({
    id: Date.now(),
    title,
    subject: subjectInput.value,
    completed: false,
  });

  titleInput.value = "";
  saveTasks();
  renderTasks();
});

filterInput.addEventListener("change", renderTasks);
renderTasks();
