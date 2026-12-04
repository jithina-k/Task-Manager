
import { toggleTask, getTasks, deleteTask, editTask } from "./taskService.js";

export function displayTasks(tasks) {
    const taskList = document.getElementById("taskList");

    // Get statistics elements
    const totalCount = document.getElementById("totalCount");
    const completedCount = document.getElementById("completedCount");
    const pendingCount = document.getElementById("pendingCount");

    // Calculate task statistics
    totalCount.textContent = tasks.length;

    completedCount.textContent = tasks.filter(
        task => task.completed === true
    ).length;

    pendingCount.textContent = tasks.filter(
        task => task.completed === false
    ).length;

    // Display tasks
    taskList.innerHTML = "";
    
    if (tasks.length === 0) {
    taskList.textContent = "No tasks available. Add your first task!";
    return;
}

    tasks.forEach(task => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.title;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        // Complete / Undo button
        const button = document.createElement("button");
        button.textContent = task.completed ? "Undo" : "Complete";

        button.addEventListener("click", () => {
            toggleTask(task.id);
            displayTasks(getTasks());
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
            displayTasks(getTasks());
        });
        // Edit button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    editButton.addEventListener("click", () => {
    const newTitle = prompt("Edit your task:", task.title);

    if (newTitle === null) {
        return;
    }

    if (newTitle.trim() === "") {
        alert("Task title cannot be empty");
        return;
    }

    editTask(task.id, newTitle.trim());
    displayTasks(getTasks());
});

        li.appendChild(span);
        li.appendChild(button);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}
