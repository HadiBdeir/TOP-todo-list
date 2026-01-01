import "./main-styles.css";
import displayProjects from "./display-projects.js";

const todoListApp = document.querySelector("#todo-list-app");

const smartSortBody = document.querySelector("#smart-sort-body");

const sideBar = document.querySelector("#side-bar");
sideBar.classList.add("side-bar");

const allTasks = document.querySelector("#all-tasks");
allTasks.classList.add("side-bar-item-smart-sort");

const todayTasks = document.querySelector("#today-tasks");
todayTasks.classList.add("side-bar-item-smart-sort");

const thisWeekTasks = document.querySelector("#this-week-tasks");
thisWeekTasks.classList.add("side-bar-item-smart-sort");

const highPriorityTasks = document.querySelector("#high-priority-tasks");
highPriorityTasks.classList.add("side-bar-item-smart-sort");

const projectsCardBody = document.querySelector("#projects-body");

const addProjectsButton = document.querySelector("#new-projects-button");
let project;

document.addEventListener("DOMContentLoaded", () => {
  addProjectsButton.addEventListener("click", () => {
    project = prompt("Project Name:");
    console.log(project);
    displayProjects(project, projectsCardBody);
  });
});

const main = document.querySelector("#main");
