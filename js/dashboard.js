// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('ptahoPayUser'));
    if (!user) {
        window.location.href = 'index.html';
        return;
    }

    // Initialize dashboard
    initializeDashboard();
    
    // Setup card button event listeners
    setupCardButton();
    
    // Setup view balance button
    setupViewBalanceButton();
});

let balanceVisible = false;

function initializeDashboard() {
    const user = JSON.parse(localStorage.getItem('ptahoPayUser'));
    
    // Initialize balance display
    const balanceAmount = document.getElementById('balanceAmount');
    if (balanceAmount) {
        balanceAmount.textContent = '৳ ****';
    }
    
    // Setup other event listeners
    setupEventListeners();
}

function setupCardButton() {
    console.log('Setting up card button...');
    
    // Setup nav bar card button
    const centerNavItem = document.querySelector('.center-nav-item');
    const centerButton = document.querySelector('.center-button');
    
    if (centerNavItem) {
        // Remove any existing event listeners
        centerNavItem.onclick = null;
        
        centerNavItem.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Nav card button clicked');
            showAddCard();
        });
        
        // Also add onclick as backup
        centerNavItem.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Nav card button onclick triggered');
            showAddCard();
        };
        
        console.log('Nav card button event listener added');
    } else {
        console.error('Center nav item not found');
    }
    
    if (centerButton) {
        centerButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Center button clicked');
            showAddCard();
        });
        
        // Also add onclick as backup
        centerButton.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Center button onclick triggered');
            showAddCard();
        };
        
        console.log('Center button event listener added');
    } else {
        console.error('Center button not found');
    }
    
    // Setup service card button
    const serviceCardBtn = document.querySelector('.service-item.small:last-child');
    if (serviceCardBtn) {
        serviceCardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Service card button clicked');
            showAddCard();
        });
        console.log('Service card button event listener added');
    } else {
        console.error('Service card button not found');
    }
}

function setupViewBalanceButton() {
    // This function is called but not needed for card functionality
    console.log('View balance button setup complete');
}

function setupEventListeners() {
    // Quick actions
    const actionItems = document.querySelectorAll('.action-item');
    actionItems.forEach(item => {
        item.addEventListener('click', function() {
            const actionName = this.querySelector('span').textContent;
            showActionDemo(actionName);
        });
    });
    
    // Service items (except card service)
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach(item => {
        const serviceName = item.querySelector('h3')?.textContent;
        if (serviceName && serviceName !== 'Pay Cards') {
            item.addEventListener('click', function() {
                alert(`${serviceName} feature is coming soon! This is a demo version.`);
            });
        }
    });
    
    // Add money button
    const addMoneyBtn = document.querySelector('.add-money-btn');
    if (addMoneyBtn) {
        addMoneyBtn.addEventListener('click', function() {
            alert('Add Money feature is coming soon! This is a demo version.');
        });
    }
}

// Toggle balance visibility
function toggleBalance() {
    const user = JSON.parse(localStorage.getItem('ptahoPayUser'));
    const viewBalanceBtn = document.querySelector('.view-balance-btn');
    const balanceAmount = document.getElementById('balanceAmount');
    
    if (balanceVisible) {
        // Hide balance
        viewBalanceBtn.innerHTML = '<span class="eye-icon">👁</span><span>View Balance</span>';
        balanceAmount.textContent = '৳ ****';
        balanceVisible = false;
    } else {
        // Show balance
        viewBalanceBtn.innerHTML = '<span class="eye-icon">🙈</span><span>Hide Balance</span>';
        balanceAmount.textContent = `৳ ${user.balance.toLocaleString()}`;
        balanceVisible = true;
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            if (balanceVisible) {
                viewBalanceBtn.innerHTML = '<span class="eye-icon">👁</span><span>View Balance</span>';
                balanceAmount.textContent = '৳ ****';
                balanceVisible = false;
            }
        }, 5000);
    }
}

// Card functionality
function showAddCard() {
    console.log('showAddCard function called');
    const passwordModal = document.getElementById('passwordModal');
    if (passwordModal) {
        passwordModal.style.display = 'block';
        console.log('Password modal shown');
    } else {
        console.error('Password modal not found');
    }
}

function closeCardModal() {
    const cardModal = document.getElementById('cardModal');
    if (cardModal) {
        cardModal.style.display = 'none';
    }
}

function showCard() {
    closeCardModal();
    showAddCard();
}

function closePasswordModal() {
    const passwordModal = document.getElementById('passwordModal');
    if (passwordModal) {
        passwordModal.style.display = 'none';
    }
    const cardPassword = document.getElementById('cardPassword');
    if (cardPassword) {
        cardPassword.value = '';
    }
}

