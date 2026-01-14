function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function reservar(tipo) {
    mostrarNotificacion(`Reserva iniciada para habitación ${tipo}`);
}

function enviarFormulario(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    mostrarNotificacion(`Gracias ${nombre}, mensaje enviado`);
    e.target.reset();
}

function mostrarNotificacion(mensaje) {
    const notif = document.getElementById('notification');
    notif.textContent = mensaje;
    notif.classList.add('show');
    setTimeout(() => notif.classList.remove('show'), 3000);
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});
