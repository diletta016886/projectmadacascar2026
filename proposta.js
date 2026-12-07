const lightbox = document.querySelector('.photo-dialog');

if (lightbox && typeof lightbox.showModal === 'function') {
  const fullPhoto = lightbox.querySelector('img');
  document.querySelectorAll('.photo-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      fullPhoto.src = link.href;
      fullPhoto.alt = link.querySelector('img').alt;
      lightbox.showModal();
    });
  });
}

const copyButton = document.querySelector('#copy-iban');
if (copyButton) {
  const iban = document.querySelector('#iban');
  const status = document.querySelector('.copy-status');
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(iban.textContent.trim());
      status.textContent = translatePreviewText('IBAN copiato.');
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(iban);
      status.textContent = translatePreviewText('IBAN selezionato. Puoi copiarlo dal menu del tuo dispositivo.');
    }
  });
}
