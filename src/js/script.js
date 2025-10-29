"use strict";

let currentInput = "";
let display = document.querySelector("#display");

function updateDisplay() {
  display.innerHTML = currentInput || "0";
}

function appendNum(num) {
  currentInput += num;
  updateDisplay();
}

function clearDisplay() {
  currentInput = "";
  updateDisplay();
}

function appendDot() {
  const parts = currentInput.split(/[\+\-\*\/%]/);
  if (!parts[parts.length - 1].includes(".")) {
    currentInput += ".";
    updateDisplay();
  }
}

function appendOperator(op) {
  if (currentInput === "") return;
  const lastChild = currentInput.slice(-1);
  if ("+-*/%".includes(lastChild)) {
    currentInput = currentInput.slice(0, -1);
  }
  currentInput += op;
  updateDisplay();
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  updateDisplay();
}

function result() {
  try {
    currentInput = eval(currentInput.replace(/%/g, "/100").toString());
    updateDisplay();
  } catch {
    currentInput = "Error";
    updateDisplay();
  }
}