function verifyPassword() {
    const password = document.getElementById('cardPassword').value;
    
    // Demo password verification
    if (password === '579214' || password === 'demo123') {
        closePasswordModal();
        displayCard();
    } else {
        alert('Incorrect password! Try: 579214');
    }
}

function displayCard() {
    console.log('Displaying card...');
    
    // Get user data for personalized card
    const user = JSON.parse(localStorage.getItem('ptahoPayUser'));
    
    // Show card with demo data
    const cardDisplay = document.getElementById('cardDisplay');
    const cardNumber = document.getElementById('cardNumber');
    const cardHolder = document.getElementById('cardHolder');
    const cardCvvBack = document.getElementById('cardCvvBack');
    const cardExpiryBack = document.getElementById('cardExpiryBack');
    
    // Set card data with user information
    if (cardNumber) {
        cardNumber.textContent = '4532 1234 5678 9012';
        cardNumber.style.fontSize = '18px';
        cardNumber.style.fontWeight = '600';
        cardNumber.style.letterSpacing = '2px';
    }
    
    if (cardHolder) {
        // Use user's name if available, otherwise default
        const holderName = user?.name ? user.name.toUpperCase() : 'MD HDEN ALI LEBU MIA';
        cardHolder.textContent = holderName;
        cardHolder.style.fontSize = '12px';
        cardHolder.style.fontWeight = '700';
        cardHolder.style.letterSpacing = '1px';
    }
    
    // Set balance bar
    const balanceValueBar = document.getElementById('balanceValueBar');
    if (balanceValueBar) {
        const balance = user?.balance ? `৳ ${user.balance.toLocaleString()}` : '৳ 64,000.00';
        balanceValueBar.textContent = balance;
        console.log('Balance bar set:', balanceValueBar.textContent);
    }
    
    // Set balance progress
    const balanceProgress = document.getElementById('balanceProgress');
    if (balanceProgress) {
        const currentBalance = user?.balance || 64000;
        const dailyLimit = 100000;
        const progressPercentage = ((currentBalance / dailyLimit) * 100);
        balanceProgress.style.width = `${progressPercentage}%`;
        console.log('Balance progress set:', progressPercentage + '%');
    }
    
    // Set front expiry
    const cardExpiryFront = document.getElementById('cardExpiryFront');
    if (cardExpiryFront) {
        cardExpiryFront.textContent = '12/28';
        console.log('Front Expiry set:', cardExpiryFront.textContent);
    }
    
    // Set back CVV
    if (cardCvvBack) {
        cardCvvBack.textContent = '123';
        console.log('Back CVV set:', cardCvvBack.textContent);
    }
    
    // Set back expiry
    if (cardExpiryBack) {
        cardExpiryBack.textContent = '12/28';
        console.log('Back Expiry set:', cardExpiryBack.textContent);
    }
    
    // Show card display with animation
    if (cardDisplay) {
        cardDisplay.style.display = 'flex';
        cardDisplay.style.animation = 'cardEntrance 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        console.log('Card display shown');
        
        // Setup card flip functionality
        setupCardFlip();
        
        // Force visibility of all card elements after a short delay
        setTimeout(() => {
            forceCardElementsVisibility();
        }, 100);
    }
    
    // Start countdown timer
    startCardTimer();
    
    // Auto hide after 20 seconds (increased time)
    setTimeout(() => {
        if (cardDisplay && cardDisplay.style.display !== 'none') {
            cardDisplay.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                cardDisplay.style.display = 'none';
            }, 300);
        }
    }, 20000);
    
    // Click to close
    cardDisplay.addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                this.style.display = 'none';
            }, 300);
        }
    });
}

// Setup card flip functionality
function setupCardFlip() {
    const cardFlipContainer = document.getElementById('cardFlipContainer');
    const flipIndicators = document.querySelectorAll('.flip-indicator');
    
    if (cardFlipContainer) {
        // Add click event to flip container
        cardFlipContainer.addEventListener('click', function(e) {
            // Don't flip if clicking on action buttons
            if (e.target.closest('.card-actions') || e.target.closest('.card-timer-section')) {
                return;
            }
            
            flipCard();
        });
        
        // Add click events to flip indicators
        flipIndicators.forEach(indicator => {
            indicator.addEventListener('click', function(e) {
                e.stopPropagation();
                flipCard();
            });
        });
        
        console.log('Card flip functionality setup complete');
    }
}

