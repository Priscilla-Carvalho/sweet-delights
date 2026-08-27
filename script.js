/* =========================
   CONFIGURAÇÕES
========================= */

// TROQUE ESTE NÚMERO PELO WHATSAPP REAL.
// Use código do país + número, sem +, espaços ou traços.
//
// Exemplo Portugal:
// 351912345678

const WHATSAPP_NUMBER = "351900000000";

/* =========================
   ELEMENTOS
========================= */

const cartButton = document.querySelector("#cart-button");
const cartSidebar = document.querySelector("#cart-sidebar");
const cartOverlay = document.querySelector("#cart-overlay");
const closeCartButton = document.querySelector("#close-cart");

const cartItemsContainer = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");

const checkoutButton = document.querySelector("#checkout");

const addButtons = document.querySelectorAll(".add-to-cart");

const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#nav");

/* =========================
   CARRINHO
========================= */

let cart = [];

/* =========================
   ABRIR CARRINHO
========================= */

function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("open");

  document.body.classList.add("cart-open");
}

/* =========================
   FECHAR CARRINHO
========================= */

function closeCart() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("open");

  document.body.classList.remove("cart-open");
}

cartButton.addEventListener("click", openCart);

closeCartButton.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

/* =========================
   ADICIONAR PRODUTO
========================= */

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;

    const price = Number(button.dataset.price);

    const existingProduct = cart.find((item) => item.name === name);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1,
      });
    }

    updateCart();

    button.innerHTML = `
      <i class="fa-solid fa-check"></i>
      Adicionado
    `;

    setTimeout(() => {
      button.innerHTML = `
        <i class="fa-solid fa-plus"></i>
        Adicionar
      `;
    }, 900);
  });
});

/* =========================
   ATUALIZAR CARRINHO
========================= */

function updateCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">

        <i class="fa-solid fa-bag-shopping"></i>

        <p>Seu carrinho está vazio.</p>

        <span>Adicione alguns doces deliciosos ♡</span>

      </div>
    `;
  } else {
    cart.forEach((item, index) => {
      const itemElement = document.createElement("div");

      itemElement.classList.add("cart-item");

      itemElement.innerHTML = `
        <div>

          <div class="cart-item-name">
            ${item.name}
          </div>

          <div class="cart-item-price">
            €${item.price.toFixed(2).replace(".", ",")} cada
          </div>

          <div class="cart-item-controls">

            <button
              class="quantity-button"
              onclick="decreaseQuantity(${index})"
            >
              -
            </button>

            <span class="item-quantity">
              ${item.quantity}
            </span>

            <button
              class="quantity-button"
              onclick="increaseQuantity(${index})"
            >
              +
            </button>

          </div>

        </div>

        <button
          class="remove-item"
          onclick="removeItem(${index})"
          aria-label="Remover produto"
        >

          <i class="fa-solid fa-trash"></i>

        </button>
      `;

      cartItemsContainer.appendChild(itemElement);
    });
  }

  updateTotal();
}

/* =========================
   AUMENTAR QUANTIDADE
========================= */

function increaseQuantity(index) {
  cart[index].quantity += 1;

  updateCart();
}

/* =========================
   DIMINUIR QUANTIDADE
========================= */

function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }

  updateCart();
}

/* =========================
   REMOVER PRODUTO
========================= */

function removeItem(index) {
  cart.splice(index, 1);

  updateCart();
}

/* =========================
   TOTAL
========================= */

function updateTotal() {
  let total = 0;

  let quantity = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    quantity += item.quantity;
  });

  cartTotal.textContent = `€${total.toFixed(2).replace(".", ",")}`;

  cartCount.textContent = quantity;
}

/* =========================
   FINALIZAR PELO WHATSAPP
========================= */

checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio.");

    return;
  }

  let message = "Olá! Gostaria de fazer este pedido:%0A%0A";

  let total = 0;

  cart.forEach((item) => {
    const subtotal = item.price * item.quantity;

    total += subtotal;

    message +=
      `🍰 ${item.name}%0A` +
      `Quantidade: ${item.quantity}%0A` +
      `Subtotal: €${subtotal.toFixed(2).replace(".", ",")}%0A%0A`;
  });

  message +=
    `💗 TOTAL: €${total.toFixed(2).replace(".", ",")}%0A%0A` +
    "Pode confirmar a disponibilidade?";

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  window.location.href = whatsappURL;
});

/* =========================
   MENU MOBILE
========================= */

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

/* =========================
   INICIALIZAÇÃO
========================= */

updateCart();
