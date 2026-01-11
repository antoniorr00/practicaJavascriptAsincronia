// ---------- DATOS ----------
const usuarios = [
    { nombre: "Juanito", apellidos: "Gómez Ruiz", email: "juanito@gmail.com", telefono: "000000000", sexo: "Hombre" },
    { nombre: "Juan", apellidos: "López Mojica", email: "juan@gmail.com", telefono: "111111111", sexo: "Hombre" },
    { nombre: "Pepito", apellidos: "Pérez García", email: "pepito@gmail.com", telefono: "222222222", sexo: "Hombre" },
    { nombre: "Maribel", apellidos: "Espinosa Soler", email: "maribel@gmail.com", telefono: "333333333", sexo: "Mujer" },
    { nombre: "Anastasia", apellidos: "Pérez Rodríguez", email: "anastasia@gmail.com", telefono: "444444444", sexo: "Mujer" }
];

let usuarioEditando = null;

// ---------- USUARIOS ----------
function iniciarUsuarios() {
    const tabla = document.getElementById("tabla-usuarios");
    const filtro = document.getElementById("filtro");
    const form = document.getElementById("formEditar");

    function mostrarUsuarios(lista) {
        tabla.innerHTML = "";

        lista.forEach(usuario => {
            const fila = document.createElement("tr");
            const acciones = document.createElement("td");

            const borrar = document.createElement("button");
            borrar.textContent = "Borrar elemento";
            borrar.onclick = () => {
                usuarios.splice(usuarios.indexOf(usuario), 1);
                mostrarUsuarios(usuarios);
            };

            const editar = document.createElement("button");
            editar.textContent = "Modificar elemento";
            editar.onclick = () => editarUsuario(usuario);

            acciones.append(borrar, editar);
            fila.appendChild(acciones);

            ["nombre", "apellidos", "email", "telefono", "sexo"].forEach(campo => {
                const td = document.createElement("td");
                td.textContent = usuario[campo];
                fila.appendChild(td);
            });

            tabla.appendChild(fila);
        });
    }

    function editarUsuario(usuario) {
        usuarioEditando = usuario;

        document.getElementById("nombre").value = usuario.nombre;
        document.getElementById("apellidos").value = usuario.apellidos;
        document.getElementById("email").value = usuario.email;
        document.getElementById("telefono").value = usuario.telefono;
        document.getElementById("sexo").value = usuario.sexo;

        form.style.display = "block";
    }

    document.getElementById("guardar").onclick = function () {
        usuarioEditando.nombre = nombre.value;
        usuarioEditando.apellidos = apellidos.value;
        usuarioEditando.email = email.value;
        usuarioEditando.telefono = telefono.value;
        usuarioEditando.sexo = sexo.value;

        mostrarUsuarios(usuarios);
        form.style.display = "none";
        usuarioEditando = null;
    };

    filtro.addEventListener("input", function () {
        const texto = filtro.value.toLowerCase();

        if (texto.length < 3) {
            mostrarUsuarios(usuarios);
            return;
        }

        mostrarUsuarios(
            usuarios.filter(u =>
                u.nombre.toLowerCase().includes(texto) ||
                u.apellidos.toLowerCase().includes(texto)
            )
        );
    });

    mostrarUsuarios(usuarios);
}