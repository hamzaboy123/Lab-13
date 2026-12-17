
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        // Update active button state
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        const selectedCategory = button.getAttribute('data-category');

        // Show or hide menu cards based on category
        menuCards.forEach((card) => {
            const cardCategory = card.getAttribute('data-category');
            if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});


const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
        formFeedback.textContent = 'Please enter your full name (at least 2 characters).';
        formFeedback.className = 'feedback error';
        return;
    }

    if (!emailPattern.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.className = 'feedback error';
        return;
    }

    if (message.length < 10) {
        formFeedback.textContent = 'Please include a short message (at least 10 characters).';
        formFeedback.className = 'feedback error';
        return;
    }

    formFeedback.textContent = `Thank you, ${name}! Your inquiry has been received. We will reply shortly.`;
    formFeedback.className = 'feedback success';
    contactForm.reset();
});