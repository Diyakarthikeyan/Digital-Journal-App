
const API_URL = "http://localhost:5000/entries";

let allEntries = [];

// Save journal entry
async function saveEntry() {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !content) {
        alert("Please enter both title and content!");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content })
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message);

        alert("Journal entry saved successfully!");

        document.getElementById("title").value = "";
        document.getElementById("content").value = "";

        await loadEntries();

    } catch (error) {
        alert(error.message);
    }
}

// Load journal entries
async function loadEntries() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Unable to load entries");

        allEntries = await response.json();
        searchEntries();

    } catch (error) {
        console.error(error);
    }
}

// Display journal entries
function displayEntries(entries) {
    const entriesDiv = document.getElementById("entries");
    entriesDiv.innerHTML = "";

    entries.forEach(entry => {
        const div = document.createElement("div");
        div.className = "entry";

        const heading = document.createElement("h3");
        heading.textContent = entry.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = entry.content;

        const date = document.createElement("small");
        date.textContent = new Date(entry.created_at).toLocaleString();

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () =>
            editEntry(entry.id, entry.title, entry.content);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteEntry(entry.id);

        div.append(heading, paragraph, date, editButton, deleteButton);
        entriesDiv.appendChild(div);
    });
}

// Search journal entries
function searchEntries() {
    const searchText = document
        .getElementById("search")
        .value.toLowerCase();

    const filteredEntries = allEntries.filter(entry =>
        entry.title.toLowerCase().includes(searchText) ||
        entry.content.toLowerCase().includes(searchText)
    );

    displayEntries(filteredEntries);
}

// Edit journal entry
async function editEntry(id, oldTitle, oldContent) {
    const title = prompt("Enter new title:", oldTitle);
    if (title === null) return;

    const content = prompt("Enter new content:", oldContent);
    if (content === null) return;

    if (!title.trim() || !content.trim()) {
        alert("Title and content cannot be empty!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: title.trim(),
                content: content.trim()
            })
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message);

        alert("Entry updated successfully!");
        await loadEntries();

    } catch (error) {
        alert(error.message);
    }
}

// Delete journal entry
async function deleteEntry(id) {
    if (!confirm("Are you sure you want to delete this entry?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message);

        alert("Entry deleted successfully!");
        await loadEntries();

    } catch (error) {
        alert(error.message);
    }
}

// Load entries when page opens
loadEntries();
