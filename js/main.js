// Получаем модальное окно по id.
const orderDialog = document.getElementById('order-dialog');

// Получаем все кнопки заказа в карточках товаров.
const orderButtons = document.querySelectorAll('.product-card__button');

// Получаем кнопку закрытия модального окна.
const closeDialogButton = document.getElementById('close-order-dialog');

// Получаем скрытое поле, в которое будет записан выбранный товар.
const selectedProductInput = document.getElementById('selected-product');

// Храним элемент, с которого открыли модальное окно, чтобы вернуть на него фокус.
let lastFocusedElement = null;

// Перебираем все кнопки «Заказать».
orderButtons.forEach((button) => {
  button.addEventListener('click', () => {
    // Запоминаем кнопку, с которой открыли диалог.
    lastFocusedElement = button;

    // Получаем название товара из data-атрибута.
    const productName = button.dataset.product;

    // Записываем название товара в скрытое поле формы.
    if (selectedProductInput) {
      selectedProductInput.value = productName;
    }

    // Открываем модальное окно.
    if (orderDialog) {
      orderDialog.showModal();
    }
  });
});

// Возврат фокуса на элемент, открывший диалог.
function restoreFocus() {
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

// Закрываем модальное окно по кнопке «Закрыть».
if (closeDialogButton && orderDialog) {
  closeDialogButton.addEventListener('click', () => {
    orderDialog.close();
  });
}

// На всякий случай возвращаем фокус при любом закрытии dialog.
if (orderDialog) {
  orderDialog.addEventListener('close', restoreFocus);
}

// Получаем форму заявки.
const orderForm = document.getElementById('order-form');

// Получаем сообщение об успешной отправке.
const successMessage = document.getElementById('success-message');

// Обрабатываем отправку формы.
if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    // Отменяем стандартную отправку формы, потому что backend пока не подключён.
    event.preventDefault();

    // Сбрасываем предыдущие признаки ошибок.
    const formElements = Array.from(orderForm.elements);

    formElements.forEach((element) => {
      if (element.willValidate) {
        element.removeAttribute('aria-invalid');
      }
    });

    // Проверяем встроенные HTML-ограничения формы.
    if (!orderForm.checkValidity()) {
      formElements.forEach((element) => {
        if (element.willValidate && !element.checkValidity()) {
          element.setAttribute('aria-invalid', 'true');
        }
      });

      // Показываем стандартные сообщения браузера.
      orderForm.reportValidity();
      return;
    }

    // Показываем сообщение об успешной отправке и переводим на него фокус.
    if (successMessage) {
      successMessage.hidden = false;
      successMessage.focus();
    }

    // Очищаем форму.
    orderForm.reset();

    // Закрываем модальное окно.
    if (orderDialog) {
      orderDialog.close();
    }
  });
}