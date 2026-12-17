console.log("apps.js працює")
let tasks = [];
async function loadTasks() {
    const response = await fetch("tasks.json");
    tasks = await response.json();
    console.log(tasks);

}

loadTasks();