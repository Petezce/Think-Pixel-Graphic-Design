// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  const formMessage = document.getElementById('formMessage');

  if (!name.value || !email.value || !message.value) {
    formMessage.textContent = '❗Please fill out all fields.';
    formMessage.style.color = 'red';
    return;
  }

  formMessage.textContent = '✔️ Thank you for your message!';
  formMessage.style.color = 'green';

  name.value = '';
  email.value = '';
  message.value = '';
});
