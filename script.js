document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Basic validation
    if(username.trim() === '' || password.trim() === '') {
        alert('Please enter both username and password');
        return;
    }
    
    // Simulate login process
    const button = this.querySelector('button');
    const originalText = button.textContent;
    
    button.textContent = 'Signing in...';
    button.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        alert(`Login attempt for user: ${username}\nIn a real application, this would connect to Roblox servers`);
        button.textContent = originalText;
        button.disabled = false;
    }, 1500);
});

// Add keyboard support
document.addEventListener('keydown', function(e) {
    if(e.key === 'Enter') {
        document.getElementById('loginForm').dispatchEvent(new Event('submit'));
    }
});
