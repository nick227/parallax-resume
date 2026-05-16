export function syncWelcomeTone(panel) {
    document.documentElement.dataset.welcomeTone =
        panel.menuFontColor === '#000000' ? 'light' : 'dark';
}

export function clearWelcomeTone() {
    document.documentElement.removeAttribute('data-welcome-tone');
}
