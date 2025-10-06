let tasks = [
  { id: 1, name: "Préparer le rapport du projet", etat: "En cours" },
  { id: 2, name: "Terminer la page d'accueil du site", etat: "Fait" },
  { id: 3, name: "Envoyer l'email au professeur", etat: "En cours" },
  { id: 4, name: "Corriger les erreurs dans le code", etat: "Fait" },
  { id: 5, name: "Mettre à jour la documentation", etat: "En cours" }
];
let idCounter = tasks.length + 1;


const btnShowForm = document.getElementById("btnShowForm");
const btnCancel = document.getElementById("btnCancel");
const formContainer = document.getElementById("formContainer");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskTableBody = document.getElementById("taskTableBody");


btnShowForm.addEventListener("click", () => {
  formContainer.classList.remove("d-none");
  btnShowForm.classList.add("d-none");
});

btnCancel.addEventListener("click", () => {
  formContainer.classList.add("d-none");
  btnShowForm.classList.remove("d-none");
  taskInput.value = "";
});


taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const taskName = taskInput.value.trim();
  if (!taskName) return;

  const newTask = {
    id: idCounter++,
    name: taskName,
    etat: "En cours",
  };

  tasks.push(newTask);
  renderTable();

 
  taskInput.value = "";
  formContainer.classList.add("d-none");
  btnShowForm.classList.remove("d-none");
});


function renderTable() {
  taskTableBody.innerHTML = "";

  if (tasks.length === 0) {
    taskTableBody.innerHTML = `<tr><td colspan="4" class="text-center text-muted">Aucune tâche pour le moment.</td></tr>`;
    return;
  }

  tasks.forEach((task) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${task.id}</td>
      <td>${task.name}</td>
      <td>
        <span class="badge ${task.etat === "En cours" ? "bg-warning text-dark" : "bg-success"}">${task.etat}</span>
      </td>
      <td>
        <button class="btn btn-sm btn-info text-white" onclick="editTask(${task.id})">Éditer</button>
        <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">Supprimer</button>
        <button class="btn btn-sm btn-secondary" onclick="toggleEtat(${task.id})">Changer état</button>
      </td>
    `;

    taskTableBody.appendChild(tr);
  });
}


function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  renderTable();
}


function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  const newName = prompt("Modifier la tâche :", task.name);
  if (newName && newName.trim() !== "") {
    task.name = newName.trim();
    renderTable();
  }
}


function toggleEtat(id) {
  const task = tasks.find((t) => t.id === id);
  task.etat = task.etat === "En cours" ? "Fait" : "En cours";
  renderTable();
}


renderTable();
