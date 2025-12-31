class NewYearGift {
    constructor() {
        this.stages = {
            heart: document.getElementById('heartContainer'),
            gift: document.getElementById('giftStage'),
            message: document.getElementById('messageStage')
        };
        
        this.init();
    }

    init() {
        this.setupHeart();
    }

    setupHeart() {
        const heart = document.getElementById('heart');

        heart.addEventListener('click', (e) => {
            e.stopPropagation();
            heart.classList.add('heart-expand');

            // Show gift after heart animation
            setTimeout(() => {
                this.stages.heart.style.display = 'none';
                this.stages.gift.classList.remove('hidden');
            }, 2000);
        });

        // Auto-click gift after 3 seconds (optional)
        setTimeout(() => {
            const giftButton = document.getElementById('giftButton');
            if (giftButton && !this.stages.gift.classList.contains('hidden')) {
                const light = document.createElement('div');
                light.className = 'light-burst';
                document.body.appendChild(light);

                setTimeout(() => {
                    this.showMessage();
                    light.remove();
                }, 1000);
            }
        }, 5000); // 5 seconds total: 2s heart + 3s gift visible
    }

    showMessage() {
        this.stages.gift.style.display = 'none';
        this.stages.message.classList.remove('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new NewYearGift();
});
