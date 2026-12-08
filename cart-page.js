const listEl = document.getElementById('cartItems');
const totalEl = document.getElementById('cartTotal');

function render() {
  const cart = getCart();
  listEl.innerHTML = '';

  if (cart.length === 0) {
    listEl.innerHTML = '<p class="empty">السلة فاضية</p>';
    totalEl.textContent = '0 ج.م';
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div class="cart-info">
        <h3>${item.name}</h3>
        <p>اللون: <span class="swatch" style="background:${item.color}"></span> | المقاس: ${item.size}</p>
        <p>${item.price} ج.م</p>
      </div>
      <div class="cart-controls">
        <button data-action="minus" data-index="${index}">−</button>
        <span>${item.quantity}</span>
        <button data-action="plus" data-index="${index}">+</button>
        <button data-action="remove" data-index="${index}" class="remove">حذف</button>
      </div>
      <strong>${subtotal} ج.م</strong>
    `;
    listEl.appendChild(row);
  });

  totalEl.textContent = `${total} ج.م`;
}

// التحكم في الكمية والحذف
listEl.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const cart = getCart();
  const i = Number(btn.dataset.index);
  const action = btn.dataset.action;

  if (action === 'plus') cart[i].quantity++;
  if (action === 'minus' && cart[i].quantity > 1) cart[i].quantity--;
  if (action === 'remove') cart.splice(i, 1);

  saveCart(cart);
  render();
});

render();