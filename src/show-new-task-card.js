export default function () {
    const card = document.createElement("div");
    card.classList.add("task-input-card");

    const titleInput = document.createElement("input");
    titleInput.placeholder = "Title";
    
    const descriptionInput = document.createElement("input");
    descriptionInput.placeholder = "Description";

    const saveBtn = document.createElement("button");
    saveBtn.placeholder = "Save";

    const cancelBtn = document.createElement("button");
    cancelBtn.placeholder = "Cancel";
}