/**
 * Initialize form handling: attach submit handler to the task for
 */
function init() {
    const form = document.getElementById("create-task-form");
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const input = event.target.elements["new-task-description"];
        const text = input.value.trim();

        if (text === "") {
            alert("Please enter a task first!");
            return;
        }

        addTask(text);

        input.value = "";
    });

    // Render stored tasks on load
    renderTasks();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}

/**
 * Create a new list item for the given task text and append it to the tasks list.
 * @param {string} taskText - The human-readable task description.
 */
function buildToDo(taskText) {
    const item = document.createElement("li");

    const textNode = document.createElement("span");
    textNode.textContent = taskText;
    item.appendChild(textNode);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.type = "button";
    deleteBtn.addEventListener("click", () => {
        removeTask(taskText);
    });
    item.appendChild(deleteBtn);

    const tasksList = document.getElementById("tasks");
    tasksList.appendChild(item);
}

// Persistence helpers using localStorage
function _getStorage() {
    try {
        if (typeof localStorage !== 'undefined') return localStorage;
    } catch (e) {
        // ignore
    }
    try {
        if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
    } catch (e) {
        // ignore
    }
    // Fallback in-memory storage for non-browser/test environments
    const mem = (() => {
        let store = {};
        return {
            getItem(key) { return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null; },
            setItem(key, value) { store[key] = String(value); }
        };
    })();
    return mem;
}

function getStoredTasks() {
    try {
        const storage = _getStorage();
        const raw = storage.getItem('tasks');
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveStoredTasks(tasks) {
    const storage = _getStorage();
    try {
        storage.setItem('tasks', JSON.stringify(tasks));
    } catch (e) {
        // ignore
    }
}

function addTask(text) {
    const tasks = getStoredTasks();
    tasks.push(text);
    saveStoredTasks(tasks);
    buildToDo(text);
}

function removeTask(text) {
    let tasks = getStoredTasks();
    tasks = tasks.filter(t => t !== text);
    saveStoredTasks(tasks);
    // re-render list
    renderTasks();
}

function renderTasks() {
    const tasksList = document.getElementById('tasks');
    tasksList.innerHTML = '';
    const tasks = getStoredTasks();
    tasks.forEach(t => buildToDo(t));
}