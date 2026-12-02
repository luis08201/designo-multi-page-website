'use strict';

const form = document.querySelector('#contact-form');
const submit = document.querySelector('#contact-submit');
const confirmation = document.querySelector('#contact-confirmation');
const fields = Array.from(form.querySelectorAll(':required'));
const requiredMessage = {
  'form-name': 'Enter your name.',
  'form-email': 'Enter your email address.',
  'form-phone': 'Enter your phone number.',
  'form-message': 'Enter a message.',
};

function validate(field) {
  const error = document.getElementById(`${field.id}-error`);
  const message = !field.value.trim() ? requiredMessage[field.id]
    : field.validity.typeMismatch ? 'Enter a valid email address, such as name@example.test.' : '';
  error.textContent = message;
  error.hidden = !message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !message;
}

form.addEventListener('input', event => {
  confirmation.hidden = true;
  if (event.target.hasAttribute('aria-invalid')) validate(event.target);
});

form.addEventListener('submit', event => {
  event.preventDefault();
  confirmation.hidden = true;
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  form.reset();
  confirmation.hidden = false;
  confirmation.focus();
});

// The submit control stays disabled until the local-only handler is installed.
submit.disabled = false;
