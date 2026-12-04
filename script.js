// elementos do html..
const taskForm = document.querySelector("#taskForm");
const titleInput = document.querySelector("#title");
const prioritySelect = document.querySelector("#priority");
const taskList = document.querySelector("#taskList");

const statTotal = document.querySelector("#statTotal");
const statPending = document.querySelector("#statPending");
const statDone = document.querySelector("#statDone");


let tasks = [];


//função para renderizar as tarefas na tela
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function (task) {

        //criando o elemento da tarefa
        const li = document.createElement("li");

        li.classList.add("task-item");

        //verificando se está concluída
        if (task.completed) {
            li.classList.add("completed");

             updateStats();
        }

        //titulo da tarefa
        const title = document.createElement("span");

        title.textContent = task.title;

        //prioridade
        const priority = document.createElement("span");

        priority.textContent = "prioridade: " + task.priority;

        //botão de concluir
        const completeButton = document.createElement("button");

        completeButton.textContent = task.completed
            ? "desfazer"
            : "concluir";

        completeButton.type = "button";
        completeButton.dataset.action = "complete";
        completeButton.dataset.id = task.id;

        //botão de excluir
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "excluir";

        deleteButton.type = "button";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;

        //adicionando elementos À tarefa 
        li.append(title, priority, completeButton, deleteButton);

        //adicioanando a tarefa na lista
        taskList.appendChild(li);
    });

    function toggleTask(id) {
        const task = tasks.find(function (task) {
            return task.id === id;
        });

        if (task) {
            task.completed = !task.completed;
            renderTasks();
        }
    }

    function deleteTask(id) {

        tasks = tasks.filter(function (task) {
            return task.id !== id;
        });

        renderTasks();
    }



    taskList.addEventListener("click", function(event) {

    const button = event.target;

    const action = button.dataset.action;

    const id = Number(button.dataset.id);

    if (action === "complete") {
        toggleTask(id);
    }

    if (action === "delete") {
        deleteTask(id);
    }

});



function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    statTotal.textContent = total;

    statPending.textContent = pending;

    statDone.textContent = completed;

}




    // Evento de adicionar tarefa

    taskForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = titleInput.value.trim();
        const priority = prioritySelect.value;

        if (title === "") {
            return;
        }

        const newTask = {
            id: Date.now(),
            title: title,
            priority: priority,
            completed: false
        };

        tasks.push(newTask);

        renderTasks();

        taskForm.reset();

        titleInput.focus();

    });

}
