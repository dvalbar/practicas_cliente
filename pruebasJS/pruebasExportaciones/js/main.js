// Importaciones nombradas (con llaves)
import { Persona, Gamer, edad, sayHello } from "../src/modules/usuarios.js";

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

const persona1 = new Persona("Pepe", "Viyuela");

persona1.Nombre = "Pepito"; // Llama al set Nombre(nuevoNombre)

const persona2 = new Persona("Zahara");
const persona3 = new Persona("David", undefined, "jdkshdjhsdhjs");
const persona4 = new Persona("Iron Man");
const persona5 = new Persona("Hulk");
const persona6 = new Persona("Capitán", "América");

info.innerHTML += `<br>Usuario: ${persona1.Nombre} ${persona1._apellido} con Contraseña: ${persona1._password}`;
info.innerHTML += `<br>Usuario: ${persona2.Nombre} ${persona2._apellido} con Contraseña: ${persona2._password}`;
info.innerHTML += `<br>Usuario: ${persona3.Nombre} ${persona3._apellido} con Contraseña: ${persona3._password}`;

const orden = Persona.ordenarPorNombre(
  persona1,
  persona2,
  persona3,
  persona4,
  persona5,
  persona6,
);

console.dir(orden);

let gamer1 = new Gamer("Auron", "Play", "1234", "FFVII");

console.log(gamer1);
info.innerHTML += `<br><br>Gamer: ${gamer1.Nombre} ${gamer1._apellido} con Contraseña: ${gamer1._password}`;
