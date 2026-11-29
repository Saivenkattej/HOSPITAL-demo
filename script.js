const toggle = document.getElementById('menuToggle');
    const links = document.getElementById('navlinks');
    toggle.addEventListener('click', () => { const open = links.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? '×' : '☰'; });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { links.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.textContent='☰'; }));

// Animated doctor profile popup
const doctorCards = document.querySelectorAll('.doctor');
let activeDoctorModal;

function closeDoctorModal() {
  if (!activeDoctorModal) return;
  const modal = activeDoctorModal;
  activeDoctorModal = null;
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
  const card = modal.returnFocusTo;
  window.setTimeout(() => modal.remove(), 280);
  card?.focus();
}

function openDoctorModal(card) {
  closeDoctorModal();
  const image = card.querySelector('.doctor-photo img');
  const name = card.querySelector('h3').textContent.trim();
  const specialty = card.querySelector('.doctor-info small').textContent.trim();
  const experience = card.querySelector('.doctor-info p').textContent.trim();
  const modal = document.createElement('div');
  modal.className = 'doctor-modal';
  modal.setAttribute('role', 'presentation');
  modal.innerHTML = `
    <section class="doctor-dialog" role="dialog" aria-modal="true" aria-labelledby="doctorModalTitle">
      <button class="doctor-modal-close" type="button" aria-label="Close profile">&times;</button>
      <img class="doctor-dialog-photo" src="${image.src}" alt="${image.alt}">
      <div class="doctor-dialog-info">
        <small>${specialty}</small>
        <h2 id="doctorModalTitle">${name}</h2>
        <p>${experience}. Our caring team is here to answer your questions and help you plan your visit.</p>
        <a class="button button-green" target="_blank" rel="noopener" href="https://wa.me/919876543210?text=${encodeURIComponent(`Hello, I would like to book an appointment with ${name}.`)}">Book an appointment &rarr;</a>
      </div>
    </section>`;
  modal.returnFocusTo = card;
  document.body.append(modal);
  document.body.style.overflow = 'hidden';
  activeDoctorModal = modal;
  requestAnimationFrame(() => modal.classList.add('is-open'));
  modal.querySelector('.doctor-modal-close').focus();
  modal.querySelector('.doctor-modal-close').addEventListener('click', closeDoctorModal);
  modal.addEventListener('click', event => {
    if (event.target === modal) closeDoctorModal();
  });
}

doctorCards.forEach(card => {
  card.addEventListener('click', () => openDoctorModal(card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openDoctorModal(card);
    }
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && activeDoctorModal) closeDoctorModal();
});
