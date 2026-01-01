import addTask from "./add-task.js";

export default function (taskCardsContainer, mainBody, projectInfo) {
  const addTaskButton = document.createElement("div");
  addTaskButton.textContent = "+ New Task";
  addTaskButton.classList.add("new-task-button");
  mainBody.append(addTaskButton);

  addTaskButton.addEventListener("click", () => {
    const newTaskName = prompt("Task name:");
    const newTaskDescription = prompt("Task description:");

    const newTask = {
      title: newTaskName,
      description: newTaskDescription,
      id: crypto.randomUUID(),
    };

    projectInfo.tasks.push(newTask);
    console.log("Project Info", projectInfo.tasks);

    addTask(taskCardsContainer, projectInfo, mainBody);
  });
}
