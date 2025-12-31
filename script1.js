document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('cardContainer');
    const faces = container.querySelectorAll('.card');
    let currentFace = 0; // 0=front, 1=right, 2=left
    
    const cycleFaces = (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        // Hide all faces
        faces.forEach(face => face.classList.remove('active'));
        
        // Show next face
        currentFace = (currentFace + 1) % 3;
        faces[currentFace].classList.add('active');
        
        // Sparkles on front face only
        if (currentFace === 0) {
            createSparkles();
        }
    };
    
    container.addEventListener('pointerdown', cycleFaces);
    
    const createSparkles = () => {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: fixed;
                    width: 6px; height: 6px;
                    background: #ffd700;
                    border-radius: 50%;
                    pointer-events: none;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    animation: sparkle 1s ease-out forwards;
                    z-index: 100;
                    font-size: 12px;
                `;
                sparkle.innerHTML = '✨';
                document.body.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 1000);
            }, i * 50);
        }
    };
});
