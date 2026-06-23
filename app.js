document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const modal = document.getElementById('registrationModal');
    const closeBtn = document.getElementById('closeModal');
    const registrationForm = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');
    
    // The main Hero CTA opens modal with no specific destination selected
    const heroCta = document.querySelector('.hero .cta-button'); 
    if(heroCta) {
        heroCta.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('');
        });
    }

    // Dynamic Booking Buttons
    const bookBtns = document.querySelectorAll('.book-btn');
    bookBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const destination = e.target.getAttribute('data-destination');
            openModal(destination);
        });
    });

    const openModal = (destinationValue) => {
        modal.classList.add('show');
        registrationForm.style.display = 'block';
        successMessage.style.display = 'none';
        registrationForm.reset();
        clearErrors();
        
        // Pre-select destination if provided
        if (destinationValue) {
            document.getElementById('destination').value = destinationValue;
        }
    };

    const closeModal = () => {
        modal.classList.remove('show');
    };

    closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Form Validation and Submission
    const clearErrors = () => {
        document.querySelectorAll('.error-msg').forEach(el => {
            el.innerText = '';
            el.classList.remove('show');
        });
        document.querySelectorAll('.form-group input, .form-group select').forEach(el => {
            el.classList.remove('error');
        });
    }

    const showError = (inputId, errorId, message) => {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        input.classList.add('error');
        error.innerText = message;
        error.classList.add('show');
    }

    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();
        let isValid = true;

        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const destination = document.getElementById('destination').value;
        const visitDate = document.getElementById('visitDate').value;
        const visitors = document.getElementById('visitors').value;

        // Name validation
        if (!name) {
            showError('fullName', 'nameError', 'Full name is required');
            isValid = false;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            showError('email', 'emailError', 'Email address is required');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('email', 'emailError', 'Please enter a valid email address');
            isValid = false;
        }

        // Phone validation (10 digits)
        const phoneRegex = /^\d{10}$/;
        if (!phone) {
            showError('phone', 'phoneError', 'Phone number is required');
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            showError('phone', 'phoneError', 'Please enter a valid 10-digit phone number');
            isValid = false;
        }

        // Destination validation
        if (!destination) {
            showError('destination', 'destinationError', 'Please select a destination');
            isValid = false;
        }

        // Visit Date validation
        if (!visitDate) {
            showError('visitDate', 'dateError', 'Visit date is required');
            isValid = false;
        } else {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            // To properly compare dates without timezone issues
            const dateParts = visitDate.split('-');
            const selectedDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
            
            if (selectedDate < today) {
                showError('visitDate', 'dateError', 'Visit date cannot be in the past');
                isValid = false;
            }
        }

        // Visitors validation
        if (!visitors || visitors < 1) {
            showError('visitors', 'visitorsError', 'Please enter a valid number of visitors');
            isValid = false;
        }

        if (isValid) {
            const submitBtn = document.querySelector('.submit-btn');
            submitBtn.innerText = "Processing...";
            submitBtn.style.opacity = "0.7";

            setTimeout(() => {
                registrationForm.style.display = 'none';
                successMessage.style.display = 'block';
                registrationForm.reset();
                
                submitBtn.innerText = "Submit Booking Request";
                submitBtn.style.opacity = "1";
            }, 1500); 
        }
    });
});