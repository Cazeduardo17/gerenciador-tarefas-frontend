const API = "http://localhost:8080/usuarios";

async function salvarUsuario() {

    const usuario = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value
    };

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    });

    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";

    listarUsuarios();
}

async function listarUsuarios() {

    const resposta = await fetch(API);
    const usuarios = await resposta.json();

    const lista = document.getElementById("listaUsuarios");

    lista.innerHTML = "";

    usuarios.forEach(usuario => {

        lista.innerHTML += `
            <li>
                <span>
                    <strong>${usuario.nome}</strong><br>
                    ${usuario.email}
                </span>

                <button class="btnExcluir"
                    onclick="excluirUsuario(${usuario.id})">
                    Excluir
                </button>
            </li>
        `;
    });
}

async function excluirUsuario(id) {

    if(!confirm("Deseja excluir este usuário?")){
        return;
    }

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    listarUsuarios();
}

listarUsuarios();