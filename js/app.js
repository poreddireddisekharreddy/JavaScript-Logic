const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons =
document.querySelectorAll("[data-filter]");

let tasks = JSON.parse(
localStorage.getItem("tasks")
) || [];

let currentFilter = "all";

/* Save to Local Storage */

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

/* Render Tasks */

function renderTasks(){

taskList.innerHTML = "";

let filteredTasks = tasks.filter(task => {

if(currentFilter === "active")
return !task.completed;

if(currentFilter === "completed")
return task.completed;

return true;

});

filteredTasks.forEach(task => {

const li = document.createElement("li");

li.dataset.id = task.id;

li.innerHTML = `
<span class="${task.completed ?
'completed' : ''}">
${task.text}
</span>

<div class="actions">

<button class="complete-btn">
✓
</button>

<button class="edit-btn">
Edit
</button>

<button class="delete-btn">
Delete
</button>

</div>
`;

taskList.appendChild(li);

});

}

/* Create Task */

addBtn.addEventListener("click", () => {

const text = taskInput.value.trim();

if(text === "") return;

tasks.push({

id: Date.now(),

text,

completed:false

});

saveTasks();
renderTasks();

taskInput.value = "";

});

/* Event Delegation */

taskList.addEventListener("click", e => {

const li = e.target.closest("li");

if(!li) return;

const id = Number(li.dataset.id);

const task =
tasks.find(t => t.id === id);

/* Complete */

if(
e.target.classList.contains(
"complete-btn"
)
){

task.completed = !task.completed;

saveTasks();
renderTasks();

}

/* Delete */

if(
e.target.classList.contains(
"delete-btn"
)
){

tasks = tasks.filter(
t => t.id !== id
);

saveTasks();
renderTasks();

}

/* Update */

if(
e.target.classList.contains(
"edit-btn"
)
){

const updatedText =
prompt(
"Edit task",
task.text
);

if(updatedText){

task.text = updatedText;

saveTasks();
renderTasks();

}

}

});

/* Filter */

filterButtons.forEach(button => {

button.addEventListener("click", () => {

currentFilter =
button.dataset.filter;

renderTasks();

});

});

/* Initial Load */

renderTasks();