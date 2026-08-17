console.log("Hello check!")

let numberTyped = ""

const DISPLAY = document.querySelector(".display")
let firstNumber = null
let operator = null

function addition(a, b) {
  return a + b
}
function subtraction(a, b) {
  return a - b
}
function multiplication(a, b) {
  return a * b
}
function division(a, b) {
  return a / b
}
function modulus(a, b) {
  return a % b
}
function power(a, b) {
  return a ** b
}

function operate(operator, a, b) {
  let result;
  if (operator === "+") result = addition(a, b)
  if (operator === "-") result = subtraction(a, b)
  if (operator === "*") result = multiplication(a, b)
  if (operator === "/") result = division(a, b)
  if (operator === "%") result = modulus(a, b)
  if (operator === "^") result = power(a, b)
  if (result === undefined) {
    return "WARNING!Functional Error!"
  }
  return Number(result.toFixed(4))
}

let DecimalPoint = document.querySelector(".dot button")
DecimalPoint.addEventListener("click", (event) => {

  if (numberTyped.includes(".")) {
    return;
  }
  else if (numberTyped === "") {
    numberTyped = "0."
  }
  else {
    numberTyped += (event.target.textContent)
  }
  displayUpdate()
})

let backSpace = document.querySelector(".backspace button")
backSpace.addEventListener("click", () => {
  if (numberTyped !== "") {
    numberTyped = numberTyped.slice(0, -1)
  }
  else if (numberTyped === "" && operator !== null) {
    operator = null
    numberTyped = String(firstNumber);
    firstNumber = null
  }
  displayUpdate()
})

let displayUpdate = () => {
  if (firstNumber === null && operator === null && numberTyped === "") {
    DISPLAY.textContent = "0"
  }
  else if (firstNumber === "Math Error!INFINITY!" || firstNumber === "WARNING!Functional Error!") {
    DISPLAY.textContent = firstNumber
  }

  else if (firstNumber === null && operator === null) {
    DISPLAY.textContent = numberTyped
  }
  else if (firstNumber !== null && operator === null) {
    DISPLAY.textContent = firstNumber
  }
  else {
    DISPLAY.textContent = firstNumber + " " + operator + " " + numberTyped;

  }
  q
}

let resetClaculator = () => {

  numberTyped = ""
  operator = null
  firstNumber = null
}
const NUMBERBUTTONS = document.querySelectorAll(".numbers button")
NUMBERBUTTONS.forEach(function(button) {
  button.addEventListener("click", (event) => {
    if (firstNumber !== null && operator === null) {
      firstNumber = null
    }
    numberTyped += (event.target.textContent)
    displayUpdate()
  })

})
const OPERATORBUTTON = document.querySelectorAll(".operators button")
OPERATORBUTTON.forEach((button) => {
  button.addEventListener("click", (event) => {
    const CLICKEDOPERATOR = event.target.textContent

    if (numberTyped === "" && firstNumber === null) {
      return;
    }
    else if (numberTyped !== "" && firstNumber === null) {
      operator = CLICKEDOPERATOR;
      firstNumber = Number(numberTyped)
      numberTyped = ""
    }
    else if (numberTyped !== "" && firstNumber !== null) {
      if (operator === "/" && numberTyped === "0") {
        firstNumber = "Math Error!INFINITY!"
        operator = null
        numberTyped = ""
      }
      else {
        firstNumber = operate(operator, firstNumber, Number(numberTyped))
        operator = CLICKEDOPERATOR;
        numberTyped = ""
      }
    }
    else if (numberTyped === "" && firstNumber !== null) {
      operator = CLICKEDOPERATOR
    }

    displayUpdate()
  })
})

let equalTo = document.querySelector(".equalTo button")
equalTo.addEventListener("click", () => {
  if (firstNumber === null || operator === null || numberTyped === "") return;

  if (operator === "/" && numberTyped === "0") {
    firstNumber = "Math Error!INFINITY!"
  }
  else {

    firstNumber = operate(operator, firstNumber, Number(numberTyped))
  }
  operator = null
  numberTyped = ""

  displayUpdate()
})

let clear = document.querySelector(".clear button")

clear.addEventListener("click", () => {
  resetClaculator()
  displayUpdate()

})

