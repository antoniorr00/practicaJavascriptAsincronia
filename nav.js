//CARGA GENERAL
window.onload = function () {
    cargarNavbar();

    //Solo ejecutar la tabla si estamos en usuarios.html
    if (document.getElementById("tabla-usuarios")) {
        iniciarUsuarios();
    }
};

//NAVBAR
function cargarNavbar() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "nav.html", true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            document.body.insertAdjacentHTML("afterbegin", xhr.responseText);
            marcarNavActivo();
        }
    };

    xhr.send();
}

function marcarNavActivo() {
    const paginaActual = window.location.pathname.split("/").pop();
    const enlaces = document.querySelectorAll(".navbar a");

    enlaces.forEach(enlace => {
        if (enlace.getAttribute("href") === paginaActual) {
            enlace.classList.add("activo");
        }
    });
}