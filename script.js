/* ===== Отображение корзины на странице "Корзина" ===== */
const cartItemsBox = document.getElementById('cart-items');
const orderTotalEl = document.getElementById('order-total');

function renderCart() {
  if (!cartItemsBox) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartItemsBox.innerHTML = '<p class="cart-empty">Корзина пуста — выберите букет на странице «Лучшие предложения» или «Букеты».</p>';
    orderTotalEl.textContent = '0Р';
    return;
  }

  let sum = 0;
  cartItemsBox.innerHTML = '';

  cart.forEach((item, index) => {
    sum += item.price;

    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <span class="cart-item-name">${item.name} — ${item.price}Р</span>
      <button type="button" class="remove-btn" data-index="${index}">Удалить</button>
    `;
    cartItemsBox.appendChild(row);
  });

  orderTotalEl.textContent = (sum + deliveryCost) + 'Р';
}

if (cartItemsBox) {
  cartItemsBox.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-btn')) {
      const cart = getCart();
      cart.splice(Number(event.target.dataset.index), 1);
      saveCart(cart);
      renderCart();
    }
  });

  renderCart();
}

/* ===== Валидация формы доставки и оплаты ===== */
const orderForm = document.getElementById('order-form');
const formMessage = document.getElementById('form-message');

if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (getCart().length === 0) {
      formMessage.textContent = 'Сначала добавьте букет в корзину.';
      formMessage.className = 'form-message error';
      return;
    }

    const fields = [
      document.getElementById('address'),
      document.getElementById('date'),
      document.getElementById('time-from'),
      document.getElementById('time-to'),
      document.getElementById('payment'),
    ];

    let allValid = true;

    fields.forEach((field) => {
      if (!field.value) {
        field.classList.add('invalid');
        allValid = false;
      } else {
        field.classList.remove('invalid');
      }
    });

    if (!allValid) {
      formMessage.textContent = 'Заполните все поля, чтобы оформить заказ.';
      formMessage.className = 'form-message error';
      return;
    }

    formMessage.textContent = 'Заказ оформлен!';
    formMessage.className = 'form-message success';

    orderForm.reset();
    saveCart([]);
    renderCart();
  });
}