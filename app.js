
var result = document.getElementById("input");

function num(n) {
  result.value += n;
    }

function createPre() {
  result.value = result.value + "%";
  var expression = result.value;
  var mainResult = "";

  if (expression.endsWith("%")) {
        let num = parseFloat(expression);
mainResult = num / 100;
  }

  if (expression.includes("+") && expression.includes("%")) {
    let [a, b] = expression.split("+");
    b = parseFloat(b) / 100;
    mainResult = parseFloat(a) + parseFloat(a) * b;
  }

  if (expression.includes("-") && expression.includes("%")) {
    let [a, b] = expression.split("-");
    b = parseFloat(b) / 100;
    mainResult = parseFloat(a) - parseFloat(a) * b;
  }

  result.value = mainResult;
}

function Equal() {
  var res = eval(result.value);
  result.value = res;
}

function clearFun() {
  result.value = "";
}

function backSpace() {
  result.value = result.value.slice(0, -1);
}

function Square() {
  result.value = result.value * result.value;
}

function CubeData() {
  result.value = result.value * result.value * result.value;
}

function Sqrtfunc() {
  result.value = Math.sqrt(result.value);
}

function Cbrtfunc() {
  result.value = Math.cbrt(result.value);
}

function Pi() {
  result.value += "3.14";
}
  