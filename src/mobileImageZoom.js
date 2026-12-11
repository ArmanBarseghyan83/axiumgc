const cardSelector = [
    '#about .about-gallery-card',
    '#services .axium-service-card',
    '#projects .project-card'
].join(', ');

let activeCard = null;

document.addEventListener('click', (event) => {

    const isMobile = window.matchMedia(
        '(hover: none), (pointer: coarse)'
    ).matches;

    if (!isMobile) return;

    if (!(event.target instanceof Element)) return;

    const selectedCard = event.target.closest(cardSelector);

    if (activeCard) {
        activeCard.classList.remove('is-zoomed');
    }

    if (event.target.closest('a, button')) {
        activeCard = null;
        return;
    }

    if (selectedCard) {
        selectedCard.classList.add('is-zoomed');
    }

    activeCard = selectedCard;

});