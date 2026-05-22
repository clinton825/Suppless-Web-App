// Multi-step form navigation
function goToStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });

    // Show the selected step
    document.querySelector(`.form-step[data-step="${stepNumber}"]`).classList.add('active');

    // Update sidebar indicators
    document.querySelectorAll('.step-item').forEach((item, index) => {
        if (index + 1 === stepNumber) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Scroll to top of form
    document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Form submission handler
document.getElementById('supplementForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Collect form data
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        goals: document.getElementById('goals').value.trim(),
        allergies: document.getElementById('allergies').value.trim(),
        medications: document.getElementById('medications').value.trim(),
        budget: document.getElementById('budget').value,
        notes: document.getElementById('notes').value.trim()
    };

    // Validate form data
    if (!validateForm(formData)) {
        return;
    }

    // Simulate form submission
    submitForm(formData);
});

/**
 * Validate form data
 */
function validateForm(data) {
    const messageElement = document.getElementById('formMessage');
    
    // Reset message
    messageElement.textContent = '';
    messageElement.className = '';
    
    // Validate required fields
    if (!data.name) {
        showError('Please enter your name');
        return false;
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        showError('Please enter a valid email address');
        return false;
    }
    
    if (!data.goals) {
        showError('Please tell us about your health goals');
        return false;
    }
    
    if (!data.medications) {
        showError('Please list any medications you are taking');
        return false;
    }
    
    if (!data.budget) {
        showError('Please select a budget range');
        return false;
    }
    
    return true;
}

/**
 * Check if email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Display error message
 */
function showError(message) {
    const messageElement = document.getElementById('formMessage');
    messageElement.textContent = message;
    messageElement.className = 'form-message error';
}

/**
 * Display success message
 */
function showSuccess(message) {
    const messageElement = document.getElementById('formMessage');
    messageElement.textContent = message;
    messageElement.className = 'form-message success';
}

/**
 * Submit form data
 * NOTE: This is a client-side simulation. In production, you would:
 * 1. Send data to a backend API
 * 2. Save to a database
 * 3. Send confirmation email to user
 * 4. Send notification to team
 */
function submitForm(data) {
    // Show loading state
    const submitButton = document.querySelector('.btn-submit');
    const originalButtonText = submitButton.textContent;
    submitButton.textContent = 'Submitting...';
    submitButton.disabled = true;

    // Simulate API call
    setTimeout(function() {
        // Log data (for debugging)
        console.log('Form submitted with data:', data);
        
        // Show success message
        showSuccess('Thank you! We received your request. We\'ll contact you within 2-3 business days.');
        
        // Reset form
        document.getElementById('supplementForm').reset();
        
        // Reset button
        submitButton.textContent = originalButtonText;
        submitButton.disabled = false;
        
        // Optional: Scroll to message
        document.getElementById('formMessage').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 800);
}
