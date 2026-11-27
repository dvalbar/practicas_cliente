export { saluda as sayHello };

/**
 * Función para saludar
 * @param {string} nombre
 * @returns Saludo con el nombre que le hayas pasado
 */
function saluda(nombre) {
  return iniciaSaludo() + "<br>Hola " + nombre;
}

export let edad = 20; // Edad en años

/**
 * Funcion que inicia un saludo
 * @returns Depende de la hora "Buenos días" o "Buenas tardes"
 */
function iniciaSaludo() {
  let fechaHoy = new Date();
  let resultado = "";

  if (fechaHoy.getHours() < 12) {
    resultado = "Buenos días";
  } else {
    resultado = "Buenas tardes";
  }
  return resultado;
}

let password = "aa2#tf@2t6f622!"; // Variable con una contraseña

/**
 * Función que muestra la contraseña
 * @returns Devuelve la variable contraseña
 */
export default function muestraPassword() {
  // La export default no se importa con llaves {}
  return password;
}

// Clase Persona
export class Persona {
    constructor(nombre = "Anónimo", apellido = "Apellido", password = "1234") {
        this.nombre = nombre;
        this.apellido = apellido;
        this.password = password;
    }
}