const btnAdd = document.getElementById("btnAdd");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");
const btnTheme = document.getElementById("btnTheme");

//load notes
let notes = JSON.parse(localStorage.getItem("notes_v2")) || [];

//dark mode
let darkMode = localStorage.getItem("darkMode") === "true";
if (darkMode) document.body.classList.add("dark");
updateThemeButton();

//save notes
function saveNotes() {
    localStorage.setItem("notes_v2", JSON.stringify(notes));
}

//render notes
function renderNotes() {
    notesContainer.innerHTML = "";
    const keyword = searchInput.value.toLowerCase().trim();

    //ghim ghi chú lên đầu
    const sortedNotes = [...notes].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    //sắp xếp
    sortedNotes
        .filter(n => n.text.toLowerCase().includes(keyword))
        .forEach(note => {
            const div = document.createElement("div");
            div.className = "note";
            if (note.pinned) div.classList.add("pinned");
            div.style.setProperty("--note-bg", note.color || "#fffa8b");

            div.innerHTML = 
            `<textarea>${note.text}</textarea>
            <button class="delete">X</button>
            <input type="color" class="color-picker" value="${note.color || "#fffa8b"}" />
            <span class="meta">${formatDate(note.updateAt)}</span>`;

            //textarea update
            const textarea = div.querySelector("textarea");
            textarea.addEventListener("input", () => {
                note.text = textarea.value;
                note.updateAt = Date.now();
                saveNotes();
            });

            //delete note
            div.querySelector(".delete").addEventListener("click", () => {
                notes = notes.filter(n => n.id !== note.id);
                saveNotes();
                renderNotes();
            });

            //change color
            div.querySelector(".color-picker").addEventListener("input", e => {
                note.color = e.target.value;
                saveNotes();
                renderNotes();
            });

            //double lick để ghim
            div.addEventListener("dblclick", () => {
                note.pinned = !note.pinned;
                saveNotes();
                renderNotes();
            });

            notesContainer.appendChild(div);
        });
}

function formatDate(timestamp) {
    if (!timestamp) return "";
    const d = new Date(timestamp);
    return d.toLocaleString();
}

//thêm ghi chú mới
btnAdd.addEventListener("click", () => {
    const newNote = {
        id: Date.now(),
        text: "Ghi chú mới...",
        color: "#fffa8b",
        pinned: false,
        createAt: Date.now(),
        updateAt: Date.now()
    };
    notes.push(newNote);
    saveNotes();
    renderNotes();
});

//tìm kiếm ghi chú
searchInput.addEventListener("input", renderNotes);

//dark mode toggle
btnTheme.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    darkMode = document.body.classList.contains("dark");
    localStorage.setItem("darkMode", darkMode);
    updateThemeButton();
});

function updateThemeButton() {
    btnTheme.textContent = darkMode ? "Light mode" : "Dark mode";
}

renderNotes();