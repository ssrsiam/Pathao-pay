// Admin Panel JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Demo admin credentials
    const adminCredentials = {
        username: 'admin',
        password: 'admin123'
    };

    // Demo users data
    const demoUsers = [
        {
            id: 'USR001',
            name: 'John Doe',
            email: 'john.doe@email.com',
            phone: '01712345678',
            balance: 15750.50,
            status: 'Active'
        },
        {
            id: 'USR002',
            name: 'Jane Smith',
            email: 'jane.smith@email.com',
            phone: '01798765432',
            balance: 8920.75,
            status: 'Active'
        },
        {
            id: 'USR003',
            name: 'Mike Johnson',
            email: 'mike.johnson@email.com',
            phone: '01634567890',
            balance: 2340.25,
            status: 'Suspended'
        },
        {
            id: 'USR004',
            name: 'Sarah Wilson',
            email: 'sarah.wilson@email.com',
            phone: '01556789012',
            balance: 12500.00,
            status: 'Active'
        },
        {
            id: 'USR005',
            name: 'David Brown',
            email: 'david.brown@email.com',
            phone: '01445678901',
            balance: 750.30,
            status: 'Pending'
        }
    ];

    // Store demo users in localStorage if not exists
    if (!localStorage.getItem('adminUsers')) {
        localStorage.setItem('adminUsers', JSON.stringify(demoUsers));
    }

    // Admin login handler
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;
            
            if (username === adminCredentials.username && password === adminCredentials.password) {
                // Store admin session
                localStorage.setItem('ptahoPayAdmin', 'true');
                showAdminDashboard();
            } else {
                alert('Invalid admin credentials! Try: admin / admin123');
            }
        });
    }

    // Check if admin is already logged in
    if (localStorage.getItem('ptahoPayAdmin')) {
        showAdminDashboard();
    }

    // Initialize users table if dashboard is visible
    if (document.getElementById('adminDashboard').style.display !== 'none') {
        loadUsersTable();
    }
});

function showAdminDashboard() {
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    loadUsersTable();
}

function loadUsersTable() {
    const users = JSON.parse(localStorage.getItem('adminUsers'));
    const tableBody = document.getElementById('usersTableBody');
    
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>৳ ${user.balance.toLocaleString()}</td>
            <td><span class="status-badge status-${user.status.toLowerCase()}">${user.status}</span></td>
            <td>
                <button class="action-btn" onclick="editUser('${user.id}')">Edit</button>
                <button class="action-btn delete" onclick="deleteUser('${user.id}')">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

let currentEditUserId = null;

function editUser(userId) {
    const users = JSON.parse(localStorage.getItem('adminUsers'));
    const user = users.find(u => u.id === userId);
    
    if (!user) return;
    
    currentEditUserId = userId;
    
    // Populate edit form
    document.getElementById('editUserName').value = user.name;
    document.getElementById('editUserEmail').value = user.email;
    document.getElementById('editUserPhone').value = user.phone;
    document.getElementById('editUserBalance').value = user.balance;
    document.getElementById('editUserStatus').value = user.status;
    
    // Show modal
    document.getElementById('editUserModal').style.display = 'block';
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        let users = JSON.parse(localStorage.getItem('adminUsers'));
        users = users.filter(u => u.id !== userId);
        localStorage.setItem('adminUsers', JSON.stringify(users));
        loadUsersTable();
        alert('User deleted successfully!');
    }
}

function closeEditModal() {
    document.getElementById('editUserModal').style.display = 'none';
    currentEditUserId = null;
}

// Edit user form handler
document.addEventListener('DOMContentLoaded', function() {
    const editUserForm = document.getElementById('editUserForm');
    if (editUserForm) {
        editUserForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!currentEditUserId) return;
            
            const users = JSON.parse(localStorage.getItem('adminUsers'));
            const userIndex = users.findIndex(u => u.id === currentEditUserId);
            
            if (userIndex === -1) return;
            
            // Update user data
            users[userIndex] = {
                ...users[userIndex],
                name: document.getElementById('editUserName').value,
                email: document.getElementById('editUserEmail').value,
                phone: document.getElementById('editUserPhone').value,
                balance: parseFloat(document.getElementById('editUserBalance').value),
                status: document.getElementById('editUserStatus').value
            };
            
            // Save and refresh
            localStorage.setItem('adminUsers', JSON.stringify(users));
            loadUsersTable();
            closeEditModal();
            alert('User updated successfully!');
        });
    }
});

function adminLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('ptahoPayAdmin');
        document.getElementById('adminLogin').style.display = 'block';
        document.getElementById('adminDashboard').style.display = 'none';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const editModal = document.getElementById('editUserModal');
    if (event.target === editModal) {
        closeEditModal();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeEditModal();
    }
});

// Update stats dynamically
function updateStats() {
    const users = JSON.parse(localStorage.getItem('adminUsers')) || [];
    
    const totalUsers = users.length;
    const activeCards = users.filter(u => u.status === 'Active').length;
    const totalBalance = users.reduce((sum, user) => sum + user.balance, 0);
    const transactionsToday = Math.floor(Math.random() * 200) + 100; // Random demo data
    
    // Update DOM if elements exist
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length >= 4) {
        statNumbers[0].textContent = totalUsers.toLocaleString();
        statNumbers[1].textContent = activeCards.toLocaleString();
        statNumbers[2].textContent = `৳ ${totalBalance.toLocaleString()}`;
        statNumbers[3].textContent = transactionsToday.toLocaleString();
    }
}

// Update stats when dashboard loads
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(updateStats, 500);
});