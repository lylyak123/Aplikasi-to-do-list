function saveTask() {
  localStorage.setItem("dataTask", JSON.stringify(tasks));
}

let tasks = JSON.parse(localStorage.getItem("dataTask")) || [];

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const task = input.value.trim();
  if (task === "") return;

  const date = new Date().toLocaleDateString('id-ID', {
    day: '2-digit', month: 'long', year: 'numeric'
  });

  tasks.push({ text: task, createdAt: date });
  input.value = "";
  saveTask();
  renderTasks();
});

function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    // Tugas dan tanggal
    const content = document.createElement("div");
    content.innerHTML = `<strong> ${task.text}</strong><br><small>Dibuat: ${task.createdAt}</small>`;
    li.appendChild(content);

    // Tombol Edit
    const btnEdit = document.createElement("button");
    btnEdit.textContent = "Edit";
    btnEdit.onclick = () => editTask(index);
    li.appendChild(btnEdit);

    // Tombol Hapus
    const btnHapus = document.createElement("button");
    btnHapus.textContent = "Hapus";
    btnHapus.onclick = () => deleteTask(index);
    li.appendChild(btnHapus);

    list.appendChild(li);
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTask();
  renderTasks();
}

function editTask(index) {
  const newTask = prompt("Edit tugas: ", tasks[index].text);
  if (newTask !== null) {
    const trimmed = newTask.trim();
    if (trimmed !== "") {
      tasks[index].text = trimmed;
      saveTask();
      renderTasks();
    } else {
      alert("Tugas tidak boleh kosong.");
    }
  }
}

renderTasks();