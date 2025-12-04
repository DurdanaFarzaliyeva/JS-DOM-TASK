const headerInput = document.getElementById("headerInput");
const bodyInput = document.getElementById("bodyInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const count = document.getElementById("count");

let editMode = false;
let editLi = null;

updateCount();

addBtn.addEventListener("click", () => {
    if (!headerInput.value.trim() || !bodyInput.value.trim()) {
        alert("Header və Body boş ola bilməz!");
        return;
    }

    if (editMode === true) {
        editLi.querySelector(".note-header").textContent = headerInput.value;
        editLi.querySelector(".note-body").textContent = bodyInput.value;

        addBtn.textContent = "Add";
        editMode = false;

        headerInput.value = "";
        bodyInput.value = "";
        return;
    }

    const li = document.createElement("li");
    li.className = "item";

    const headerSpan = document.createElement("span");
    headerSpan.className = "note-header";
    headerSpan.textContent = headerInput.value;

    const bodySpan = document.createElement("span");
    bodySpan.className = "note-body";
    bodySpan.textContent = bodyInput.value;

    li.appendChild(headerSpan);
    li.appendChild(document.createElement("br"));
    li.appendChild(bodySpan);

    const checkBtn = document.createElement("button");
    checkBtn.textContent = "✔️";
    checkBtn.className = "checkBtn";
    li.appendChild(checkBtn);

    checkBtn.addEventListener("click", () => {
        li.classList.toggle("done");
    });
  
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.className = "editBtn";
    li.appendChild(editBtn);

    editBtn.addEventListener("click", () => {
        headerInput.value = headerSpan.textContent;
        bodyInput.value = bodySpan.textContent;

        editMode = true;
        editLi = li;
        addBtn.textContent = "Save";
    });


    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.className = "deleteBtn";
    li.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", () => {
        li.remove();
        updateCount();
    });

    list.appendChild(li);

    headerInput.value = "";
    bodyInput.value = "";

    updateCount();
});

function updateCount() {
    count.textContent = document.getElementsByClassName("item").length;
}
