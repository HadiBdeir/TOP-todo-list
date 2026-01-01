export default function (taskCardsContainer, projectInfo, mainBody) {
  taskCardsContainer.textContent = "";
  projectInfo.tasks.forEach((task) => {
    console.log("For each is running");

    const taskTitle = document.createElement("h2");
    const taskDescription = document.createElement("p");
    const deleteTask = document.createElement("button");
    deleteTask.textContent = "❌";
    deleteTask.addEventListener("click", () => {
      const index = projectInfo.tasks.indexOf(task);
      if (index > -1) {
        projectInfo.tasks.splice(index, 1);
      }
      taskDiv.remove();
    });

    const taskDiv = document.createElement("div");
    taskTitle.textContent = task.title;
    taskDescription.textContent = task.description;
    taskDiv.classList.add("task-card");

    taskDiv.append(taskTitle, taskDescription, deleteTask);
    taskCardsContainer.append(taskDiv);
    mainBody.append(taskCardsContainer);
  });
}
