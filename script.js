const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// numbering update
const updateNumbers = () => {
    const items = document.querySelectorAll("#todoList li");
    items.forEach((li, index) => {
        li.querySelector(".number").innerText = index + 1;
    });
};

// add todo
const addTodo = () => {
    const text = inputBox.value.trim();

    if (text === "") {
        alert("Write something!");
        return;
    }

    createTodo(text);
    saveLocalTodos(text);
    inputBox.value = "";

    updateNumbers();
};
// create UI
const createTodo = (text) => {
    const li = document.createElement("li");

    // checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("checkBox");

    // number
    const number = document.createElement("span");
    number.classList.add("number");

    // text
    const p = document.createElement("p");
    p.innerText = text;

    // delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.classList.add("btn", "deleteBtn");

    li.appendChild(checkbox);
    li.appendChild(number);
    li.appendChild(p);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
};
// click actions
const updateTodo = (e) => {

    // delete
    if (e.target.innerText === "Remove") {
        const li = e.target.parentElement;
        deleteLocalTodos(li);
        li.remove();
        updateNumbers();
    }

    // checkbox strike
    if (e.target.type === "checkbox") {
        const text = e.target.parentElement.querySelector("p");
        text.style.textDecoration = e.target.checked ? "line-through" : "none";
    }
};
// save local
const saveLocalTodos = (todo) => {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
};

// get local
const getLocalTodos = () => {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];

    todos.forEach(todo => {
        createTodo(todo);
    });

    updateNumbers();
};
// delete local
const deleteLocalTodos = (li) => {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];

    const text = li.querySelector("p").innerText;
    const index = todos.indexOf(text);

    if (index > -1) {
        todos.splice(index, 1);
    }

    localStorage.setItem("todos", JSON.stringify(todos));
};
// events
document.addEventListener("DOMContentLoaded", getLocalTodos);
addBtn.addEventListener("click", addTodo);
todoList.addEventListener("click", updateTodo);
