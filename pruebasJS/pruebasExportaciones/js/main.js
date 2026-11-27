// Importaciones nombradas (con llaves)
import { Persona, edad, sayHello } from "../src/modules/usuarios.js";

// Párrafo donde va la información
const info = document.getElementById("info");

// Escribir en el párrafo
info.innerHTML = `${sayHello("Pepe")}, tienes ${edad} años.`;

// Importación dinámica al hacer clic
document.getElementById("btn1").addEventListener("click", async function () {
  const modulo = await import("../src/modules/usuarios.js");
  info.innerHTML += `<br><br>Contraseña: ${modulo.default()}`;
  console.log(window);
});

let persona1 = new Persona("Pepe", "Viyuela");
let persona2 = new Persona();
let persona3 = new Persona("David", undefined, "jdkshdjhsdhjs");

info.innerHTML = "Usuario: " + persona1.nombre + " " + persona1.apellido + " con Contraseña: " + persona1.password;
info.innerHTML += "<br>Usuario: " + persona2.nombre + " " + persona2.apellido + " con Contraseña: " + persona2.password;
info.innerHTML += "<br>Usuario: " + persona3.nombre + " " + persona3.apellido + " con Contraseña: " + persona3.password;