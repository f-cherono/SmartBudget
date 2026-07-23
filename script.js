document.addEventListener('DOMContentLoaded', function () {
  const calculateBtn = document.getElementById('calculateBtn');
  const result = document.getElementById('result');

  if (calculateBtn && result) {
    calculateBtn.addEventListener('click', function () {
      const income = parseFloat(document.getElementById('income').value) || 0;
      const expenses = parseFloat(document.getElementById('expenses').value) || 0;
      const balance = income - expenses;
      result.textContent = `Remaining balance: ${balance}`;
    });
  }

  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  if (contactForm && formMessage) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const email = document.getElementById('email').value.trim();

      if (email === '') {
        formMessage.textContent = 'Please enter your email address.';
        formMessage.style.color = 'red';
      } else {
        formMessage.textContent = 'Thank you! Your message has been received.';
        formMessage.style.color = 'green';
        contactForm.reset();
      }
    });
  }
});
