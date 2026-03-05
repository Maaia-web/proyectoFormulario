function campoVacio(valor) {
    return valor.trim() === "";
}

function validarEmail(email) {
    let expresion = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
    return expresion.test(email);
}

function esMayorDeEdad(fecha) {

    let hoy = new Date();
    let fechaNacimiento = new Date(fecha);

    // No puede ser futura
    if (fechaNacimiento > hoy) {
        return false;
    }

    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    let mes = hoy.getMonth() - fechaNacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }

    return edad >= 18;
}

function validarFormulario() {

    let nombre = document.getElementById("nombre").value;
    let apellido1 = document.getElementById("apellido1").value;
    let fecha = document.getElementById("fecha").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let password2 = document.getElementById("password2").value;

    let mensaje = document.getElementById("mensajeError");
    mensaje.innerHTML = "";

    // Campos obligatorios
    if (campoVacio(nombre) || campoVacio(apellido1) || campoVacio(fecha) ||
        campoVacio(email) || campoVacio(password) || campoVacio(password2)) {

        mensaje.innerHTML = "Los campos obligatorios no pueden estar vacíos.";
        return;
    }

    // Email válido
    if (!validarEmail(email)) {
        mensaje.innerHTML = "El formato del email no es correcto.";
        return;
    }

    // Mayor de edad y fecha no futura
    if (!esMayorDeEdad(fecha)) {
        mensaje.innerHTML = "Debes ser mayor de edad y la fecha no puede ser futura.";
        return;
    }

    // Longitud contraseña
    if (password.length < 8) {
        mensaje.innerHTML = "La contraseña debe tener al menos 8 caracteres.";
        return;
    }

    // Coincidencia contraseñas
    if (password !== password2) {
        mensaje.innerHTML = "Las contraseñas no coinciden.";
        return;
    }

    alert("Se ha creado correctamente la cuenta de " + nombre + " " + apellido1);

    document.body.style.backgroundColor = "#d4edda";
}