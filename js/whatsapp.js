const WhatsAppService = (() => {
  const number = '265999291362';

  function sendMessage(message) {
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  }

  return {
    sendDefault() {
      sendMessage('Hello NAKALOWOSHA, please help me with a premium order.');
    }
  };
})();

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.whatsapp-float').forEach((button) => {
    button.addEventListener('click', () => WhatsAppService.sendDefault());
  });
});
