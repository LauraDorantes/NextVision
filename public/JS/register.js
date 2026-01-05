const rol = document.getElementById("rol");
const clienteFields = document.getElementById("clienteFields");
const empleadoFields = document.getElementById("empleadoFields");

rol.addEventListener("change", () => {
    if (rol.value === "Cliente") {
        clienteFields.style.display = "block";
        empleadoFields.style.display = "none";
    } 
    else if (rol.value === "Empleado") {
        clienteFields.style.display = "none";
        empleadoFields.style.display = "block";
    }
    else {
        clienteFields.style.display = "none";
        empleadoFields.style.display = "none";
    }
});

// Validación de password
document.getElementById("signupForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let password = "";

    if (rol.value === "Cliente") {
        password = document.getElementById("cliPassword").value;
    } else if (rol.value === "Empleado") {
        password = document.getElementById("empPassword").value;
    }

    if (password.length < 8) {
        alert("La contraseña debe tener al menos 8 caracteres.");
        return;
    }

    alert("Registro enviado correctamente.");
});

document.getElementById("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    let password = "";
    let data = {};

    if (rol.value === "Cliente") {
        password = document.getElementById("cliPassword").value;

        data = {
            rol: "Cliente",
            nombres: document.getElementById("cliNombre").value,
            apellidos: document.getElementById("cliApellidos").value,
            email: document.getElementById("cliUsername").value,
            password: password
        };
    } 
    else if (rol.value === "Empleado") {
        password = document.getElementById("empPassword").value;

        data = {
            rol: "Empleado",
            nombres: document.getElementById("empNombre").value,
            apellidos: document.getElementById("empApellidos").value,
            email: document.getElementById("empUsername").value,
            password: password
        };
    }

    if (password.length < 8) {
        alert("La contraseña debe tener al menos 8 caracteres.");
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        alert(result.message);
        document.getElementById("signupForm").reset();
        clienteFields.style.display = "none";
        empleadoFields.style.display = "none";

    } catch (error) {
        alert("Error al registrar usuario");
        console.error(error);
    }
});
