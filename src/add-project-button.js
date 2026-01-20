import displayProjects from "./display-projects";

export default function () {
  console.log("addprojectbutton is happenign.");
  const mainBody = document.querySelector("#main");

  const addProjectButton = document.querySelector("#new-project-button");
  //   addTaskButton.textContent = "+ New Task";
  //   addTaskButton.classList.add("new-task-button");
  //   mainBody.append(addTaskButton);

  const addProjectCard = document.getElementById("add-project-card");
  const projectTitle = document.getElementById("project-title");
  const saveProject = document.getElementById("save-project");
  const cancelProject = document.getElementById("cancel-project");
  const projectsCardBody = document.querySelector("#projects-body");

  console.log("1");
  addProjectButton.addEventListener("click", () => {
    if (!addProjectCard) {
      console.error("#add-task-card isnt happening");
      return;
    }
    console.log("2");

    addProjectCard.style.display = "flex";
    mainBody.classList.add("main-body-grayed");
    document.getElementById("side-bar").classList.add("side-bar-grayed");
  });

  saveProject.onclick = () => {
    console.log("saveProject clicked");

    if (!projectTitle.value.trim()) {
      alert("Please enter a project title");
      return;
    }

    displayProjects(projectTitle.value, projectsCardBody);

    projectTitle.value = "";
    addProjectCard.style.display = "none";

    mainBody.classList.remove("main-body-grayed");
    document.getElementById("side-bar").classList.remove("side-bar-grayed");
  };

  cancelProject.onclick = () => {
    console.log("cancelProject clicked");
    addProjectCard.style.display = "none";
    projectTitle.value = "";
    mainBody.classList.remove("main-body-grayed");
    document.getElementById("side-bar").classList.remove("side-bar-grayed");
  };
}
