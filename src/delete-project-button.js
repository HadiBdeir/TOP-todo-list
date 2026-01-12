import { allTasks } from "./all-tasks";

const main = document.getElementById("main");

export default function (project, projectInfo) {
  const btn = document.createElement("div");
  btn.classList.add("delete-project-button");
  btn.textContent = "X";

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    project.remove();
    
    projectInfo.tasks.forEach((task) => {
      const aIndex = allTasks.findIndex((t) => t.id === task.id);
      if (aIndex > -1) allTasks.splice(aIndex, 1);
    });

    if (project.classList.contains("selected-project-item")) {
      main.textContent = "";
    }
  });
  return btn;
}
