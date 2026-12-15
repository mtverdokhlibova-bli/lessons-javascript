let form = document.querySelector('#booking-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let table = document.querySelector('#table');
let code = document.querySelector('#code');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}
function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = "";
    return true;
}
function validateUsername() {
    if (username.value.trim().length < 3) {
        return showError(username, '#username-error', 'Введіть мінімум 3 символи');
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    if (!email.value.trim().includes('@') || !email.value.trim().includes('.')) {
        return showError(email, '#email-error', 'Введіть правильну пошту');
    }
    return showSuccess(email, '#email-error');
}
function validateTable() {
    if (table.value.trim().length < 3 || table.value.trim().length > 3) {
        return showError(table, '#table-error', 'Введіть номер столика');
    }
    return showSuccess(table, '#table-error');
}

let expectedCode = 'BT19';
function validateCode() {
    if (code.value.trim() !== expectedCode) {
        return showError(code, '#code-error', 'Невірний код заявки');
    }
    return showSuccess(code, '#code-error');
}
function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'Необхідно погодитись з умовами');
    }
    return showSuccess(terms, '#terms-error');
}
form.addEventListener('submit', function (event) {
    event.preventDefault();
    result.textContent = '';
    result.classList.remove('success');

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let tableOK = validateTable();
    let codeOK = validateCode();
    let termsOK = validateTerms();

    if (nameOK && emailOK && tableOK && codeOK && termsOK) {
        result.textContent = `Дякуємо, ${username.value.trim()}! Заявку на столик №${Number(table.value.trim())} успішно оформлено`;
        result.classList.add('success');
    }
    else {
        form.querySelector('.invalid').focus();
    }
})

username.addEventListener('input', function () {
    result.textContent = '';
    validateUsername();
});
email.addEventListener('input', function () {
    result.textContent = '';
    validateEmail();
});
table.addEventListener('input', function () {
    result.textContent = '';
    validateTable();
});
code.addEventListener('input', function () {
    result.textContent = '';
    validateCode();
});
terms.addEventListener('change', function () {
    result.textContent = '';
    validateTerms();
});