
// ================================
// MENU RESPONSIVE
// ================================

const toggleBtn = document.querySelector('.toogle_btn');
const sideNav = document.querySelector('.side_nav');

if (toggleBtn && sideNav) {

    const menuIcon = toggleBtn.querySelector('i');

    toggleBtn.addEventListener('click', () => {

        sideNav.classList.toggle('active');

        if (menuIcon) {
            if (sideNav.classList.contains('active')) {
                menuIcon.className = 'fa-solid fa-xmark';
            } else {
                menuIcon.className = 'fa-solid fa-bars';
            }
        }

    });
}


// ================================
// POPUP
// ================================

const openModal = document.querySelector("#open_popup");
const modalPopup = document.querySelector("#popup_modal");
const closeModal = document.querySelector("#close_popup");
const cancelModal = document.querySelector("#cancel_popup");

function openPopup() {
    if (modalPopup) {
        modalPopup.style.display = 'flex';
    }
}

function closePopup() {
    if (modalPopup) {
        modalPopup.style.display = 'none';
    }
}

if (openModal && modalPopup) {
    openModal.addEventListener('click', openPopup);
}

if (closeModal) {
    closeModal.addEventListener('click', closePopup);
}

if (cancelModal) {
    cancelModal.addEventListener('click', closePopup);
}


// ================================
// GESTION DES TÂCHES
// ================================

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

let id = tasks.length > 0
    ? Math.max(...tasks.map(task => task.id)) + 1
    : 1;

const form = document.querySelector("#form_popup");
const taskname = document.querySelector("#task_name");
const startTime = document.querySelector("#start_time");
const endTime = document.querySelector("#end_time");
const taskContent = document.querySelector("#tasks_content");


// ENREGISTRER UNE TÂCHE

if (form) {

    form.addEventListener('submit', (e) => {

        e.preventDefault();

        const name = taskname.value;
        const start = startTime.value;
        const end = endTime.value;

        const task = {
            id: id++,
            name: name,
            start: start,
            end: end,
            status: 'En attente'
        };

        tasks.push(task);

        saveTasks();

        displayTask();

        form.reset();

        alert("Tâche " + name + " ajoutée avec succès !");

    });

}


// AFFICHER LES TÂCHES

function displayTask() {

    if (!taskContent) return;

    if (tasks.length === 0) {

        taskContent.innerHTML = `
            <tr>
                <td colspan="5">Aucune tâche enregistrée</td>
            </tr>
        `;

    } else {

        taskContent.innerHTML = "";

        tasks.forEach((task) => {

            const row = document.createElement('tr');

            row.innerHTML = `
                <td>${task.name}</td>
                <td>${task.start}</td>
                <td>${task.end}</td>
                <td>${task.status}</td>
                <td>
                    <i class="fas fa-pen edit-task" data-id="${task.id}"></i>
                    <i class="fas fa-trash delete-task" data-id="${task.id}"></i>
                </td>
            `;

            taskContent.appendChild(row);

        });

    }

}


const searchForm = document.querySelector(".search-form");
const searchTask = document.querySelector("#search_task");

