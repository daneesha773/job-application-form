document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('application-form');
    
    // Inputs
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    
    // Validation functions
    const validateName = (value) => {
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
    };

    const validateEmail = (value) => {
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address';
        return '';
    };

    const validatePhone = (value) => {
        if (!value.trim()) return 'Phone number is required';
        // Remove any non-digit characters for checking length
        const digitsOnly = value.replace(/\D/g, '');
        if (digitsOnly.length !== 10) return 'Phone number must be exactly 10 digits';
        return '';
    };

    const validateMessage = (value) => {
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
    };

    // Helper to set error
    const setError = (inputElement, errorMessage) => {
        const inputGroup = inputElement.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-message');
        
        inputGroup.classList.add('error');
        errorDisplay.textContent = errorMessage;
    };

    // Helper to clear error
    const clearError = (inputElement) => {
        const inputGroup = inputElement.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-message');
        
        inputGroup.classList.remove('error');
        errorDisplay.textContent = '';
    };

    // Real-time validation
    const addRealTimeValidation = (inputElement, validationFn) => {
        inputElement.addEventListener('input', () => {
            if (inputElement.parentElement.classList.contains('error')) {
                const error = validationFn(inputElement.value);
                if (!error) {
                    clearError(inputElement);
                } else {
                    setError(inputElement, error);
                }
            }
        });

        inputElement.addEventListener('blur', () => {
            const error = validationFn(inputElement.value);
            if (error) {
                setError(inputElement, error);
            } else {
                clearError(inputElement);
            }
        });
    };

    addRealTimeValidation(nameInput, validateName);
    addRealTimeValidation(emailInput, validateEmail);
    addRealTimeValidation(phoneInput, validatePhone);
    addRealTimeValidation(messageInput, validateMessage);

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate all fields
        const nameError = validateName(nameInput.value);
        const emailError = validateEmail(emailInput.value);
        const phoneError = validatePhone(phoneInput.value);
        const messageError = validateMessage(messageInput.value);

        let isValid = true;

        if (nameError) {
            setError(nameInput, nameError);
            isValid = false;
        }

        if (emailError) {
            setError(emailInput, emailError);
            isValid = false;
        }

        if (phoneError) {
            setError(phoneInput, phoneError);
            isValid = false;
        }

        if (messageError) {
            setError(messageInput, messageError);
            isValid = false;
        }

        if (isValid) {
            // Simulate form submission
            const btn = form.querySelector('.submit-btn');
            
            btn.innerHTML = '<span class="loader"></span> Sending...';
            btn.disabled = true;

            setTimeout(() => {
                showSuccess();
            }, 1500);
        }
    });

    function showSuccess() {
        const container = document.querySelector('.form-container');
        
        // Add success UI
        const successHtml = `
            <div class="success-message">
                <div class="success-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <h2>Application Sent!</h2>
                <p>Thank you for applying. We'll be in touch soon.</p>
            </div>
        `;
        
        container.innerHTML = successHtml;
    }
});