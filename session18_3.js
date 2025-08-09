let items = document.querySelectorAll(".toDoList label input[type='checkbox'] ");
items.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
        if (this.checked) {
            this.parentElement.classList.add("toDoList2");
        } else {
            this.parentElement.classList.remove("toDoList2");
        }
    });
});
let titleInput = document.getElementById("input");
let addBtn = document.getElementById("addBtn");
let toDoList = document.querySelector(".toDoList");

addBtn.addEventListener("click", function () {
    let title = titleInput.value.trim();
    if (title === "") return;

    let label = document.createElement("label");
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", function () {
        if (this.checked) {
            label.classList.add("toDoList2");
        } else {
            label.classList.remove("toDoList2");
        }
    });

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(" " + title));

    // Thêm vào 
    toDoList.appendChild(label);

    // Xóa ô input
    titleInput.value = "";

})