// Authentication JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Demo users data
    const demoUsers = [
        {
            phone: '01614868908',
            email: 'mdhdenalijlebu@email.com',
            password: '579214',
            name: 'MD HDEN ALI LEBU MIA'
        },
        {
            phone: '01712345678',
            email: 'john.doe@email.com',
            password: 'password123',
            name: 'John Doe'
        }
    ];

    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const identifier = document.getElementById('loginIdentifier').value;
            const password = document.getElementById('loginPassword').value;
            
            // Demo authentication - check against demo users
            const user = demoUsers.find(u => 
                (u.phone === identifier || u.email === identifier) && u.password === password
            );
            
            if (user || (identifier === 'demo' && password === 'demo123')) {
                // Store user session
                localStorage.setItem('ptahoPayUser', JSON.stringify({
                    name: user ? user.name : 'Demo User',
                    email: user ? user.email : 'demo@ptahopay.com',
                    phone: user ? user.phone : '01700000000',
                    balance: user ? 37060 : 15750.50
                }));
                
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('ভুল তথ্য! ডেমো লগইন: 01614868908 / 579214');
            }
        });
    }

    // Register form handler
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const phone = document.getElementById('registerPhone').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Basic validation
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            if (password.length < 6) {
                alert('Password must be at least 6 characters long!');
                return;
            }
            
            // Simulate registration success
            alert('Account created successfully! You can now login.');
            showLogin();
        });
    }
});

// Navigation functions
function showRegister() {
    window.location.href = 'register.html';
}

function showLogin() {
    window.location.href = 'index.html';
}

// Check if user is already logged in
function checkAuthStatus() {
    const user = localStorage.getItem('ptahoPayUser');
    if (user && (window.location.pathname.includes('index.html') || window.location.pathname === '/')) {
        window.location.href = 'dashboard.html';
    }
}