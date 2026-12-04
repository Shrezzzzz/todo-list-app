const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

// Load saved tasks when the page opens.
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save the current task list in the browser.
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Create the visible task list from the tasks array.
function renderTasks() {
  taskList.innerHTML = "";
  emptyMessage.hidden = tasks.length > 0;

  tasks.forEach(function (task) {
    const listItem = document.createElement("li");
    listItem.className = task.completed ? "task-item completed" : "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark " + task.text + " as completed");
    checkbox.addEventListener("change", function () {
      toggleTask(task.id);
    });

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete " + task.text);
    deleteButton.addEventListener("click", function () {
      deleteTask(task.id);
    });

    listItem.append(checkbox, taskText, deleteButton);
    taskList.appendChild(listItem);
  });
}

// Add a new task using the text from the input field.
function addTask(taskText) {
  tasks.push({
    id: Date.now(),
    text: taskText,
    completed: false
  });

  saveTasks();
  renderTasks();
}

// Switch a task between completed and not completed.
function toggleTask(taskId) {
  tasks = tasks.map(function (task) {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }

    return task;
  });

  saveTasks();
  renderTasks();
}

// Remove the selected task from the list.
function deleteTask(taskId) {
  tasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });

  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();
  if (taskText === "") {
    return;
  }

  addTask(taskText);
  taskInput.value = "";
  taskInput.focus();
});

renderTasks();