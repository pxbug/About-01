document.addEventListener('DOMContentLoaded', function() {
    const effectsContainer = document.createElement('div');
    effectsContainer.className = 'click-effects';
    document.body.appendChild(effectsContainer);

    document.addEventListener('click', function(e) {
        const effectWrapper = document.createElement('div');
        effectWrapper.style.position = 'absolute';
        effectWrapper.style.left = (e.clientX - 20) + 'px';
        effectWrapper.style.top = (e.clientY - 20) + 'px';

        for (let i = 1; i <= 3; i++) {
            const circle = document.createElement('div');
            circle.className = `click-effect circle-${i}`;
            effectWrapper.appendChild(circle);
        }

        effectsContainer.appendChild(effectWrapper);

        setTimeout(() => {
            effectsContainer.removeChild(effectWrapper);
        }, 1000);
    });
}); 