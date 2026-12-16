const addBtn = document.querySelector(".add-task-button");
const inputField = document.querySelector(".task-input");
const dueDateInput = document.querySelector(".due-date-input");
const list = document.querySelector(".task-list");
const emptyMessage = document.querySelector(".empty-task-message");

const storageKey = "todoTasks";
const defaultTasks = [
  { name: "Coaching time", date: "2026-12-15" },
  { name: "Sleep time", date: "2026-12-15" }
];

let tasks;

if (localStorage.getItem(storageKey) === null) {
  tasks = defaultTasks;
  localStorage.setItem(storageKey, JSON.stringify(tasks));
} else {
  tasks = JSON.parse(localStorage.getItem(storageKey));
}

const saveTasks = () => {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
};

const updateEmptyMessage = () => {
  emptyMessage.style.display = tasks.length === 0 ? "block" : "none";
};

const renderTasks = () => {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const taskElement = document.createElement("p");
    taskElement.className = "task";

    const taskMain = document.createElement("span");
    taskMain.className = "task-main";

    const taskName = document.createElement("span");
    taskName.className = "task-name";
    taskName.textContent = task.name;

    const taskDate = document.createElement("span");
    taskDate.className = "task-date";
    taskDate.textContent = task.date;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.index = index;

    taskMain.append(taskName, taskDate);
    taskElement.append(taskMain, deleteButton);
    list.append(taskElement);
  });

  updateEmptyMessage();
};

function addTask() {
  const name = inputField.value.trim();

  if (name === "") {
    return;
  }

  tasks.push({ name, date: dueDateInput.value });
  saveTasks();
  renderTasks();
  inputField.value = "";
  dueDateInput.value = "";
}

addBtn.addEventListener("click", () => {
  addTask();
});

list.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    tasks.splice(Number(event.target.dataset.index), 1);
    saveTasks();
    renderTasks();
  }
});

inputField.addEventListener('keydown', e => {
  if(e.key === "Enter") addTask();
})

renderTasks();
