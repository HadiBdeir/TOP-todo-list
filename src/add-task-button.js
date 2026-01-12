import addTask from "./add-task.js";
import { allTasks } from "./all-tasks";

export default function (taskCardsContainer, mainBody, projectInfo) {
  const addTaskButton = document.createElement("div");
  addTaskButton.textContent = "+ New Task";
  addTaskButton.classList.add("new-task-button");
  mainBody.append(addTaskButton);

  const addTaskCard = document.getElementById("add-task-card");
  const taskTitle = document.getElementById("task-title");
  const taskDesc = document.getElementById("task-desc");
  const saveTask = document.getElementById("save-task");
  const cancelTask = document.getElementById("cancel-task");
  let taskImportance = "casual";

  let importanceInput = document.querySelectorAll('input[name="importance"]');

  importanceInput.forEach((radio) => {
    radio.addEventListener("change", () => {
      taskImportance = radio.value;
      console.log(taskImportance);
      console.log("Hey", importanceInput);
    });
  });

  addTaskButton.addEventListener("click", () => {
    if (!addTaskCard) {
      console.error("#add-task-card isnt happening");
      return;
    }

    addTaskCard.style.display = "flex";
    mainBody.classList.add("main-body-grayed");
    document.getElementById("side-bar").classList.add("side-bar-grayed");
  });

  saveTask.onclick = () => {
    const newTask = {
      title: taskTitle.value,
      description: taskDesc.value,
      id: crypto.randomUUID(),
      project: projectInfo,
      projectID: projectInfo.id,
      importance: taskImportance,

      date: new Date(),
    };

    projectInfo.tasks.push(newTask);
    allTasks.push(newTask);
    // localStorage.setItem("allTasks", JSON.stringify(allTasks));

    addTask(taskCardsContainer, projectInfo, mainBody);

    taskTitle.value = "";
    taskDesc.value = "";
    importanceInput = "";
    document.getElementById("casual").checked = true;
    taskImportance = "casual";
    addTaskCard.style.display = "none";

    mainBody.classList.remove("main-body-grayed");
    document.getElementById("side-bar").classList.remove("side-bar-grayed");
  };

  cancelTask.onclick = () => {
    addTaskCard.style.display = "none";
    taskTitle.value = "";
    taskDesc.value = "";
    document.getElementById("casual").checked = true;
    taskImportance = "casual";
    mainBody.classList.remove("main-body-grayed");
    document.getElementById("side-bar").classList.remove("side-bar-grayed");
  };
}
