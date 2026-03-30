/**
 * Global JavaScript for CYBER BREAKER Project
 * Handles Theme Persistence, Preloader, and Common Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Theme
    const initTheme = () => {
        const savedTheme = localStorage.getItem('cyber-theme') || 'light';
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            updateThemeIcons(true);
        } else {
            document.body.classList.remove('dark-theme');
            updateThemeIcons(false);
        }
    };

    const updateThemeIcons = (isDark) => {
        const icons = document.querySelectorAll('.theme-icon');
        icons.forEach(icon => {
            icon.textContent = isDark ? '☀️' : '🌙';
        });
        const btnIcons = document.querySelectorAll('.theme-toggle i');
         btnIcons.forEach(icon => {
            if (icon.classList.contains('fa-moon') || icon.classList.contains('fa-sun')) {
                icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
            }
        });
    };

    const toggleTheme = () => {
        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('cyber-theme', isDark ? 'dark' : 'light');
        updateThemeIcons(isDark);
        playClickSound(isDark ? 800 : 400);
    };

    // Attach to theme toggle buttons
    const themeToggles = document.querySelectorAll('.theme-toggle');
    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', toggleTheme);
    });

    initTheme();

    // 2. Preloader Logic
    const preloader = document.getElementById('page-preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.visibility = 'hidden';
                window.dispatchEvent(new Event('preloaderFinished'));
            }, 500);
        });
    }

    // 3. Sound Engine (Simple)
    let soundContext;
    const playClickSound = (freq = 440) => {
        try {
            if (!soundContext) soundContext = new (window.AudioContext || window.webkitAudioContext)();
            const osc = soundContext.createOscillator();
            const gain = soundContext.createGain();
            osc.frequency.setValueAtTime(freq, soundContext.currentTime);
            gain.gain.setValueAtTime(0.05, soundContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, soundContext.currentTime + 0.1);
            osc.connect(gain);
            gain.connect(soundContext.destination);
            osc.start();
            osc.stop(soundContext.currentTime + 0.1);
        } catch (e) {
            console.warn('Audio context blocked by browser policy');
        }
    };

    // 4. Smooth Reveal for Sections
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        revealObserver.observe(el);
    });
});
