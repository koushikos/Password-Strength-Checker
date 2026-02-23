/**
 * ========================================
 * Password Strength Checker - JavaScript
 * ========================================
 * 
 * This script handles:
 * 1. Real-time password strength checking
 * 2. Show/Hide password toggle
 * 3. Dynamic strength indicator bar
 * 4. Checklist validation
 * 5. Shake animation for weak passwords
 */

// ========================================
// DOM Elements Selection
// ========================================

// Get references to all DOM elements we need to manipulate
const passwordInput = document.getElementById('passwordInput');
const toggleBtn = document.getElementById('toggleBtn');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');
const checklistItems = document.querySelectorAll('.check-item');
const card = document.querySelector('.card');

// ========================================
// Regular Expressions for Validation
// ========================================

// These patterns are used to check if password meets each requirement
const patterns = {
    // At least 8 characters
    length: /.{8,}/,
    
    // Contains at least one uppercase letter (A-Z)
    uppercase: /[A-Z]/,
    
    // Contains at least one lowercase letter (a-z)
    lowercase: /[a-z]/,
    
    // Contains at least one number (0-9)
    number: /[0-9]/,
    
    // Contains at least one special character
    // Special characters: ! @ # $ % ^ & *
    special: /[!@#$%^&*]/
};

// ========================================
// Password Strength Calculation
// ========================================

/**
 * Calculates the strength of a password based on multiple criteria
 * 
 * Strength Levels:
 * - Weak: Less than 6 characters
 * - Medium: 6-8 characters with at least 2 conditions met
 * - Strong: 8+ characters with at least 4 conditions met
 * - Very Strong: 12+ characters with all 5 conditions met
 * 
 * @param {string} password - The password to check
 * @returns {object} - Object containing strength level and met conditions count
 */
function calculateStrength(password) {
    // If password is empty, return default weak state
    if (!password) {
        return { level: 'empty', metCount: 0 };
    }
    
    // Check each condition and count how many are met
    // The 'test()' method returns true if the pattern matches the password
    const metConditions = {
        length: patterns.length.test(password),
        uppercase: patterns.uppercase.test(password),
        lowercase: patterns.lowercase.test(password),
        number: patterns.number.test(password),
        special: patterns.special.test(password)
    };
    
    // Count how many conditions are satisfied
    const metCount = Object.values(metConditions).filter(Boolean).length;
    
    // Get password length
    const length = password.length;
    
    // Determine strength level based on requirements
    let level;
    
    if (length < 6) {
        // Less than 6 characters = Weak
        level = 'weak';
    } else if (length >= 6 && length < 8) {
        // 6-8 characters: check how many conditions met
        if (metCount >= 2) {
            level = 'medium';
        } else {
            level = 'weak';
        }
    } else if (length >= 8 && length < 12) {
        // 8-12 characters: need at least 4 conditions for Strong
        if (metCount >= 4) {
            level = 'strong';
        } else if (metCount >= 2) {
            level = 'medium';
        } else {
            level = 'weak';
        }
    } else {
        // 12+ characters: the ultimate test!
        if (metCount === 5) {
            level = 'very-strong';
        } else if (metCount >= 4) {
            level = 'strong';
        } else if (metCount >= 2) {
            level = 'medium';
        } else {
            level = 'weak';
        }
    }
    
    return { level, metCount };
}

// ========================================
// UI Update Functions
// ========================================

/**
 * Updates the strength indicator bar and text based on password level
 * @param {string} level - The strength level (weak, medium, strong, very-strong)
 */
function updateStrengthUI(level) {
    // Remove all existing strength classes
    strengthFill.className = 'strength-fill';
    strengthText.className = 'strength-text';
    
    // Add the appropriate class based on level
    if (level !== 'empty') {
        strengthFill.classList.add(level);
        strengthText.classList.add(level);
    }
    
    // Update the strength text based on level
    const strengthMessages = {
        'weak': 'Weak',
        'medium': 'Medium',
        'strong': 'Strong',
        'very-strong': 'Very Strong',
        'empty': 'Enter a password'
    };
    
    strengthText.textContent = strengthMessages[level] || 'Enter a password';
}

/**
 * Updates the checklist items to show which requirements are met
 * @param {string} password - The password to check against
 */
function updateChecklist(password) {
    // Loop through each checklist item and update its state
    checklistItems.forEach(item => {
        // Get the rule type from data attribute (e.g., "length", "uppercase")
        const rule = item.getAttribute('data-rule');
        
        // Test if password meets this rule
        const isMet = patterns[rule].test(password);
        
        // Add or remove 'active' class based on result
        if (isMet) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

/**
 * Triggers a shake animation on the card when password is very weak
 * Used as a visual feedback for extremely weak passwords
 */
function triggerShakeAnimation() {
    // Remove the class first (in case it's already there)
    card.classList.remove('shake');
    
    // Force a reflow to restart the animation
    void card.offsetWidth;
    
    // Add the shake class
    card.classList.add('shake');
    
    // Remove the class after animation completes
    setTimeout(() => {
        card.classList.remove('shake');
    }, 500);
}

// ========================================
// Event Handlers
// ========================================

/**
 * Main handler for password input changes
 * This function is called every time the user types in the password field
 */
function handlePasswordInput() {
    const password = passwordInput.value;
    
    // Calculate the strength of current password
    const { level, metCount } = calculateStrength(password);
    
    // Update the UI with the new strength level
    updateStrengthUI(level);
    
    // Update checklist to show which requirements are met
    updateChecklist(password);
    
    // Trigger shake animation if password is extremely weak (less than 6 chars)
    // but only when there's actual input
    if (password.length > 0 && password.length < 6) {
        triggerShakeAnimation();
    }
}

/**
 * Toggles between show and hide password
 * Changes the input type and updates the button icon
 */
function handleTogglePassword() {
    // Check current input type
    const isPassword = passwordInput.type === 'password';
    
    // Toggle between password and text type
    passwordInput.type = isPassword ? 'text' : 'password';
    
    // Update button text/icon (you could use an eye icon here)
    const eyeIcon = toggleBtn.querySelector('.eye-icon');
    eyeIcon.textContent = isPassword ? '🙈' : '👁';
}

// ========================================
// Event Listeners
// ========================================

// Listen for password input changes (real-time checking)
passwordInput.addEventListener('input', handlePasswordInput);

// Listen for toggle button click
toggleBtn.addEventListener('click', handleTogglePassword);

// ========================================
// Initialization
// ========================================

// Initialize the UI with default state when page loads
function init() {
    // Reset strength indicator
    updateStrengthUI('empty');
    
    // Reset checklist
    updateChecklist('');
}

// Run initialization
init();

/**
 * ========================================
 * End of Password Strength Checker Script
 * ========================================
 */
