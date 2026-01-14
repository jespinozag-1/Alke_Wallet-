// Si no existe un saldo en localStorage, lo creamos con 60000
if (localStorage.getItem("saldo") === null) {
  localStorage.setItem("saldo", 60000);
}

// Obtenemos el saldo desde localStorage
const saldo = localStorage.getItem("saldo");

// Buscamos el h3 donde se muestra el dinero
const saldoElemento = document.querySelector("h3");

// Mostramos el saldo en pantalla
saldoElemento.textContent = "$" + saldo;