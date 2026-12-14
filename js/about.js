// Aurevia Bathinda — About Page & Local Concierge Controller
document.addEventListener('DOMContentLoaded', async () => {
  const app = window.AureviaApp || window.YatraApp;
  const conciergeForm = document.getElementById('concierge-inquiry-form');
  const modalReceipt = document.getElementById('concierge-receipt-modal');
  const closeReceiptBtn = document.getElementById('close-receipt-btn');
  const receiptBody = document.getElementById('receipt-details-body');
  const receiptWhatsAppBtn = document.getElementById('receipt-whatsapp-link');

  // FAQ Accordion Interaction
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (header) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  // Live Field Validation & Submission
  if (conciergeForm) {
    const nameInput = document.getElementById('c-name');
    const phoneInput = document.getElementById('c-phone');
    const emailInput = document.getElementById('c-email');
    const tourTypeInput = document.getElementById('c-tour-type');
    const dateInput = document.getElementById('c-date');
    const groupSizeInput = document.getElementById('c-group-size');
    const messageInput = document.getElementById('c-message');

    // Phone format real-time cleaning
    if (phoneInput) {
      phoneInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9+]/g, '');
      });
    }

    conciergeForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validation Checks
      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const tourType = tourTypeInput ? tourTypeInput.value : 'Custom Malwa Tour';
      const date = dateInput ? dateInput.value : 'Flexible';
      const groupSize = groupSizeInput ? groupSizeInput.value : '2 Travelers';
      const message = messageInput ? messageInput.value.trim() : 'No extra notes';

      if (name.length < 2) {
        app.showToast('Please provide your full name', 'warning');
        if (nameInput) nameInput.focus();
        return;
      }

      if (phone.length < 10) {
        app.showToast('Please provide a valid 10-digit WhatsApp phone number', 'warning');
        if (phoneInput) phoneInput.focus();
        return;
      }

      // Generate pre-filled WhatsApp message
      const inquiryCode = 'AUR-' + Math.floor(100000 + Math.random() * 900000);
      const whatsappText = `Hello Aurevia Bathinda Tour Desk! 👋%0A%0AI would like to inquire about a local Bathinda Tour:%0A%0A📌 *Booking Ref:* ${inquiryCode}%0A👤 *Name:* ${encodeURIComponent(name)}%0A📱 *Contact:* ${phone}%0A🎯 *Tour Type:* ${encodeURIComponent(tourType)}%0A📅 *Preferred Date:* ${date}%0A👥 *Group Size:* ${encodeURIComponent(groupSize)}%0A💬 *Notes:* ${encodeURIComponent(message)}%0A%0APlease connect with itinerary guidance and customized transport rates.`;

      const whatsappUrl = `https://wa.me/919876543210?text=${whatsappText}`;

      // Populate Receipt Modal
      if (receiptBody) {
        receiptBody.innerHTML = `
          <div style="background: #f8fafc; padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--color-border); font-size: 0.95rem; margin-bottom: 1.5rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span style="color: var(--color-text-light);">Reference Code:</span>
              <strong style="color: var(--color-sky-hover);">${inquiryCode}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span style="color: var(--color-text-light);">Traveler Name:</span>
              <strong>${name}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span style="color: var(--color-text-light);">Contact Phone:</span>
              <strong>${phone}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span style="color: var(--color-text-light);">Experience Type:</span>
              <strong>${tourType}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span style="color: var(--color-text-light);">Planned Date:</span>
              <strong>${date || 'Flexible'}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--color-text-light);">Group Size:</span>
              <strong>${groupSize}</strong>
            </div>
          </div>
          <p style="font-size: 0.9rem; color: var(--color-text-muted); line-height: 1.5;">
            Our authorized local Aurevia Bathinda concierge representative has received your request and will contact you via WhatsApp/Phone within 2 working hours.
          </p>
        `;
      }

      if (receiptWhatsAppBtn) {
        receiptWhatsAppBtn.href = whatsappUrl;
      }

      if (modalReceipt) {
        modalReceipt.classList.add('open');
      }

      app.showToast('Inquiry submitted! Opening Confirmation Receipt... 🎉', 'success');
      conciergeForm.reset();
    });
  }

  if (closeReceiptBtn && modalReceipt) {
    closeReceiptBtn.addEventListener('click', () => {
      modalReceipt.classList.remove('open');
    });
  }

  if (modalReceipt) {
    modalReceipt.addEventListener('click', (e) => {
      if (e.target === modalReceipt) modalReceipt.classList.remove('open');
    });
  }
});

