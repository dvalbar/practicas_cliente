const info = document.getElementById("info");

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