// Flip card function
function flipCard() {
    const cardFlipContainer = document.getElementById('cardFlipContainer');
    
    if (cardFlipContainer) {
        cardFlipContainer.classList.toggle('flipped');
        
        // Add haptic feedback (if supported)
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
        
        console.log('Card flipped:', cardFlipContainer.classList.contains('flipped') ? 'Back' : 'Front');
    }
}

// Force all card elements to be visible
function forceCardElementsVisibility() {
    console.log('Forcing card elements visibility...');
    
    // Force Back CVV visibility
    const cvvBackElement = document.getElementById('cardCvvBack');
    if (cvvBackElement) {
        cvvBackElement.style.cssText = `
            font-family: 'Courier New', monospace !important;
            font-size: 16px !important;
            font-weight: 900 !important;
            color: #333 !important;
            background: white !important;
            padding: 6px 10px !important;
            border-radius: 4px !important;
            border: 2px solid #4A90E2 !important;
            text-align: center !important;
            letter-spacing: 2px !important;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2) !important;
            margin-top: 4px !important;
            display: block !important;
            visibility: visible !important;
            opacity: 1 !important;
        `;
        console.log('Back CVV forced visible:', cvvBackElement.textContent);
    }
    
    // Force Back Expiry visibility
    const expiryBackElement = document.getElementById('cardExpiryBack');
    if (expiryBackElement) {
        expiryBackElement.style.cssText = `
            font-family: 'Courier New', monospace !important;
            font-size: 12px !important;
            font-weight: 700 !important;
            letter-spacing: 1px !important;
            color: white !important;
            display: block !important;
            visibility: visible !important;
            opacity: 1 !important;
        `;
        console.log('Back Expiry forced visible:', expiryBackElement.textContent);
    }
}

// Card activation timer
function startCardTimer() {
    const timerElement = document.getElementById('cardTimer');
    if (!timerElement) return;
    
    let hours = 42;
    let minutes = 0;
    let seconds = 0;
    
    const timer = setInterval(() => {
        if (seconds > 0) {
            seconds--;
        } else if (minutes > 0) {
            minutes--;
            seconds = 59;
        } else if (hours > 0) {
            hours--;
            minutes = 59;
            seconds = 59;
        } else {
            clearInterval(timer);
            timerElement.textContent = 'Card Activated!';
            return;
        }
        
        timerElement.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

function showActionDemo(actionName) {
    alert(`${actionName} feature is coming soon! This is a demo version.`);
}

// Card Action Functions
function sendMoney() {
    showActionModal('Send Money', 'Enter recipient details and amount to send money from your card.');
}

function mobileRecharge() {
    showActionModal('Mobile Recharge', 'Select your mobile operator and enter the amount to recharge.');
}

function makePayment() {
    showActionModal('Make Payment', 'Scan QR code or enter merchant details to make a payment.');
}

function showActionModal(title, message) {
    const modal = document.createElement('div');
    modal.className = 'action-modal';
    modal.innerHTML = `
        <div class="action-modal-content">
            <div class="action-modal-header">
                <h3>${title}</h3>
                <span class="action-close" onclick="closeActionModal()">&times;</span>
            </div>
            <div class="action-modal-body">
                <p>${message}</p>
                <div class="demo-notice">
                    <strong>Demo Mode:</strong> This is a demonstration. No real transactions will be processed.
                </div>
                <button class="btn-primary" onclick="closeActionModal()">Got it</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        closeActionModal();
    }, 5000);
}

function closeActionModal() {
    const modal = document.querySelector('.action-modal');
    if (modal) {
        modal.remove();
    }
}

// Add Money function
function addMoney() {
    showActionModal('Add Money', 'Select your preferred method to add money to your account.');
}

// Logout functionality
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('ptahoPayUser');
        window.location.href = 'index.html';
    }
}

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    const cardModal = document.getElementById('cardModal');
    const passwordModal = document.getElementById('passwordModal');
    
    if (event.target === cardModal) {
        closeCardModal();
    }
    if (event.target === passwordModal) {
        closePasswordModal();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeCardModal();
        closePasswordModal();
        closeActionModal();
        const cardDisplay = document.getElementById('cardDisplay');
        if (cardDisplay) {
            cardDisplay.style.display = 'none';
        }
    }
});

// Make functions globally available
window.showAddCard = showAddCard;
window.toggleBalance = toggleBalance;
window.verifyPassword = verifyPassword;
window.closePasswordModal = closePasswordModal;
window.closeCardModal = closeCardModal;
window.addMoney = addMoney;
window.sendMoney = sendMoney;
window.mobileRecharge = mobileRecharge;
window.makePayment = makePayment;