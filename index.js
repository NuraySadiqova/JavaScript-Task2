let body = document.querySelector("body");

let myInput = document.createElement("input");
myInput.placeholder = "Write Your Todo";

let myBtn = document.createElement("button");
myBtn.textContent = "Add Your Todo";

let myUl = document.createElement("ul");

let editLi = null;

function addTodo() {
    if (myInput.value.trim() === "") {
        alert("Cannot add empty");
        return;
    }

    if (editLi !== null) {
        editLi.firstChild.textContent = myInput.value; // li'nin text-i
        myInput.value = "";
        myBtn.textContent = "Add Your Todo";
        editLi = null;
        return;
    }

    let myLi = document.createElement("li");
    myLi.style.display = "flex";
    myLi.style.alignItems = "center";
    myLi.style.gap = "16px";

    let textSpan = document.createElement("span");
    textSpan.textContent = myInput.value;

    let doneBtn = document.createElement("p");
    doneBtn.innerText = "✅";

    let editBtn = document.createElement("p");
    editBtn.innerText = "✏️";

    let deleteBtn = document.createElement("p");
    deleteBtn.innerText = "🗑️";

    myInput.value = "";
    myLi.append(textSpan, doneBtn, editBtn, deleteBtn);
    myUl.append(myLi);

    doneBtn.addEventListener("click", () => {
        textSpan.style.textDecoration = "line-through";
        textSpan.style.color = "green";
    });

    deleteBtn.addEventListener("click", () => {
        myLi.remove();
    });

    editBtn.addEventListener("click", () => {
        myInput.value = textSpan.textContent;
        myBtn.textContent = "Save";
        editLi = myLi;
    });
}

myBtn.addEventListener("click", addTodo);

body.append(myInput);
body.append(myBtn);
body.append(myUl);
