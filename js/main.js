import { addTask, getTasks } from "./taskService.js";
import { displayTasks } from "./ui.js";
import { getDailyQuote } from "./quoteService.js";

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");

addTaskButton.addEventListener("click", () => {
    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task");
        return;
    }

    addTask(title);

    displayTasks(getTasks());

    console.log(getTasks());

    taskInput.value = "";
});

// Display tasks when the page loads
displayTasks(getTasks());

const filterButtons = document.querySelectorAll(".filterButton");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        let filteredTasks = getTasks();

        if (filter === "completed") {
            filteredTasks = getTasks().filter(task => task.completed);
        }
        else if (filter === "pending") {
            filteredTasks = getTasks().filter(task => !task.completed);
        }

        displayTasks(filteredTasks);
    });
});

async function displayDailyQuote() {
    const quoteText = document.getElementById("quoteText");
    const quoteAuthor = document.getElementById("quoteAuthor");

    quoteText.textContent = "Loading quote...";
    quoteAuthor.textContent = "";

    try {
        const quote = await getDailyQuote();

        quoteText.textContent = `"${quote.quote}"`;
        quoteAuthor.textContent = `— ${quote.author}`;
    }
    catch (error) {
        quoteText.textContent = "Unable to load quote. Please try again.";
        quoteAuthor.textContent = "";
    }
}


displayDailyQuote();

const newQuoteButton = document.getElementById("newQuoteButton");

newQuoteButton.addEventListener("click", () => {
    displayDailyQuote();
});

