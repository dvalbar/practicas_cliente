export { saluda as sayHello };

/**
 * Función para saludar
 * @param {string} nombre
 * @returns {string} Saludo con el nombre que le hayas pasado
 */
function saluda(nombre) {
  return iniciaSaludo() + "<br>Hola " + nombre;
}

export let edad = 20; // Edad en años

/**
 * Función que inicia un saludo
 * @returns {string} Depende de la hora: Buenos días o Buenas tardes
 */
function iniciaSaludo() {
  const fechaHoy = new Date();
  let resultado = "";

  if (fechaHoy.getHours() < 12) {
    resultado = "Buenos días ";
  } else {
    resultado = "Buenas tardes ";
  }
  return resultado;
}

const password = "aa2#tf@2t6f622!"; // Variable con una contraseña

/**
 * Función que muestra la contraseña
 * @returns {string} Devuelve la variable contraseña
 */
export default function muestraPassword() {
  // La export default no se importa con llaves {}
  return password;
}

// =================================================================================================================================

/**
 * Clase Persona
 */
export class Persona {
  // Variable privada
  #_nombre = "Anónimo";

  // Constructor
  constructor(nombre = "Anónimo", apellido = "Apellido", password = "1234") {
    this.#_nombre = nombre;
    this._apellido = apellido;
    this._password = password;
  }

  // Setter's y Getter's

  // NOMBRE
  get Nombre() {
    return this.#_nombre;
  }

  set Nombre(nuevoNombre) {
    this.#_nombre = nuevoNombre;
  }

  // APELLIDO
  get Apellido() {
    return this._apellido;
  }

  set Apellido(nuevoApellido) {
    this._apellido = nuevoApellido;
  }

  // PASSWORD
  get Password() {
    return this._password;
  }

  set Password(nuevoPassword) {
    this._password = nuevoPassword;
  }

  // Método privado
  #nombreCompleto() {
    return `${this.#_nombre} ${this._apellido}`;
  }

  /**
   * Método estático al que le paso un número indeterminado de usuarios y los ordena por nombre
   * @param {...Persona} arrayUsuarios
   * @returns {Persona[]} Array con las personas ordenadas por nombre
   */
  static ordenarPorNombre(...arrayUsuarios) {
    // Si la longitud de los usuarios es mayor a uno ordena
    if (arrayUsuarios.length > 1) {
      return [...arrayUsuarios].sort((a, b) =>
        a.Nombre.localeCompare(b.Nombre),
      );
    }
    return arrayUsuarios; // Devuelve el array con los nombres ordenados
  }
}

// ==================================================================================================================================

/**
 * Clase que hereda de Persona
 */
export class Gamer extends Persona {
  // Constructor
  constructor(
    nombre = "Anónimo",
    apellido = "Apellido",
    password = "1234",
    game = "GTA VI",
  ) {
    super(nombre, apellido, password);
    this._game = game;
  }

  // Getter de juego
  get Game() {
    return this._game;
  }

  // Setter de juego
  set Game(nuevoGame) {
    this._game = nuevoGame;
  }

  get Nombre() {
    let nombrePadre = super.Nombre;
    return nombrePadre + ". Juego favorito: " + this._game;
  }
}
