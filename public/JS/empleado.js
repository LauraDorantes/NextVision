// Protección por rol
if (localStorage.getItem("rol") !== "Empleado") {
    window.location.href = "login.html";
}

// Mostrar saludo
const nombre = localStorage.getItem("nombre");
document.getElementById("saludo").textContent = `Bienvenido, ${nombre}`;

// Logout
document.getElementById("logout").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "login.html";
});
