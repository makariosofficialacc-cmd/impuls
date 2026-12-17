console.log("apps.js працює")
let tasks = [];
const taskEl = document.querySelector("#task");
const answerEl = document.querySelector("#answer");
const checkEl = document.querySelector("#check");
const hintEl = document.querySelector("#hint");
const resultEl = document.querySelector("#result")
async function loadTasks() {
    const response = await fetch("tasks.json");
    tasks = await response.json();
    taskEl.textContent = tasks[0].text
    console.log(tasks);

}
function checkAnswer(userValue, correct, tolerance) {
    const value = Number(userValue.replace(",","."));
    return Math.abs(value - correct) <= tolerance;
    }
checkEl.addEventListener("click", () => {
    const isCorrect = checkAnswer(answerEl.value, tasks[0].answer, tasks[0].tolerance);
    if (isCorrect) {
        resultEl.textContent = "Правильно";
    }
    else {
        resultEl.textContent = "Поки ні";
    }
});


loadTasks();