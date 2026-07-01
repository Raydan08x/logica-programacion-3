function calcularFactorial() {
    let numero = parseInt(document.getElementById("numero").value);
    let resultado = document.getElementById("resultado");

    if (isNaN(numero)) {
        resultado.textContent = "Por favor ingresa un número válido.";
        return;
    }

    if (numero < 0) {
        resultado.textContent = "El factorial no se puede calcular con números negativos.";
        return;
    }

    let factorial = 1;

    for (let i = 1; i <= numero; i++) {
        factorial = factorial * i;
    }

    resultado.textContent = "El factorial de " + numero + " es: " + factorial;
}