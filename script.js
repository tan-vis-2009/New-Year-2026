class NewYearGift {
    constructor() {
        this.stages = {
            heart: document.getElementById('heartContainer'),
            notes: document.getElementById('notesStage'),
            message: document.getElementById('messageStage')
        };
        this.gift = document.getElementById('gift');
        this.giftContainer = document.getElementById('giftContainer');
        this.giftEnabled = false;

        this.init();
    }

    init() {
        this.setupHeart();
        this.setupNotes();
        this.setupGift();
    }

    setupHeart() {
        const heart = document.getElementById('heart');

        heart.addEventListener('click', (e) => {
            e.stopPropagation();
            heart.classList.add('heart-expand');

            setTimeout(() => {
                this.showNotes();
            }, 2000);
        });
    }

    showNotes() {
        this.stages.heart.style.display = 'none';
        this.stages.notes.classList.remove('hidden');
        this.makeNotesDraggable();
    }

    makeNotesDraggable() {
        const notes = document.querySelectorAll('.note');

        notes.forEach(note => {
            let isDragging = false;
            let startX, startY, initialX, initialY;

            const dragStart = (e) => {
                const clientX = e.clientX || (e.touches && e.touches[0].clientX);
                const clientY = e.clientY || (e.touches && e.touches[0].clientY);
                if (clientX == null || clientY == null) return;

                initialX = clientX;
                initialY = clientY;

                const rect = note.getBoundingClientRect();
                startX = rect.left;
                startY = rect.top;

                isDragging = true;
                note.style.transition = 'none';
            };

            const drag = (e) => {
                if (!isDragging) return;
                e.preventDefault();

                const clientX = e.clientX || (e.touches && e.touches[0].clientX);
                const clientY = e.clientY || (e.touches && e.touches[0].clientY);
                if (clientX == null || clientY == null) return;

                const diffX = clientX - initialX;
                const diffY = clientY - initialY;

                note.style.left = (startX + diffX) + 'px';
                note.style.top = (startY + diffY) + 'px';
                note.style.transform = 'none';  // remove original rotate when moved
            };

            const dragEnd = () => {
                if (!isDragging) return;
                isDragging = false;
                note.style.transition = 'transform 0.2s ease';

                this.checkIfAllNotesMoved();
            };

            // Mouse
            note.addEventListener('mousedown', dragStart);
            document.addEventListener('mousemove', drag);
            document.addEventListener('mouseup', dragEnd);

            // Touch
            note.addEventListener('touchstart', dragStart, { passive: false });
            document.addEventListener('touchmove', drag, { passive: false });
            document.addEventListener('touchend', dragEnd);
        });
    }

    checkIfAllNotesMoved() {
        const notes = document.querySelectorAll('.note');
        const giftRect = this.giftContainer.getBoundingClientRect();

        let allMoved = true;

        notes.forEach(note => {
            const rect = note.getBoundingClientRect();
            // If still overlapping gift area, then not moved away
            const overlapping =
                rect.top < giftRect.bottom &&
                rect.bottom > giftRect.top &&
                rect.left < giftRect.right &&
                rect.right > giftRect.left;

            if (overlapping) {
                allMoved = false;
            }
        });

        if (allMoved) {
            this.enableGift();
        }
    }

    enableGift() {
        this.giftEnabled = true;
        this.gift.classList.add('enabled');
    }

    setupGift() {
        this.gift.addEventListener('click', () => {
            if (!this.giftEnabled) return;

            const light = document.createElement('div');
            light.className = 'light-burst';
            document.body.appendChild(light);

            setTimeout(() => {
                this.showMessage();
                light.remove();
            }, 1000);
        });
    }

    showMessage() {
        this.stages.notes.style.display = 'none';
        this.stages.message.classList.remove('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new NewYearGift();
});
