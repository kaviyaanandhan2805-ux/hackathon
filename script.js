let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");

  if (input.value === "") return;

  tasks.push({ name: input.value, done: false });
  input.value = "";

  render();
}

function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task";

    const name = document.createElement("span");
    name.innerText = task.name;

    if (task.done) name.classList.add("completed");

    const actions = document.createElement("div");

    const toggleBtn = document.createElement("button");
    toggleBtn.innerText = task.done ? "Undo" : "Done";

    toggleBtn.onclick = () => {
      tasks[index].done = !tasks[index].done;
      render();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      render();
    };

    actions.appendChild(toggleBtn);
    actions.appendChild(deleteBtn);

    div.appendChild(name);
    div.appendChild(actions);

    list.appendChild(div);
  });

  updateProgress();
}

function updateProgress() {
  const completed = tasks.filter(t => t.done).length;
  const total = tasks.length;

  let percent = total === 0 ? 0 : (completed / total) * 100;

  document.getElementById("progressText").innerText =
    percent.toFixed(0) + "% Completed";

  document.getElementById("progressFill").style.width =
    percent + "%";
}