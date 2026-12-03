document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const copyIbanBtn = document.getElementById('copyIbanBtn');
  const ibanText = document.getElementById('ibanText');
  const copyFeedback = document.getElementById('copyFeedback');

  if (copyIbanBtn && ibanText && copyFeedback) {
    copyIbanBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(ibanText.textContent.trim());
        copyFeedback.textContent = 'IBAN copiat al porta-retalls.';
        setTimeout(() => {
          copyFeedback.textContent = '';
        }, 3000);
      } catch {
        copyFeedback.textContent = 'Copia manualment: ' + ibanText.textContent.trim();
      }
    });
  }

  const inquiryForm = document.getElementById('inquiryForm');
  const summaryResult = document.getElementById('summaryResult');
  const summaryText = document.getElementById('summaryText');
  const copySummaryBtn = document.getElementById('copySummaryBtn');

  if (inquiryForm && summaryResult && summaryText) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const participants = document.getElementById('participants').value;
      const availability = document.getElementById('availability').value;
      const dates = document.getElementById('dates').value.trim() || 'A convenir';

      const message = [
        'Hola! Estic interessat/da en la formació oficial STA1 (ACNA) - 180€/persona.',
        `• Nom: ${name}`,
        `• Places: ${participants}`,
        `• Preferència: ${availability}`,
        `• Dates / comentaris: ${dates}`
      ].join('\n');

      summaryText.textContent = message;
      summaryResult.hidden = false;
    });
  }

  if (copySummaryBtn && summaryText) {
    copySummaryBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(summaryText.textContent);
        copySummaryBtn.textContent = 'Missatge copiat!';
        setTimeout(() => {
          copySummaryBtn.textContent = 'Copiar missatge';
        }, 2500);
      } catch {
        copySummaryBtn.textContent = 'Selecciona i copia el text';
      }
    });
  }
});
