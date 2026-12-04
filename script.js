// elementos do html..
const taskForm = document.querySelector("#taskform");
const titleInput = document.querySelector("#title");
const prioritySelect = document.querySelector("#priority");
const taskList = document.querySelector("#tasklist");


let tasks = [];


//função para renderizar as tarefas na tela
function renderTasks() {

    //limpa a lista de tarefas antes de renderizar novamente
    taskList.innerHTML = "";

    tasks.forEach(function (task) {
        const li = document.createElement("li");

        li.classList.add("task-item");

        const title = document.createElement("span");

        title.textContent = task.title;

        const priority = document.createElement("span");

        priority.textContent = "prioridade: " + task.priority;

        li.append(title, priority);

        taskList.appendChild(li);
    });
}



//evento de adicionar tarefa
taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = titleInput.value.trim(); //remove espaços em branco do início e do fim da string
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



