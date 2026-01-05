console.log("login.js cargado");

document.getElementById("signinForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.querySelector("input[type='text']").value;
    const password = document.querySelector("input[type='password']").value;

    try {
        const response = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message);
            return;
        }

        // Guardar datos de sesión
        localStorage.setItem("rol", result.rol);
        localStorage.setItem("id_usuario", result.id_usuario);
        localStorage.setItem("nombre", result.nombre);

        // Redirección por rol
        if (result.rol === "Cliente") {
            window.location.href = "cliente.html";
        } else {
            window.location.href = "empleado.html";
        }

    } catch (error) {
        alert("Error al iniciar sesión");
        console.error(error);
    }
});
