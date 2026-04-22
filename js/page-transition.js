const pageTransition = {
    container: document.querySelector(".loading-transition"),
    mainContent: document.querySelector("body"),
    currentPath: window.location.pathname,
    
    init() {
        document.querySelectorAll('a[href]').forEach(link => {
            if (!link.href.includes('http') && !link.href.includes('#')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetPath = new URL(link.href).pathname;
                    if (targetPath !== this.currentPath) {
                        this.navigateTo(targetPath);
                    }
                });
            }
        });
        
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.path) {
                this.navigateTo(e.state.path, true);
            }
        });

        window.addEventListener('load', () => {
            setTimeout(() => {
                this.out();
            }, 2000);
        });
    },

    async navigateTo(targetPath, isPopState = false) {
        try {
            this.in();

            const response = await fetch(targetPath);
            const html = await response.text();
            
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            const newContent = doc.body;
            
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            document.title = doc.title;
            
            document.body.innerHTML = newContent.innerHTML;
            
            this.currentPath = targetPath;
            
            if (!isPopState) {
                window.history.pushState({ path: targetPath }, '', targetPath);
            }

            this.reinitializeScripts();
            
            setTimeout(() => {
                this.out();
            }, 500);

        } catch (error) {
            console.error('页面加载失败:', error);
            window.location.href = targetPath;
        }
    },

    reinitializeScripts() {
        this.container = document.querySelector(".loading-transition");
        this.init();
        
        if (window.poker && typeof window.poker.init === 'function') {
            window.poker.init();
        }
        
        if (window.gsap) {
            if (window.ScrollTrigger) {
                ScrollTrigger.getAll().forEach(trigger => trigger.kill());
            }
            
            this.initGsapAnimations();
        }
    },

    initGsapAnimations() {
        if (document.getElementById('txt')) {
            gsap.to("#txt", {
                scrollTrigger: { scrub: true },
                x: -350,
            });
        }

        const mountainElements = ['m1', 'm2', 'm3', 'm4', 'tr', 'crs', 'house'];
        mountainElements.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                gsap.from(`#${id}`, {
                    scrollTrigger: { scrub: true },
                    y: id === 'crs' ? 100 : 150,
                });
            }
        });

        const track = document.getElementById("imageTrack");
        if (track) {
            gsap.to(track, {
                scrollTrigger: {
                    trigger: ".image-container",
                    start: "center center",
                    end: "bottom top",
                    scrub: 1,
                    toggleActions: "play none none reverse",
                    markers: false,
                    pin: true,
                    pinSpacing: true
                },
                x: () => -(track.offsetWidth - window.innerWidth),
                ease: "none"
            });
        }
    },

    in() {
        this.container.classList.remove("loading-out");
    },

    out() {
        this.container.classList.add("loading-out");
    }
};

document.addEventListener('DOMContentLoaded', () => {
    pageTransition.init();
}); 