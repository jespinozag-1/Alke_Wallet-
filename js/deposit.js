// Buscamos el formulario
const form = document.querySelector("form");

// Escuchamos cuando se envía el formulario
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Evita que la página se recargue

  // Obtenemos el valor del input
  const input = document.querySelector("#depositAmount");
  const monto = Number(input.value);

  // Validamos que sea un número válido
  if (monto <= 0 || isNaN(monto)) {
    alert("Ingresa un monto válido ❤️");
    return;
  }

  // Obtenemos el saldo actual
  let saldo = Number(localStorage.getItem("saldo"));

  // Sumamos el depósito
  saldo = saldo + monto;

  // Guardamos el nuevo saldo
  localStorage.setItem("saldo", saldo);

  // --- Guardamos la transacción en el historial ---

  const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];
  transacciones.unshift("Depósito de $" + monto);
  localStorage.setItem("transacciones", JSON.stringify(transacciones));

  alert("Depósito realizado con éxito 💖");

  // Limpiamos el input
  input.value = "";
});
