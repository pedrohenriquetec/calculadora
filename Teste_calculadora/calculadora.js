// Seleção de elementos principais
const choiceScreen = document.getElementById('choiceScreen');
const inputExpression = document.getElementById('inputExpression');
const buttonCalculator = document.getElementById('buttonCalculator');

const btnInputExpression = document.getElementById('btnInputExpression');
const btnButtonCalc = document.getElementById('btnButtonCalc');

const backToChoice1 = document.getElementById('backToChoice1');
const backToChoice2 = document.getElementById('backToChoice2');

const clearExpressionBtn = document.getElementById('clearExpression');
const clearButtonsBtn = document.getElementById('clearButtons');

const calculateBtn = document.getElementById('calculateBtn');
const expressionInput = document.getElementById('expression');
const resultExpression = document.getElementById('resultExpression');

const display = document.getElementById('display');
const buttons = document.querySelectorAll('#buttonCalculator .btn:not(#clearBtn):not(#equalsBtn)');
const clearBtn = document.getElementById('clearBtn');
const equalsBtn = document.getElementById('equalsBtn');
const resultButtons = document.getElementById('resultButtons');

let currentInput = '';

// Função para mostrar uma seção e esconder as outras
function showSection(section) {
  choiceScreen.style.display = 'none';
  inputExpression.style.display = 'none';
  buttonCalculator.style.display = 'none';

  section.style.display = 'block';
}

// Eventos para mostrar as telas
btnInputExpression.addEventListener('click', () => showSection(inputExpression));
btnButtonCalc.addEventListener('click', () => showSection(buttonCalculator));

backToChoice1.addEventListener('click', () => {
  showSection(choiceScreen);
  clearExpression();
});

backToChoice2.addEventListener('click', () => {
  showSection(choiceScreen);
  clearButtonCalc();
});

// Limpar na tela de digitar expressão
function clearExpression() {
  expressionInput.value = '';
  resultExpression.textContent = '';
}

// Botão apagar na tela de expressão
clearExpressionBtn.addEventListener('click', () => {
  clearExpression();
});

// Calcular expressão digitada (usar eval com cuidado)
calculateBtn.addEventListener('click', () => {
  const expr = expressionInput.value.trim();

  if (!expr) {
    resultExpression.textContent = 'Por favor, digite uma expressão.';
    return;
  }

  try {
    // Avaliar a expressão usando Function constructor para evitar eval direto
    const result = Function(`"use strict"; return (${expr})`)();
    resultExpression.textContent = `Resultado: ${result}`;
  } catch (error) {
    resultExpression.textContent = 'Expressão inválida.';
  }
});

// ==== CALCULADORA POR BOTÕES ====

function clearButtonCalc() {
  currentInput = '';
  display.textContent = '0';
  resultButtons.textContent = '';
}

// Botão Apagar da calculadora por botões (apaga o resultado e zera display)
clearButtonsBtn.addEventListener('click', () => {
  clearButtonCalc();
});

// Limpar (botão C) - apaga último caractere
clearBtn.addEventListener('click', () => {
  if (currentInput.length > 0) {
    currentInput = currentInput.slice(0, -1);
    display.textContent = currentInput || '0';
  }
  resultButtons.textContent = '';
});

// Inserir valor no display ao clicar nos botões
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const val = button.getAttribute('data-value');

    // Evitar inserir mais de um ponto decimal em um número
    if (val === '.') {
      // Pega a última parte do input separado por operadores
      const parts = currentInput.split(/[\+\-\*\/]/);
      const lastPart = parts[parts.length - 1];
      if (lastPart.includes('.')) {
        return; // já tem ponto decimal
      }
    }

    currentInput += val;
    display.textContent = currentInput;
    resultButtons.textContent = '';
  });
});

// Calcular resultado ao clicar =
equalsBtn.addEventListener('click', () => {
  if (!currentInput) {
    resultButtons.textContent = 'Digite algum valor.';
    return;
  }

  try {
    const result = Function(`"use strict"; return (${currentInput})`)();
    resultButtons.textContent = `Resultado: ${result}`;
  } catch {
    resultButtons.textContent = 'Expressão inválida.';
  }
});
