const info = document.getElementById("info"); // Parrafo con info

const listaColores = document.getElementById("colores");

const textoArea = document.getElementById("texto");

info.innerHTML = `Número de formularios en la APP: ${document.forms.length}`;

for (let elemRadio of document.getElementsByName("edades")) {
  elemRadio.addEventListener("change", checkRadioEdades);

  if (elemRadio.checked) {
    info.innerHTML = `Valor del radio pulsado ${elemRadio.value}`;
  }
}

document.getElementById("aForm1").onclick = function () {
  const primerForm = document.getElementById("form1");

  primerForm.elements[0].value = "Campo deshabilitado";
  primerForm.elements[0].disabled = true;

  // console.log("Número de elementos del primer formulario: " + primerForm.elements.length);

  // const segundoForm = document.forms[1];
  // console.log("Número de elementos del segundo formulario: " + segundoForm.elements.length);

  console.log(primerForm.elements[0].value); // Usuario introducido
};

function checkRadioEdades(e) {
  for (let elemRadio of document.getElementsByName("edades")) {
    if (elemRadio.checked) {
      info.innerHTML = `Valor del radio pulsado ${elemRadio.value}`;
      return;
    }
  }
}

// let paisesLi = document.getElementById("paises").getElementsByTagName("li");

// for (let pais of paisesLi) {
//   pais.addEventListener("click", pulsaPais);
// }

// function pulsaPais(e) {
//   if (e.target.parentNode.getElementsByTagName("li").length == 1) {
//     e.target.parentNode.remove();
//   } else {
//     e.target.remove();
//   }
// }

listaColores.addEventListener("change", function (e) {
  info.innerHTML = "Color de fondo: " + this.value;
  document.body.style.backgroundColor = this.value;

  // console.log(this.selectedIndex); // Opcion seleccionada
  // console.dir(this.options); // Array de options
  // console.dir(this.options[this.selectedIndex]); // Option seleccionado
  // console.dir(this.options[this.selectedIndex].text); // Texto del option

  console.dir(this.selectedOptions);
});

textoArea.addEventListener("input", function (e) {
  if (
    this.value.charAt(this.value.length - 1) == "e" ||
    this.value.charAt(this.value.length - 1) == "E"
  ) {
    this.value = this.value.substring(0, this.value.length - 1);
  }
});

const volumen = document.getElementById("volumen");
const nivel = document.getElementById("nivel");

volumen.addEventListener("input", () => {
  nivel.textContent = volumen.value;
});

volumen.value = 50; // valor inicial
nivel.textContent = volumen.value;

const login = document.getElementById("login");

login.focus(); // Dar foco al login

console.log(document.activeElement);

document.activeElement.style.backgroundColor = "red";

document.getElementById("range1").addEventListener("input", (e) => {
  info.innerHTML = e.target.value;
});
