const form = document.getElementById('taskForm');
const inputTitulo = document.getElementById('title');
const selectPrioridade = document.getElementById('priority');
const lista = document.getElementById('taskList');

const nomesPrioridade = { baixa: 'Baixa', media: 'Média', alta: 'Alta' };

const iconeCheck = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';

const iconeLixeira = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';


let tarefas = [
    { id: 1, title: 'Aprender sobre APIs', description: 'Estudar e fazer um projeto prático.', priority: 'media', done: true },
    { id: 2, title: 'Criar meu portfólio no GitHub', description: 'Compartilhar meus projetos.', priority: 'media', done: false },
    { id: 3, title: 'Estudar Node.js', description: 'Aprender o básico do backend.', priority: 'alta', done: false },
];


function mostrarTarefas() {
    lista.replaceChildren();

    tarefas.forEach((tarefa) => {
        // 1. o cartão
        const li = document.createElement('li');
        li.classList.add('task');
        if (tarefa.done) {
            li.classList.add('done');
        }

        // 2. o botão de check
        const botaoCheck = document.createElement('button');
        botaoCheck.classList.add('check');
        botaoCheck.innerHTML = iconeCheck;

        // 3. título e descrição
        const info = document.createElement('div');
        info.classList.add('task-info');

        const titulo = document.createElement('div');
        titulo.classList.add('task-title');
        titulo.textContent = tarefa.title;

        const descricao = document.createElement('div');
        descricao.classList.add('task-desc');
        descricao.textContent = tarefa.description;

        info.append(titulo, descricao);

        // 4. o selo (badge)
        const selo = document.createElement('span');
        selo.classList.add('badge');
        if (tarefa.done) {
            selo.classList.add('concluida');
            selo.textContent = 'Concluída';
        } else {
            selo.classList.add(tarefa.priority);
            selo.textContent = nomesPrioridade[tarefa.priority];
        }

        // 5. o botão de excluir
        const botaoExcluir = document.createElement('button');
        botaoExcluir.classList.add('del');
        botaoExcluir.innerHTML = iconeLixeira;

        // 6. montar tudo dentro do cartão
        li.append(botaoCheck, info, selo, botaoExcluir);
        lista.append(li);
    });
}