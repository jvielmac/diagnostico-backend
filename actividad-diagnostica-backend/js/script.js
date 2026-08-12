let elemRut = document.querySelector("#inputRut");
let elemPassword = document.querySelector("#inputPassword");
let elemForm = document.querySelector("form");
let elemMsgError = document.querySelector("#mensajeError")

function validarRut(rut) {
    let [rutIngresado, verificadorIngresado] = rut.split("-");

    if (verificadorIngresado === "K") {
        verificadorIngresado = 10;
    }
    else {
        verificadorIngresado = parseInt(verificadorIngresado)
    }

    let suma = 0;
    let multiplicador =  2;

    for (let i = rutIngresado.length - 1; i >= 0; i -= 1) {
        suma += multiplicador * parseInt(rutIngresado[i]);
        multiplicador += 1;

        if (multiplicador > 7) {
            multiplicador = 2;
        }
    }

    let verificadorCorrecto = 11 - (suma % 11);

    return verificadorIngresado === verificadorCorrecto;
}

elemForm.onsubmit = event => {
    event.preventDefault();

    let rutValido = validarRut(elemRut.value);
    let passwordValido = (elemPassword.value === "123456");

    if (rutValido && passwordValido) {
        let ventanaBienvenida = window.open("", "", "width=300px;height=300px;");

        ventanaBienvenida.document.body.innerHTML = "<p>Bienvenido Usuario</p>";
    }
    else {
        let msgError = "Rut inválido y password incorrecta";

        if (rutValido) {
            msgError = "Password incorrecta";
        }
        else if (passwordValido) {
            msgError = "Rut inválido";
        }

        elemMsgError.textContent = msgError;
    }
};