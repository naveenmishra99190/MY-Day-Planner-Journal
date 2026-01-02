// ===============================
// TASK MANAGER
// ===============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filterType = "all";

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("filterAll").textContent = total;
    document.getElementById("filterCompleted").textContent = completed;
    document.getElementById("filterPending").textContent = pending;

    document.getElementById("clearAllBtn").classList.toggle("hidden", total === 0);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return;

    tasks.push({
        id: Date.now(),
        text: taskText,
        completed: false
    });

    input.value = "";
    saveTasks();
    renderTasks();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    task.completed = !task.completed;

    saveTasks();
    renderTasks();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newText = prompt("Edit your task:", task.text);

    if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function clearAllTasks() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
}

function filterTasks(type) {
    filterType = type;
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelector(`.filter-btn.${type !== "all" ? type : ""}`).classList.add("active");

    renderTasks();
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        addTask();
    }
}

function renderTasks() {
    const container = document.getElementById("taskList");
    container.innerHTML = "";

    if (tasks.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <img src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=300&h=200&fit=crop" alt="Empty">
                <p>No tasks yet. Add one to get started!</p>
            </div>`;
        updateStats();
        return;
    }

    let filteredTasks = tasks;
    if (filterType === "completed") filteredTasks = tasks.filter(t => t.completed);
    if (filterType === "pending") filteredTasks = tasks.filter(t => !t.completed);

    filteredTasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task-item" + (task.completed ? " completed" : "");

        div.innerHTML = `
            <div class="checkbox ${task.completed ? "checked" : ""}" onclick="toggleTask(${task.id})">
                ${task.completed ? "✓" : ""}
            </div>
            <div class="task-text ${task.completed ? "completed" : ""}">
                ${task.text}
            </div>
            <div class="task-actions">
                <button class="icon-btn edit" onclick="editTask(${task.id})">✏️</button>
                <button class="icon-btn delete" onclick="deleteTask(${task.id})">🗑️</button>
            </div>
        `;

        container.appendChild(div);
    });

    updateStats();
}

// ===============================
// JOURNAL SECTION
// ===============================

let journals = JSON.parse(localStorage.getItem("journals")) || {};

function updateCharCount() {
    const text = document.getElementById("journalText").value;
    document.getElementById("charCount").textContent = `${text.length} characters`;
}

function saveJournal() {
    const date = document.getElementById("journalDate").value;
    const text = document.getElementById("journalText").value.trim();

    if (!date) {
        alert("Please select a date.");
        return;
    }
    if (!text) {
        alert("Please write something before saving.");
        return;
    }

    journals[date] = text;

    localStorage.setItem("journals", JSON.stringify(journals));

    renderJournalEntries();
    updateJournalCount();

    alert("Journal entry saved!");
}

function toggleJournalEntries() {
    const entriesDiv = document.getElementById("journalEntries");
    const icon = document.getElementById("toggleIcon");

    entriesDiv.classList.toggle("hidden");
    icon.textContent = entriesDiv.classList.contains("hidden") ? "▼" : "▲";
}

function renderJournalEntries() {
    const container = document.getElementById("journalEntries");
    container.innerHTML = "";

    const dates = Object.keys(journals);

    if (dates.length === 0) {
        container.innerHTML = `
        <div class="empty-state">
            <img src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=300&h=200&fit=crop" alt="Empty">
            <p>No journal entries yet.</p>
        </div>`;
        return;
    }

    dates.sort().reverse().forEach(date => {
        const entryDiv = document.createElement("div");
        entryDiv.className = "journal-entry";

        entryDiv.innerHTML = `
            <div class="journal-header">
                <span class="journal-date">${date}</span>
            </div>
            <div class="journal-content">
                ${journals[date]}
            </div>
        `;

        container.appendChild(entryDiv);
    });
}

function updateJournalCount() {
    document.getElementById("entryCount").textContent = Object.keys(journals).length;
}

// ===============================
// INITIALIZE PAGE
// ===============================

renderTasks();
renderJournalEntries();
updateJournalCount();
