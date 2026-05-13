document.addEventListener('DOMContentLoaded', () => {
  const fab = document.querySelector('.fab');
  if (fab) {
    fab.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});