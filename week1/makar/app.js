console.log("apps.js працює")
let tasks = [];
const taskEl = document.querySelector("#task");
const asnwerEl = document.querySelector("#answer");
const checkEl = document.querySelector("#check");
const hintEl = document.querySelector("#hint");
async function loadTasks() {
    const response = await fetch("tasks.json");
    tasks = await response.json();
    taskEl.textContent = tasks[0].text
    console.log(tasks);

}

loadTasks();