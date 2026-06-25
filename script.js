const app = {
    currentScreen: 1,
    
    init() {
        this.bindEvents();
    },

    bindEvents() {
        // Password Screen
        const unlockBtn = document.getElementById('unlock-btn');
        if (unlockBtn) {
            unlockBtn.addEventListener('click', () => this.handleUnlock());
        }

        // Bottom Navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const target = parseInt(item.getAttribute('data-target'));
                
                // Update active state
                navItems.forEach(nav => nav.classList.remove('active'));
                if(!item.classList.contains('main-action')) {
                    item.classList.add('active');
                }

                this.navigateTo(target);
            });
        });

        // Time Capsule Tabs
        const capsuleTabs = document.querySelectorAll('#screen-7 .toggle-tabs .tab');
        const toggleBg = document.querySelector('#screen-7 .toggle-bg');
        capsuleTabs.forEach((tab, index) => {
            tab.addEventListener('click', () => {
                capsuleTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                if(index === 0) {
                    toggleBg.style.transform = 'translateX(0)';
                } else {
                    toggleBg.style.transform = 'translateX(100%)';
                }
            });
        });

        // Music Player Logic
        const musicToggleBtn = document.getElementById('music-toggle-btn');
        const musicModal = document.getElementById('music-modal');
        const closeMusicBtn = document.getElementById('close-music-btn');
        const playPauseBtn = document.getElementById('play-pause-btn');
        const bgMusic = document.getElementById('bg-music');

        if (musicToggleBtn && musicModal) {
            musicToggleBtn.addEventListener('click', () => {
                musicModal.classList.remove('hidden-modal');
            });
        }

        if (closeMusicBtn && musicModal) {
            closeMusicBtn.addEventListener('click', () => {
                musicModal.classList.add('hidden-modal');
            });
        }

        if (playPauseBtn && bgMusic) {
            playPauseBtn.addEventListener('click', () => {
                if (bgMusic.paused) {
                    bgMusic.play();
                    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
                } else {
                    bgMusic.pause();
                    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                }
            });
        }
    },

    handleUnlock() {
        const input = document.getElementById('password-input');
        const hint = document.getElementById('login-hint');
        
        // Check if the password is "are yrr"
        if (input.value.toLowerCase().trim() === 'are yrr') {
            if (hint) hint.innerText = "Unlocking...";
            this.navigateTo(2);
            this.simulateLoading();
        } else {
            input.style.borderColor = 'red';
            if (hint) {
                hint.innerText = "kuttiii sahi se sochoo paglet meri 🙄";
                hint.style.color = "#ff4d4d";
                
                setTimeout(() => {
                    input.style.borderColor = 'rgba(255,255,255,0.2)';
                    hint.innerText = "Psst... it's something only we know 🤫";
                    hint.style.color = "var(--text-muted)";
                }, 2500);
            } else {
                setTimeout(() => input.style.borderColor = 'rgba(255,255,255,0.2)', 1000);
            }
        }
    },

    simulateLoading() {
        const fill = document.getElementById('progress-fill');
        const text = document.getElementById('progress-text');
        let progress = 0;
        
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                setTimeout(() => {
                    this.navigateTo(3);
                }, 500);
            }
            
            fill.style.width = `${progress}%`;
            text.innerText = `${Math.floor(progress)}%`;
        }, 300);
    },

    navigateTo(screenId) {
        // Hide current screen
        const currentElement = document.getElementById(`screen-${this.currentScreen}`);
        if (currentElement) {
            currentElement.classList.remove('active');
        }

        // Show new screen
        const nextElement = document.getElementById(`screen-${screenId}`);
        if (nextElement) {
            nextElement.classList.add('active');
        }

        this.currentScreen = screenId;
        this.updateNavigationVisibility();
    },

    updateNavigationVisibility() {
        const nav = document.getElementById('bottom-nav');
        // Show nav on screens 3, 5, 6, 7
        const screensWithNav = [3, 5, 6, 7];
        
        if (screensWithNav.includes(this.currentScreen)) {
            nav.classList.remove('hidden');
        } else {
            nav.classList.add('hidden');
        }
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
