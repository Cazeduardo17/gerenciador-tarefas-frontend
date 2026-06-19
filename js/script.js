const URL = "http://localhost:8080";

// ================= TAREFAS =================
function criarTarefa() {
    fetch("http://localhost:8080/tarefas?usuarioId=" +
        document.getElementById("usuarioId").value +
        "&categoriaId=" +
        document.getElementById("categoriaId").value, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            titulo: document.getElementById("tituloTarefa").value,
            status: document.getElementById("statusTarefa").value
        })
    }).then(() => {
        carregarTarefas();
    });
}

function carregarTarefas() {
    fetch(`${URL}/tarefas`)
        .then(res => res.json())
        .then(data => {
            const body = document.getElementById("tarefasBody");
            body.innerHTML = "";

            data.forEach(t => {
                body.innerHTML += `
                    <tr>
                        <td>${t.id}</td>
                        <td>${t.titulo}</td>
                        <td>${t.status}</td>
                        <td>
                            <button onclick="deletarTarefa(${t.id})">Excluir</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function deletarTarefa(id) {
    fetch(`${URL}/tarefas/${id}`, { method: "DELETE" })
        .then(() => carregarTarefas());
}

// ================= USUÁRIOS =================
function criarUsuario() {
    fetch("http://localhost:8080/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nome: document.getElementById("nomeUsuario").value,
            email: document.getElementById("emailUsuario").value
        })
    }).then(() => {
        carregarUsuarios();
    });
}

function carregarUsuarios() {
    fetch(`${URL}/usuarios`)
        .then(res => res.json())
        .then(data => {
            const body = document.getElementById("usuariosBody");
            body.innerHTML = "";

            data.forEach(u => {
                body.innerHTML += `
                    <tr>
                        <td>${u.id}</td>
                        <td>${u.nome}</td>
                        <td>${u.email}</td>
                        <td>
                            <button onclick="deletarUsuario(${u.id})">Excluir</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function deletarUsuario(id) {
    fetch(`${URL}/usuarios/${id}`, { method: "DELETE" })
        .then(() => carregarUsuarios());
}

// ================= CATEGORIAS =================
function criarCategoria() {
    fetch("http://localhost:8080/categorias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nome: document.getElementById("nomeCategoria").value,
            descricao: document.getElementById("descricaoCategoria").value
        })
    }).then(() => {
        carregarCategorias();
    });
}

function carregarCategorias() {
    fetch(`${URL}/categorias`)
        .then(res => res.json())
        .then(data => {
            const body = document.getElementById("categoriasBody");
            body.innerHTML = "";

            data.forEach(c => {
                body.innerHTML += `
                    <tr>
                        <td>${c.id}</td>
                        <td>${c.nome}</td>
                        <td>${c.descricao || ""}</td>
                        <td>
                            <button onclick="deletarCategoria(${c.id})">Excluir</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function deletarCategoria(id) {
    fetch(`${URL}/categorias/${id}`, { method: "DELETE" })
        .then(() => carregarCategorias());
}

// ================= INICIAL =================
carregarTarefas();
carregarUsuarios();
carregarCategorias();