// Aumentar e diminuir quantidade
const minusBtn = document.getElementById('minus-btn');
const plusBtn = document.getElementById('plus-btn');
const quantityInput = document.getElementById('quantity');

minusBtn.addEventListener('click', () => {
    let current = parseInt(quantityInput.value);
    if (current > 1) quantityInput.value = current - 1;
});

plusBtn.addEventListener('click', () => {
    let current = parseInt(quantityInput.value);
    quantityInput.value = current + 1;
});