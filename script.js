// Cambiar tema
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Manejo del formulario
const form = document.getElementById('contact-form');
const mensaje = document.getElementById('mensaje');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = form.nombre.value.trim();
  const email = form.email.value.trim();

  if(nombre && email) {
    mensaje.textContent = `Gracias, ${nombre}. Tu correo (${email}) ha sido recibido.`;
    form.reset();
  } else {
    mensaje.textContent = 'Por favor, completa todos los campos.';
  }
});