function searchTasks() {

    const searchValue = searchTask.value.toLowerCase().trim();

    const filteredTasks = tasks.filter((task) => {

        return (
            task.name.toLowerCase().includes(searchValue) ||
            task.start.includes(searchValue) ||
            task.end.includes(searchValue)
        );

    });

    taskContent.innerHTML = "";

    if (filteredTasks.length === 0) {

        taskContent.innerHTML = `
            <tr>
                <td colspan="5">Aucune tâche trouvée</td>
            </tr>
        `;

        return;
    }

    filteredTasks.forEach((task) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${task.name}</td>
            <td>${task.start}</td>
            <td>${task.end}</td>
            <td>${task.status}</td>
            <td>
                <i class="fas fa-pen edit-task" data-id="${task.id}"></i>
                <i class="fas fa-trash delete-task" data-id="${task.id}"></i>
            </td>
        `;

        taskContent.appendChild(row);

    });

}

if (searchForm && searchTask && taskContent) {

    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
    });

    searchTask.addEventListener("input", searchTasks);

}

// SAUVEGARDER LES TÂCHES

function saveTasks() {

    localStorage.setItem('tasks', JSON.stringify(tasks));

}


// CHARGER LE TABLEAU

if (taskContent) {

    tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    displayTask();

}


// SUPPRIMER UNE TÂCHE

function deleteTask(taskId) {

    tasks = tasks.filter((task) => task.id !== taskId);

    saveTasks();

    displayTask();

}


// ÉVÉNEMENT SUPPRESSION

if (taskContent) {

    taskContent.addEventListener("click", (e) => {

        if (e.target.classList.contains("delete-task")) {

            const taskId = Number(e.target.dataset.id);

            if (confirm("Voulez-vous supprimer cette tâche ?")) {

                deleteTask(taskId);

            }

        }

    });

}


// ================================
// FOCUS MODE
// ================================

const currentName = document.querySelector("#current-name");
const currentDuration = document.querySelector("#current-duration");
const currentStatus = document.querySelector("#current-status");

const chrono = document.querySelector("#chrono");
const playBtn = document.querySelector("#play-btn");
const pauseBtn = document.querySelector("#pause-btn");
const validateBtn = document.querySelector("#validate-btn");

const progressBar = document.querySelector("#progress-bar");
const progressPercent = document.querySelector("#progress-percent");

let currentTask = null;
let focusTask = [...tasks].sort((a, b) => a.id - b.id);

let totalSeconds = 0;
let remainingSeconds = 0;
let timer = null;
let isRunning = false;


// AFFICHER LA PREMIÈRE TÂCHE

if (currentName && chrono) {

    currentTask = focusTask.find(task => task.status !== "Terminée");

    if (currentTask) {

        currentName.textContent = currentTask.name;
        currentStatus.textContent = currentTask.status;

    } else {

        currentName.textContent = "Aucune tâche disponible";

    }

}


// FORMATER LE TEMPS

function formatTime(seconds) {

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0")
    );

}


// DÉMARRER LE CHRONOMÈTRE

function startFocus() {

    if (!currentTask || isRunning || !chrono) return;

    if (totalSeconds === 0) {

        const [startH, startM] = currentTask.start.split(":").map(Number);
        const [endH, endM] = currentTask.end.split(":").map(Number);

        totalSeconds = ((endH * 60 + endM) - (startH * 60 + startM)) * 60;

        if (totalSeconds <= 0) {

            alert("La durée de cette tâche est invalide.");
            return;

        }

        remainingSeconds = totalSeconds;

        if (currentDuration) {
            currentDuration.textContent = formatTime(totalSeconds);
        }

    }

    if (remainingSeconds <= 0) return;

    currentTask.status = "En cours";

    if (currentStatus) {
        currentStatus.textContent = "En cours";
    }

    saveTasks();

    isRunning = true;

    timer = setInterval(() => {

        remainingSeconds--;

        chrono.textContent = formatTime(remainingSeconds);

        const elapsed = totalSeconds - remainingSeconds;
        const percent = (elapsed / totalSeconds) * 100;

        if (progressBar) {
            progressBar.style.width = percent + "%";
        }

        if (progressPercent) {
            progressPercent.textContent = Math.floor(percent) + "%";
        }

        if (remainingSeconds <= 0) {

            clearInterval(timer);
            timer = null;
            isRunning = false;
            remainingSeconds = 0;

            chrono.textContent = "00:00:00";

            alert("Temps écoulé ! Validez votre tâche.");

        }

    }, 1000);

}


// METTRE EN PAUSE

function pauseFocus() {

    if (timer) {

        clearInterval(timer);
        timer = null;

    }

    isRunning = false;

}


// VALIDER LA TÂCHE

function validateTask() {

    if (!currentTask) return;

    clearInterval(timer);
    timer = null;
    isRunning = false;

    const index = tasks.findIndex(task => task.id === currentTask.id);

    if (index === -1) return;

    tasks[index].status = "Terminée";
    currentTask.status = "Terminée";

    saveTasks();

    currentTask = focusTask.find(task => task.status !== "Terminée");

    if (currentTask) {

        currentName.textContent = currentTask.name;
        currentStatus.textContent = currentTask.status;
        currentDuration.textContent = "En attente";

        chrono.textContent = "00:00:00";

        totalSeconds = 0;
        remainingSeconds = 0;

        if (progressBar) progressBar.style.width = "0%";
        if (progressPercent) progressPercent.textContent = "0%";

    } else {

        currentName.textContent = "Toutes les tâches sont terminées";
        currentDuration.textContent = "Terminé";
        currentStatus.textContent = "Terminé";

        chrono.textContent = "00:00:00";

        if (progressBar) progressBar.style.width = "100%";
        if (progressPercent) progressPercent.textContent = "100%";
    }
}


// ÉVÉNEMENTS DES BOUTONS

if (playBtn) {
    playBtn.addEventListener("click", startFocus);
}

if (pauseBtn) {
    pauseBtn.addEventListener("click", pauseFocus);
}

if (validateBtn) {
    validateBtn.addEventListener("click", validateTask);
}


// ================================
// SYNCHRONISATION ENTRE LES PAGES
// ================================

// Actualiser les tâches si localStorage change
// dans un autre onglet.

window.addEventListener("storage", (e) => {

    if (e.key === "tasks" && taskContent) {

        tasks = JSON.parse(e.newValue) || [];

        displayTask();

    }

});
