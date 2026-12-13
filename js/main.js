// --- 1. БУРГЕР-МЕНЮ ---
const burgerBtn = document.querySelector('.burger');
const siteNav = document.querySelector('.site-nav');

if (burgerBtn && siteNav) {
  burgerBtn.addEventListener('click', () => {
    const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
    burgerBtn.setAttribute('aria-expanded', !isExpanded);
    siteNav.classList.toggle('is-active');
  });
}

// --- 2. ФИКС ФИЛЬТРА ПРИ РЕСАЙЗЕ (чтобы не исчезал на десктопе) ---
const filterWrapper = document.querySelector('.filter-wrapper');
if (filterWrapper) {
  const checkFilterWidth = () => {
    if (window.innerWidth >= 1024) {
      filterWrapper.setAttribute('open', ''); // Принудительно открываем на десктопе
    }
  };
  window.addEventListener('resize', checkFilterWidth);
  checkFilterWidth(); // Проверяем при загрузке
}

// --- 3. МОДАЛЬНОЕ ОКНО ЗАКАЗА ---
const orderDialog = document.getElementById('order-dialog');
const orderButtons = document.querySelectorAll('.product-card__button');
const closeDialogButton = document.getElementById('close-order-dialog');
const selectedProductInput = document.getElementById('selected-product');

let lastFocusedElement = null;

orderButtons.forEach((button) => {
  button.addEventListener('click', () => {
    lastFocusedElement = button;
    const productName = button.dataset.product;

    if (selectedProductInput) {
      selectedProductInput.value = productName;
    }

    if (orderDialog) {
      orderDialog.showModal();
    }
  });
});

function restoreFocus() {
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

if (closeDialogButton && orderDialog) {
  closeDialogButton.addEventListener('click', () => {
    orderDialog.close();
  });
}

if (orderDialog) {
  orderDialog.addEventListener('close', restoreFocus);
}

// --- 4. ОТПРАВКА ФОРМЫ ---
const orderForm = document.getElementById('order-form');
const successMessage = document.getElementById('success-message');

if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formElements = Array.from(orderForm.elements);

    formElements.forEach((element) => {
      if (element.willValidate) {
        element.removeAttribute('aria-invalid');
      }
    });

    if (!orderForm.checkValidity()) {
      formElements.forEach((element) => {
        if (element.willValidate && !element.checkValidity()) {
          element.setAttribute('aria-invalid', 'true');
        }
      });
      orderForm.reportValidity();
      return;
    }

    if (successMessage) {
      successMessage.hidden = false;
      successMessage.focus();
    }

    orderForm.reset();

    if (orderDialog) {
      orderDialog.close();
    }
  });
}