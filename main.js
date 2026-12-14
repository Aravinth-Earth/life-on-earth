class ArtGenerator {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.shapeManager = new ShapeManager(this.canvas);
        this.opened = false;
        this.setupResizeHandler();
        this.setupCleanup();
        this.setupAbandonment();
        this.quoteManager = new QuoteManager();
        this.audioManager = new AudioManager();
        this.setupFullscreen();
    }

    setupResizeHandler() {
        const resizeCanvas = () => {
            this.canvas.setAttribute('width', window.innerWidth);
            this.canvas.setAttribute('height', window.innerHeight);
        };

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('orientationchange', resizeCanvas);
        resizeCanvas();
    }

    start() {
        this.shapeManager.create(Math.floor(this.shapeManager.getMaxShapes() / 2));
        this.animate();
        this.quoteManager.start();
        // The loading gate is over: the art is actually on screen. This is the
        // denominator for the abandonment ratio, not the site-wide page view.
        this.opened = true;
        track('life:opened');
    }

    animate = () => {
        this.shapeManager.update();
        requestAnimationFrame(this.animate);
    }

    setupCleanup() {
        window.addEventListener('beforeunload', () => {
            this.cleanup();
        });
    }

    setupAbandonment() {
        window.addEventListener('pagehide', () => {
            if (!this.opened || this.audioManager.playbackStarted) return;
            // A visitor who asked for less motion may simply not engage with
            // an animation-first piece. Do not count that as abandonment.
            try {
                if (window.matchMedia &&
                    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            } catch (e) {
                /* matchMedia unavailable -- treat as ordinary motion */
            }
            track('life:abandoned');
        });
    }

    cleanup() {
        this.shapeManager.clear();
        const defs = document.querySelector('defs');
        while (defs.firstChild) {
            defs.removeChild(defs.firstChild);
        }
    }

    setupFullscreen() {
        document.addEventListener('DOMContentLoaded', () => {
            const btn = document.querySelector('.fullscreen-btn');
            if (btn) {
                btn.addEventListener('click', () => {
                    const root = document.documentElement;
                    if (!document.fullscreenElement && typeof root.requestFullscreen === 'function') {
                        const req = root.requestFullscreen();
                        if (req && typeof req.then === 'function') {
                            req.then(() => track('life:fullscreen', 'on')).catch(err => {
                                track('life:fullscreen', 'denied');
                                console.warn('Failed to enter fullscreen:', err);
                            });
                        }
                    } else if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
                        const req = document.exitFullscreen();
                        if (req && typeof req.then === 'function') {
                            req.then(() => track('life:fullscreen', 'off')).catch(() => {
                                console.warn('Failed to exit fullscreen');
                            });
                        } else {
                            track('life:fullscreen', 'off');
                        }
                    }
                });
            }
        });
    }
}

const artGenerator = new ArtGenerator();
window.artGenerator = artGenerator;

window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading').classList.add('hidden');
        artGenerator.start();
    }, 2500);
});

// Add click handler to start audio
document.addEventListener('click', () => {
    if (!window.audioStarted) {
        window.audioStarted = true;
        artGenerator.audioManager.fadeIn();
    }
});
