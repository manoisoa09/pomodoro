const toggleBtn = document.querySelector('.toogle_btn');
const sideNav = document.querySelector('.side_nav');
const menuIcon = toggleBtn.querySelector('i');

toggleBtn.addEventListener('click', () => {
    sideNav.classList.toggle('active');

    if (sideNav.classList.contains('active')) {
        menuIcon.className = 'fa-solid fa-xmark';
    } else {
        menuIcon.className = 'fa-solid fa-bars';
    }
});


// popup pour l'enregistrement

const openModal = document.querySelector("#open_popup");
const modalPopup = document.querySelector("#popup_modal");

const closeModal = document.querySelector("#close_popup");
const cancelModal = document.querySelector("#cancel_popup");

function openPopup() {
   modalPopup.style.display = 'flex';
}

function closePopup() {
    modalPopup.style.display = 'none';
}

openModal.addEventListener('click', openPopup);
closeModal.addEventListener('click', closePopup);
cancelModal.addEventListener('click', closePopup)


// Enregistrement de task

let tasks = [];

let id = 1;
const form = document.querySelector("#form_popup");

const taskname = document.querySelector("#task_name");
const startTime = document.querySelector("#start_time");
const endTime = document.querySelector("#end_time");
const taskContent = document.querySelector("#tasks_content");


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
        status : 'En attente'
    }


    tasks.push(task);

    displayTask();
    form.reset();

    alert("Tache \t" +  name  + "\t ajouté avec succes!");
});



   function displayTask() {

    if (tasks.length === 0) {
        taskContent.innerHTML = `
            <tr>
                <td colspan="5">Aucune tâche enregistrée</td>
            </tr>`;
    }
    else {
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
    };
}