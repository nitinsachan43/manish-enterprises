// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Enquiry form handling
const enquiryForm = document.getElementById('enquiry-form');
const formFeedback = document.getElementById('form-feedback');
const whatsappBtn = document.getElementById('whatsapp-btn');

if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('parent-name').value.trim();
        const phone = document.getElementById('phone').value.trim();

        formFeedback.textContent = `Thank you, ${name}! Your enquiry has been recorded. We will contact you shortly on ${phone}.`;
        formFeedback.classList.remove('hidden');
        enquiryForm.reset();
    });
}

// Direct WhatsApp enquiry integration
if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
        const name = document.getElementById('parent-name').value.trim() || 'Parent';
        const phone = document.getElementById('phone').value.trim() || 'Not provided';
        const ageGroup = document.getElementById('child-age').value;
        const village = document.getElementById('village').value.trim() || 'Not specified';
        const message = document.getElementById('message').value.trim() || 'Admission enquiry';

        const text = `Hello Manish Enterprises,%0A*New Website Enquiry*%0A*Name:* ${encodeURIComponent(name)}%0A*Mobile:* ${encodeURIComponent(phone)}%0A*Program:* ${encodeURIComponent(ageGroup)}%0A*Location:* ${encodeURIComponent(village)}%0A*Query:* ${encodeURIComponent(message)}`;
        window.open(`https://wa.me/919304695133?text=${text}`, '_blank');
    });
}
