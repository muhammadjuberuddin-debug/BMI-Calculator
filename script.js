const btnEl = document.querySelector('#btn');
const weightEl = document.querySelector('#weight');
const heightEl = document.querySelector('#height');
const resultEl = document.querySelector('#bmi-result');
const conditionEl = document.querySelector('#weight-condition');

function calculateBMI() {
  const weight = parseFloat(weightEl.value);
  const heightCm = parseFloat(heightEl.value);

  if (
    !Number.isFinite(weight) ||
    !Number.isFinite(heightCm) ||
    weight <= 0 ||
    heightCm <= 0
  ) {
    resultEl.value = '';
    resultEl.placeholder = 'Please enter valid values';
    conditionEl.textContent = '-';
    return;
  }

  const heightMeters = heightCm / 100;
  const bmi = weight / (heightMeters * heightMeters);

  resultEl.placeholder = 'Your BMI will appear here';
  resultEl.value = bmi.toFixed(2);

  if (bmi < 18.5) {
    conditionEl.textContent = 'Underweight';
  } else if (bmi < 25) {
    conditionEl.textContent = 'Normal weight';
  } else if (bmi < 30) {
    conditionEl.textContent = 'Overweight';
  } else {
    conditionEl.textContent = 'Obesity';
  }
}

btnEl.addEventListener('click', calculateBMI);

weightEl.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    calculateBMI();
  }
});

heightEl.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    calculateBMI();
  }
});