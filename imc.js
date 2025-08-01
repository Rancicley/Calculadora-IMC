const calcular = document.getElementById("btn_calcular");

function imc() {
  const name = document.getElementById("name").value;
  const altura = document.getElementById("altura").value;
  const peso = document.getElementById("peso").value;
  const resultado = document.getElementById("resultado");

  if (name !== "" && altura !== "" && peso !== "") {
    const valorImc = (peso / (altura * altura)).toFixed(1);

    let classificacao = "";
    if (valorImc < 18.5) {
      classificacao = "Abaixo do peso.";
    } else if (valorImc < 25) {
      classificacao = "Peso normal.";
    } else if (valorImc < 30) {
      classificacao = "Sobrepeso.";
    } else if (valorImc < 35) {
      classificacao = "Obesidade grau 1";
    } else if (valorImc < 40) {
      classificacao = "Obesidade grau 2";
    } else {
      classificacao = "Obesidade grau 3. Cuidado!!!";
    }

    resultado.textContent = `${name} seu IMC é ${valorImc} e você está ${classificacao}`;
  } else {
    resultado.textContent = "Preencha todos os campos!!! ";
  }
}

calcular.addEventListener(`click`, imc);
