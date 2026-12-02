const form = document.getElementById('task-form');
const inputTitulo = document.getElementById('title');
const selectPrioridade = document.getElementById('priority');
const lista = document.getElementById('taskList');

let tarefas = [
    { id: 1, title: 'Aprender sobre APIs', priority: 'media', done: true },
    { id: 2, title: 'Criar meu portfólio no GitHub', priority: 'media', done: false },
    { id: 3, title: 'Estudar Node.js', priority: 'alta', done: false },
];

function mostrarTarefas() {
    lista.replaceChild();

    tarefas.forEach((tarefa) => {
        const li = document.createElement('li');
        li.textContent = tarefa.title;
        lista.append(li);
    });
}

mostrarTarefas();