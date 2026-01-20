document.addEventListener("DOMContentLoaded", () => {

  const buttons = document.querySelectorAll(
    "#all-tasks, #today-tasks, #this-week-tasks, #high-priority-tasks"
  );

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((btn) => {
        btn.classList.remove("side-bar-item-smart-sort-clicked");
      });
      btn.classList.add("side-bar-item-smart-sort-clicked");

      document.querySelectorAll(".selected-project-item").forEach((project) => {
        project.classList.remove("selected-project-item");
        project.classList.add("side-bar-item");
      });
    });
  });
});
