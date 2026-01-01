export default function(project) {
  const btn = document.createElement("div");
  btn.classList.add("delete-project-button");
  btn.textContent = "X";
  btn.addEventListener("click", () => {
    project.remove();
  });

  return btn;
}
