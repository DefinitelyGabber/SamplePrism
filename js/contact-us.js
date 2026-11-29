document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const fullName = document.getElementById('userName').value.trim();
        const email = document.getElementById('userEmail').value.trim();
        const topic = document.getElementById('topicSelect').value;
        const message = document.getElementById('userMessage').value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (fullName === '') {
            Swal.fire({
                icon: 'warning',
                title: 'Missing Name',
                text: 'Please enter your full name.',
                confirmButtonColor: '#FB6C00'
            });
            return;
        }
        if (!emailPattern.test(email)) {
            Swal.fire({
                icon: 'warning',
                title: 'Invalid Email',
                text: 'Please enter a valid email address (e.g., juan@example.com).',
                confirmButtonColor: '#FB6C00'
            });
            return;
        }
        if (topic === '') {
            Swal.fire({
                icon: 'warning',
                title: 'No Topic Selected',
                text: 'Please select a topic from the dropdown.',
                confirmButtonColor: '#FB6C00'
            });
            return;
        }
        if (message === '') {
            Swal.fire({
                icon: 'warning',
                title: 'Empty Message',
                text: 'Please enter your message before sending.',
                confirmButtonColor: '#FB6C00'
            });
            return;
        }

        Swal.fire({
            icon: 'success',
            title: 'Message Sent!',
            html: `Thank you, <strong>${fullName}</strong>! Your message regarding <strong>${topic}</strong> has been received.<br><small class="text-muted">(Simulated Confirmation — Prototype Only)</small>`,
            confirmButtonText: 'Done',
            confirmButtonColor: '#FB6C00'
        });

        contactForm.reset();
    });
});