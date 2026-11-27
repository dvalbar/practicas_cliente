// Importaciones nombradas (con llaves)
import { edad, sayHello } from "../src/modules/usuarios.js";

// Párrafo donde va la información
const info = document.getElementById("info");

// Escribir en el párrafo
info.innerHTML = `${sayHello("Pepe")}, tienes ${edad} años.`;

// Importación dinámica al hacer clic
document.getElementById("btn1").addEventListener("click", async function () {
  const modulo = await import("../src/modules/usuarios.js");
  info.innerHTML += `<br><br>Contraseña: ${modulo.default()}`;
});
