const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    const search = document.getElementById("searchInput").value.toLowerCase();

    const filteredTasks = tasks.filter(task => {
        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "pending" && !task.completed) ||
            (currentFilter === "completed" && task.completed);

        return matchesFilter &&
            task.text.toLowerCase().includes(search);
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const info = document.createElement("div");
        info.className = "task-info";

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;

        const priority = document.createElement("span");
        priority.className = "priority " + task.priority;
        priority.textContent = " | " + task.priority + " Priority";

        info.appendChild(text);
        info.appendChild(priority);

        if (task.date) {
            const date = document.createElement("span");
            date.className = "task-date";
            date.textContent = "Due: " + task.date;
            info.appendChild(date);
        }

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            const newText = prompt("Edit your task:", task.text);

            if (newText !== null && newText.trim() !== "") {
                task.text = newText.trim();
                saveTasks();
                displayTasks();
            }
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            displayTasks();
        });

        li.append(checkbox, info, editButton, deleteButton);
        taskList.appendChild(li);
    });

    document.getElementById("totalCount").textContent = tasks.length;

    document.getElementById("completedCount").textContent =
        tasks.filter(task => task.completed).length;

    document.getElementById("pendingCount").textContent =
        tasks.filter(task => !task.completed).length;

    document.getElementById("taskCount").textContent =
        `${filteredTasks.length} tasks shown`;
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (!text) return;

    tasks.push({
        id: Date.now(),
        text: text,
        date: taskDate.value,
        priority: taskPriority.value,
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskPriority.value = "Medium";

    displayTasks();
});

document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        displayTasks();
    });
});

document.getElementById("searchInput").addEventListener("input", displayTasks);

document.getElementById("clearCompleted").addEventListener("click", () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    displayTasks();
});

displayTasks();