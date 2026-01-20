import "./main-styles.css";
import deleteProjectButton from "./delete-project-button.js";
import addTaskButton from "./add-task-button.js";
import addTask from "./add-task.js";

const buttons = [
  document.getElementById("all-tasks"),
  document.getElementById("today-tasks"),
  document.getElementById("this-week-tasks"),
  document.getElementById("high-priority-tasks"),
];

export default function displayProjects(projectName, projectsCardBody) {
  const mainBody = document.querySelector("#main");
  const taskCardsContainer = document.createElement("div");
  taskCardsContainer.classList.add("task-cards-container");

  let projectInfo = {
    name: projectName,
    id: crypto.randomUUID(),
    tasks: [],
  };

  const project = document.createElement("div");
  project.textContent = projectName;
  project.classList.add("side-bar-item");
  project.id = projectInfo.id;

  project.addEventListener("click", () => {
    mainBody.textContent = "";

    const displayProjectName = document.createElement("p");
    displayProjectName.textContent = projectName;
    displayProjectName.classList.add("project-title");

    mainBody.append(displayProjectName);

    addTaskButton(taskCardsContainer, mainBody, projectInfo);
    addTask(taskCardsContainer, projectInfo, mainBody);

    buttons.forEach((btn) => {
      btn.classList.remove("side-bar-item-smart-sort-clicked");
    });

    document.querySelectorAll(".selected-project-item").forEach((p) => {
      p.classList.remove("selected-project-item");
      p.classList.add("side-bar-item");
    });

    project.classList.add("selected-project-item");
    project.classList.remove("side-bar-item");
  });

  const deleteBtn = deleteProjectButton(project, projectInfo);
  project.append(deleteBtn);
  projectsCardBody.append(project);

  return projectInfo;
}
