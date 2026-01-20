import { allTasks } from "./all-tasks.js";

const weeksTasksBtn = document.querySelector("#this-week-tasks");

let listenerAdded = false;
export default function weeksTasksClick() {
  if (listenerAdded) return;
  weeksTasksBtn.addEventListener("click", () => {
    const mainBody = document.querySelector("#main");
    mainBody.textContent = "";

    const title = document.createElement("h1");
    title.textContent = "This week";
    title.classList.add("smart-sort-body-title");

    mainBody.append(title);

    const taskCardsContainer = document.createElement("div");
    taskCardsContainer.classList.add("task-cards-container");

    console.log("This week's tasks:");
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

      const startOfWeek = new Date();
      startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
      startOfWeek.setHours(0, 0, 0, 0);

      const endOfWeek = new Date();
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      if (task.date >= startOfWeek && endOfWeek >= task.date) {
        taskDiv.append(taskTitle, taskDescription, taskImportance, deleteTask);
        taskCardsContainer.append(taskDiv);
      }
    });
    mainBody.append(taskCardsContainer);
  });
  listenerAdded = true;
}
