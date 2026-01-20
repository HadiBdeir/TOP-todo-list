// export const allTasks = JSON.parse(localStorage.getItem("allTasks")) || [];
export const allTasks = [];

const allTasksBtn = document.querySelector("#all-tasks");

let listenerAdded = false;
export default function allTasksClick() {
  if (listenerAdded) return;
  allTasksBtn.addEventListener("click", () => {
    const mainBody = document.querySelector("#main");
    mainBody.textContent = "";

    const taskCardsContainer = document.createElement("div");
    taskCardsContainer.classList.add("task-cards-container");

    const title = document.createElement("h1");
    title.textContent = "All";
    title.classList.add("smart-sort-body-title");

    mainBody.append(title, taskCardsContainer);

    console.log("All tasks:");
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

      taskDiv.append(taskTitle, taskDescription, taskImportance, deleteTask);
      taskCardsContainer.append(taskDiv);
    });
    mainBody.append(taskCardsContainer);
  });
  listenerAdded = true;
}
