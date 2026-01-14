// --- 🌟 sendmoney.js 🌟 ---
// Aquí manejaremos (o intentaremos manejar) todo lo relacionado con enviar dinero y contactos
// Usando localStorage para guardar saldo, contactos y transacciones

document.addEventListener("DOMContentLoaded", () => {

  // 1️⃣ Obtenemos los elementos de la página
  const form = document.querySelector("form");
  const contactList = document.querySelector("#contactList");
  const searchInput = document.querySelector("#searchContact");
  const amountInput = document.querySelector("#amount");
  const addContactBtn = document.querySelector(".btn-agregar-contacto");

  // 2️⃣ Inicializamos contactos si no existen en localStorage
  let contactos = JSON.parse(localStorage.getItem("contactos")) || [
    { nombre: "John Doe", cbu: "123456789", alias: "john.doe", banco: "ABC Bank" },
    { nombre: "Jane Smith", cbu: "987654321", alias: "jane.smith", banco: "XYZ Bank" }
  ];

  // 3️⃣ Función para mostrar los contactos en la página
  function mostrarContactos(lista) {
    contactList.innerHTML = ""; // limpiamos la lista
    lista.forEach(contacto => {
      const li = document.createElement("li");
      li.className = "list-group-item";
      li.innerHTML = `<strong>${contacto.nombre}</strong><br>
                      <small>CBU: ${contacto.cbu} · Alias: ${contacto.alias} · Banco: ${contacto.banco}</small>`;
      contactList.appendChild(li);
    });
  }

  // Mostramos los contactos al cargar la página
  mostrarContactos(contactos);

  // 4️⃣ Agregar un nuevo contacto
  addContactBtn.addEventListener("click", () => {
    const nombre = prompt("Ingrese el nombre del contacto:");
    const cbu = prompt("Ingrese el CBU:");
    const alias = prompt("Ingrese el alias:");
    const banco = prompt("Ingrese el banco:");

    if (!nombre || !cbu) {
      alert("Debe ingresar al menos nombre y CBU ✨");
      return;
    }

    // Creamos el objeto contacto y lo agregamos
    const nuevoContacto = { nombre, cbu, alias, banco };
    contactos.push(nuevoContacto);

    // Guardamos en localStorage y actualizamos la lista
    localStorage.setItem("contactos", JSON.stringify(contactos));
    mostrarContactos(contactos);

    alert("Contacto agregado con éxito ✨");
  });

  // 5️⃣ Filtrar contactos por búsqueda
  searchInput.addEventListener("input", () => {
    const filtro = searchInput.value.toLowerCase();
    const filtrados = contactos.filter(c => c.nombre.toLowerCase().includes(filtro) || c.alias.toLowerCase().includes(filtro));
    mostrarContactos(filtrados);
  });

  // 6️⃣ Enviar dinero
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Obtenemos el monto
    const monto = Number(amountInput.value);
    if (monto <= 0 || isNaN(monto)) {
      alert("Ingresa un monto válido ✨");
      return;
    }

    // Obtenemos el saldo actual
    let saldo = Number(localStorage.getItem("saldo")) || 0;

    if (monto > saldo) {
      alert("No tienes saldo suficiente 😢");
      return;
    }

    // Pedimos el destinatario
    const destinatario = prompt("Ingrese el nombre del contacto a quien enviar:");
    if (!destinatario) {
      alert("Debes ingresar un destinatario ✨");
      return;
    }

    // Restamos el monto del saldo y guardamos
    saldo -= monto;
    localStorage.setItem("saldo", saldo);

    // Guardamos la transacción incluyendo destinatario
    const transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];
    transacciones.unshift(`Envío de $${monto} a ${destinatario} ✨`);
    localStorage.setItem("transacciones", JSON.stringify(transacciones));

    alert("Transferencia realizada con éxito ✨");

    // Limpiamos el input
    amountInput.value = "";

    // Actualizamos la lista de contactos para mostrar cambios inmediatos
    mostrarContactos(contactos);
  });

});
