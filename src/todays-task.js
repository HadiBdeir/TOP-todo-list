import { allTasks } from "./all-tasks.js";

const todaysTasksBtn = document.querySelector("#today-tasks");

let listenerAdded = false;
export default function todaysTasksClick() {
  if (listenerAdded) return;
  todaysTasksBtn.addEventListener("click", () => {
    const mainBody = document.querySelector("#main");
    mainBody.textContent = "";

    const taskCardsContainer = document.createElement("div");
    taskCardsContainer.classList.add("task-cards-container");

    const title = document.createElement("h1");
    title.textContent = "Today";
    title.classList.add("smart-sort-body-title");

    mainBody.append(title, taskCardsContainer);

    console.log("Todays tasks:");
    allTasks.forEach((task) => {
      console.log(task.title, task.description);

      const taskTitle = document.createElement("h2");
      const taskDescription = document.createElement("p");
      const taskImportance = document.createElement("div");
      const deleteTask = document.createElement("button");
      deleteTask.textContent = "❌";

      deleteTask.addEventListener("click", () => {
        const pIndex = task.project.tasks.findIndex((t) => t.id === task.id);
        if (pIndex > -1) task.project.tasks.splice(pIndex, 1);

        const aIndex = allTasks.findIndex((t) => t.id === task.id);
        if (aIndex > -1) allTasks.splice(aIndex, 1);

        taskDiv.remove();
      });

      const taskDiv = document.createElement("div");
      taskTitle.textContent = task.title;
      taskDescription.textContent = task.description;
      taskImportance.textContent = task.importance;
      taskDiv.classList.add("task-card");

      if (task.date.toDateString() === new Date().toDateString()) {
        taskDiv.append(taskTitle, taskDescription, taskImportance, deleteTask);
        taskCardsContainer.append(taskDiv);
      }
    });
    mainBody.append(taskCardsContainer);
  });
  listenerAdded = true;
}
