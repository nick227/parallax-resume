export function applyPanelContent(leftEl, rightEl, panel) {
    leftEl.innerHTML = panel.leftPanel;
    rightEl.innerHTML = panel.rightPanel;
}
