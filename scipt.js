// Add a simple flying animation using Lottie
document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('animation-container');
    
    // Use a free bird/drone animation from Lottie
    container.innerHTML = `
        <lottie-player 
            src="https://assets1.lottiefiles.com/packages/lf20_sk5h1kfn.json" 
            background="transparent" 
            speed="1" 
            loop 
            autoplay>
        </lottie-player>
    `;
    
    // Add scroll animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    document.querySelectorAll('.feature').forEach((el) => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});