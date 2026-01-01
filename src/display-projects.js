import "./main-styles.css";
import deleteProjectButton from "./delete-project-button.js";
import addTaskButton from "./add-task-button.js";
import addTask from "./add-task.js";

export default function displayProjects(projectName, projectsCardBody) {
  const mainBody = document.querySelector("#main");
  const taskCardsContainer = document.createElement("div");
  taskCardsContainer.classList.add("task-cards-container");

  const project = document.createElement("div");
  project.textContent = projectName;
  project.classList.add("side-bar-item");

  let projectInfo = {
    name: projectName,
    id: crypto.randomUUID(),
    tasks: [],
  };

  project.addEventListener("click", () => {
    mainBody.textContent = "";

    addTaskButton(taskCardsContainer, mainBody, projectInfo);
    addTask(taskCardsContainer, projectInfo, mainBody);

    project.classList.add("selected-project-item");
    project.classList.remove("side-bar-item");
  });

  const deleteBtn = deleteProjectButton(project);

  project.append(deleteBtn);
  projectsCardBody.append(project);
}
