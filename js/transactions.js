// --- 🌟 transactions.js 🌟 ---
// Este archivo mostrará todas las transacciones que se han hecho
// y se guardan en localStorage de forma dinámica.

// 1️⃣ Buscamos la lista en el HTML donde se mostrarán las transacciones
const list = document.querySelector(".list-group");

// 2️⃣ Obtenemos las transacciones guardadas o un arreglo vacío si no hay ninguna
const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

// 3️⃣ Limpiamos la lista actual para no duplicar elementos
list.innerHTML = "";

// 4️⃣ Si no hay transacciones, mostramos un mensaje agradable
if (transacciones.length === 0) {
  const li = document.createElement("li");
  li.className = "list-group-item text-center";
  li.textContent = "No hay movimientos aún ✨";
  list.appendChild(li);
}

// 5️⃣ Recorremos cada transacción y la agregamos a la lista
transacciones.forEach(function (texto) {
  const li = document.createElement("li");
  li.className = "list-group-item";
  li.textContent = texto; // Aquí aparece algo como "Envío de $500 a John Doe ✨"
  list.appendChild(li);
});
