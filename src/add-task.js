import { allTasks } from "./all-tasks";

export default function (taskCardsContainer, projectInfo, mainBody) {
  taskCardsContainer.textContent = "";
  projectInfo.tasks.forEach((task) => {
    console.log("For each is running");

    // task.projectID = projectInfo.id;
    // console.log(task.projectID);

    const taskTitle = document.createElement("h2");
    const taskDescription = document.createElement("p");
    const taskImportance = document.createElement("div");
    const deleteTask = document.createElement("button");
    deleteTask.textContent = "❌";

    deleteTask.addEventListener("click", () => {
      projectInfo.tasks = projectInfo.tasks.filter((t) => t.id !== task.id);
      const index = allTasks.findIndex((t) => t.id === task.id);
      if (index > -1) {
        allTasks.splice(index, 1);
      }
      taskDiv.remove();
    });

    const taskDiv = document.createElement("div");
    taskTitle.textContent = task.title;
    taskDescription.textContent = task.description;
    taskImportance.textContent = task.importance;
    taskDiv.classList.add("task-card");

    taskDiv.append(taskTitle, taskDescription, taskImportance, deleteTask);
    taskCardsContainer.append(taskDiv);
    mainBody.append(taskCardsContainer);
  });
}
