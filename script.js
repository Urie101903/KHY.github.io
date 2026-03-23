// Custom cursor
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Rose bloom
function bloomRose() {
    const rose = document.getElementById('rose');
    rose.classList.add('clicked');
    createParticles('💖', 8);
    setTimeout(() => rose.classList.remove('clicked'), 600);
}

// Add click event to rose
document.getElementById('rose').addEventListener('click', bloomRose);

// Reveal letter
function revealLetter() {
    const letter = document.getElementById('letter');
    letter.classList.add('revealed');
    createParticles('🌹', 12);
}

// Add click event to letter
document.getElementById('letter').addEventListener('click', revealLetter);

// Create floating particles
function createParticles(emoji, count) {
    const particlesContainer = document.getElementById('particles');
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.innerHTML = emoji;
            particle.style.left = Math.random() * 100 + '%';
            particle.style.fontSize = (Math.random() * 0.8 + 0.8) + 'em';
            particle.style.animationDuration = (Math.random() * 2 + 3) + 's';
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 5000);
        }, i * 100);
    }
}

// Hearts explosion
function createHearts() {
    createParticles('💖', 20);
    createParticles('💕', 15);
    createParticles('💝', 12);
    createParticles('🌹', 10);
    
    // Screen shake
    document.body.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);
}

// Initial particles
setTimeout(() => createParticles('✨', 5), 500);