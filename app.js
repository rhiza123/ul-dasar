let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const listEl = document.getElementById("task-list");
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getCurrentDate() {
    const now = new Date();
    const day = now.getDate();
    const month = now.getMonth() + 1; // Bulan dimulai dari 0, jadi perlu ditambah 1
    const year = now.getFullYear();
    
    return {
        day: day,
        month: month,
        year: year,
        formatted: `${day}/${month}/${year}`
    };
}

// --- FUNGSI YANG DIUBAH ---
function renderTasks() {
    listEl.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task-item";

        // Membuat kontainer utama untuk tugas (susun secara vertikal)
        const taskContainer = document.createElement("div");
        taskContainer.style.display = "flex";
        taskContainer.style.flexDirection = "column";
        taskContainer.style.width = "100%";

        // 1. Elemen Input Tugas
        const inputTask = document.createElement("input");
        inputTask.type = "text";
        inputTask.value = task.text;
        inputTask.readOnly = true; 
        inputTask.className = "task-text-input";
        
        // 2. Elemen Tanggal (diposisikan di bawah input)
        const dateDisplay = document.createElement("span");
        dateDisplay.style.fontSize = "0.8em";
        dateDisplay.style.color = "#666";
        dateDisplay.style.marginTop = "4px"; // Jarak kecil dari teks di atasnya
        dateDisplay.style.display = "block"; // Memastikan berada di baris baru
        dateDisplay.style.textAlign = "left"; // Rata kiri
        dateDisplay.textContent = task.date ? task.date.formatted : getCurrentDate().formatted;
        
        // 3. Kontainer untuk Tombol (tetap di paling bawah)
        const buttonContainer = document.createElement("div");
        buttonContainer.style.display = "flex";
        buttonContainer.style.justifyContent = "flex-end";
        buttonContainer.style.marginTop = "8px"; // Jarak dari elemen di atasnya (tanggal)
        
        // Tombol Edit
        const btnEdit = document.createElement("button");
        btnEdit.textContent = "Edit";
        btnEdit.className = "btn-edit";

        // Tombol Hapus
        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Hapus";
        btnDelete.className = "btn-delete";
        btnDelete.onclick = ()=>{
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        }

        const btnGroup = document.createElement("div");
        btnGroup.className = "btn-group";
        btnGroup.appendChild(btnEdit);
        btnGroup.appendChild(btnDelete);
        
        buttonContainer.appendChild(btnGroup);
        
        // Susun elemen-elemen ke dalam kontainer utama
        taskContainer.appendChild(inputTask);       // Elemen pertama (paling atas)
        taskContainer.appendChild(dateDisplay);     // Elemen kedua (di bawah teks)
        taskContainer.appendChild(buttonContainer); // Elemen ketiga (paling bawah)
        
        li.appendChild(taskContainer);

        // Event Listener untuk Edit
        btnEdit.addEventListener("click", () => {
            const newTask = prompt("Edit tugas:", task.text); 
            if (newTask !== null) { 
                const trimmedTask = newTask.trim();
                if (trimmedTask !== "") { 
                    tasks[index].text = trimmedTask;
                    saveTasks();
                    renderTasks(); 
                } else {
                    alert("Tugas tidak boleh kosong!");
                }
            }
        });
        
        listEl.appendChild(li);
    });
}

// --- Bagian kode lainnya tidak berubah ---

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const task = input.value.trim();
    if (task) {
        tasks.push({
            text: task,
            date: getCurrentDate()
        });
        saveTasks();
        input.value = "";
        renderTasks();
    } else {
        alert("Tugas tidak boleh kosong.");
    }
});

function clearTasks() {
    if (confirm("Yakin mau hapus semua tugas?")) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
}

const btnClear = document.getElementById("clear-tasks-btn");
if (btnClear) {
    btnClear.addEventListener("click", clearTasks);
}

// Kompatibilitas untuk data versi lama (jika ada)
if (tasks.length > 0 && typeof tasks[0] === 'string') {
    tasks = tasks.map(taskText => ({
        text: taskText,
        date: getCurrentDate()
    }));
    saveTasks();
}

renderTasks();