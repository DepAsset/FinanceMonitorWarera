export function formatNumber(num) {
    if (num === null || num === undefined) {
        return 'N/A';
    }
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
}

export function animateCountUp(el, to) {
    let from = 0;
    const duration = 1500;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);
    const increment = to / totalFrames;

    const counter = setInterval(() => {
        from += increment;
        if (from >= to) {
            clearInterval(counter);
            from = to;
        }
        el.textContent = formatNumber(Math.round(from));
    }, frameRate);
}
