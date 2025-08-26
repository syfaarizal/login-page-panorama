let isSignUp = true;

function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

function toggleForm() {
    const form = document.getElementById('authForm');
    const title = document.querySelector('.login-form h1');
    const subtitle = document.querySelector('.login-form > p');
    const submitBtn = document.querySelector('.submit-btn');
    const divider = document.querySelector('.divider');

    if (isSignUp) {
        title.textContent = 'Log In';
        subtitle.innerHTML = 'Don\'t have an account? <a href="#" onclick="toggleForm()">Sign up</a>';
        submitBtn.textContent = 'Log In';
        divider.textContent = 'or log in with';
        isSignUp = false;
    } else {
        title.textContent = 'Sign Up';
        subtitle.innerHTML = 'Already have an account? <a href="#" onclick="toggleForm()">Log in</a>';
        submitBtn.textContent = 'Sign Up';
        divider.textContent = 'or sign up with';
        isSignUp = true;
    }
}

function handleSubmit(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Add loading state
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        alert(`${isSignUp ? 'Sign up' : 'Login'} successful for ${email}!`);
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    const navLinks = document.getElementById('navLinks');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (!nav.contains(event.target) && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
});

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});