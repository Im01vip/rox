// app.js
document.addEventListener('DOMContentLoaded', () => {
    const WebApp = window.Telegram.WebApp;
    
    // Initialize Telegram Mini App
    WebApp.ready();
    WebApp.expand(); // Full screen mode
    
    // Get user data
    const initData = WebApp.initDataUnsafe || {};
    const username = initData.user ? initData.user.username || 'User' : 'User';
    document.getElementById('username').textContent = username;
    
    // Theme adjustment (match Telegram theme)
    const theme = WebApp.themeParams;
    if (theme.bg_color) {
        document.body.style.backgroundColor = theme.bg_color;
    }
    
    // Tap to Earn logic
    let balance = 0;
    const balanceElement = document.getElementById('balance');
    const tapButton = document.getElementById('tap-button');
    
    tapButton.addEventListener('click', () => {
        balance += 1; // Simple increment, real logic later (e.g., backend)
        balanceElement.textContent = balance;
        WebApp.HapticFeedback.impactOccurred('light'); // Vibration feedback
    });
    
    // Optional: Send data back to bot if needed
    // WebApp.MainButton.setText('Save Balance').onClick(() => WebApp.sendData({ balance }));
});